from dotenv import load_dotenv
from pathlib import Path
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

import os
import re
import uuid
import ipaddress
import logging
from datetime import datetime, timezone, timedelta
from html import escape
from html.parser import HTMLParser
from urllib.parse import urlparse

import bcrypt
import jwt
import httpx
from bson import ObjectId
from fastapi import FastAPI, APIRouter, Request, Response, HTTPException, Depends, UploadFile, File
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, EmailStr
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient

import seed_data

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)

mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

app = FastAPI()


@app.get("/diag")
async def diag(request: Request):
    return {
        "path": request.url.path,
        "root_path": request.scope.get("root_path"),
        "route_paths": sorted({r.path for r in app.routes}),
    }


@app.get("/health")
async def health():
    return {"status": "ok"}


api_router = APIRouter(prefix="/api")

UPLOAD_DIR = ROOT_DIR / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

JWT_ALGORITHM = "HS256"

# ---------------- email (Emergent managed) ----------------
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ["EMERGENT_EMAIL_KEY"]
EMAIL_FROM_NAME = os.environ["EMAIL_FROM_NAME"]
EMAIL_REPLY_TO = os.environ.get("EMAIL_REPLY_TO")
OWNER_EMAIL = os.environ.get("OWNER_EMAIL")

_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)


def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ipaddress.ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)


def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)


class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []


def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan(); scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} != real link host {real!r} (G3)")


async def send_email(*, to: str, subject: str, html: str, reply_to: str | None = None) -> str | None:
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if reply_to or EMAIL_REPLY_TO:
        payload["contact_email"] = reply_to or EMAIL_REPLY_TO
    try:
        async with httpx.AsyncClient(timeout=30) as client_http:
            resp = await client_http.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": EMAIL_KEY},
                json=payload,
            )
        resp.raise_for_status()
        return resp.json().get("id")
    except httpx.HTTPStatusError as e:
        logger.error(f"Email send failed: {e.response.status_code} {e.response.text}")
        return None
    except Exception as e:
        logger.error(f"Email send error: {str(e)}")
        return None

# ---------------- auth ----------------

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))


def create_access_token(user_id: str, email: str) -> str:
    payload = {"sub": user_id, "email": email, "exp": datetime.now(timezone.utc) + timedelta(minutes=15), "type": "access"}
    return jwt.encode(payload, os.environ["JWT_SECRET"], algorithm=JWT_ALGORITHM)


def create_refresh_token(user_id: str) -> str:
    payload = {"sub": user_id, "exp": datetime.now(timezone.utc) + timedelta(days=7), "type": "refresh"}
    return jwt.encode(payload, os.environ["JWT_SECRET"], algorithm=JWT_ALGORITHM)


def set_auth_cookies(response: Response, user_id: str, email: str):
    response.set_cookie("access_token", create_access_token(user_id, email), httponly=True, secure=True, samesite="none", max_age=900, path="/")
    response.set_cookie("refresh_token", create_refresh_token(user_id), httponly=True, secure=True, samesite="none", max_age=604800, path="/")


async def find_user_by_id(uid: str):
    try:
        return await db.users.find_one({"_id": ObjectId(uid)})
    except Exception:
        return await db.users.find_one({"_id": uid})


async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    if not token:
        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, os.environ["JWT_SECRET"], algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await find_user_by_id(payload["sub"])
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        user["id"] = str(user["_id"])
        user.pop("password_hash", None)
        user.pop("_id", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


class LoginInput(BaseModel):
    email: EmailStr
    password: str


@api_router.post("/auth/login")
async def login(input: LoginInput, request: Request, response: Response):
    email = input.email.lower()
    identifier = f"{request.client.host}:{email}"
    attempts = await db.login_attempts.find_one({"identifier": identifier})
    if attempts and attempts.get("count", 0) >= 5:
        locked_until = attempts.get("locked_until")
        if locked_until and datetime.fromisoformat(locked_until) > datetime.now(timezone.utc):
            raise HTTPException(status_code=429, detail="Too many failed attempts. Try again in 15 minutes.")
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(input.password, user["password_hash"]):
        await db.login_attempts.update_one(
            {"identifier": identifier},
            {"$inc": {"count": 1}, "$set": {"locked_until": (datetime.now(timezone.utc) + timedelta(minutes=15)).isoformat()}},
            upsert=True,
        )
        raise HTTPException(status_code=401, detail="Invalid email or password")
    await db.login_attempts.delete_one({"identifier": identifier})
    user_id = str(user["_id"])
    set_auth_cookies(response, user_id, email)
    return {
        "id": user_id, "email": email, "name": user.get("name", ""), "role": user.get("role", "admin"),
        "access_token": create_access_token(user_id, email), "refresh_token": create_refresh_token(user_id),
    }


@api_router.post("/auth/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")
    return {"status": "logged out"}


@api_router.get("/auth/me")
async def me(user=Depends(get_current_user)):
    return user


class RefreshInput(BaseModel):
    refresh_token: str | None = None


@api_router.post("/auth/refresh")
async def refresh(request: Request, response: Response, body: RefreshInput | None = None):
    token = (body.refresh_token if body and body.refresh_token else None) or request.cookies.get("refresh_token")
    if not token:
        raise HTTPException(status_code=401, detail="No refresh token")
    try:
        payload = jwt.decode(token, os.environ["JWT_SECRET"], algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "refresh":
            raise HTTPException(status_code=401, detail="Invalid token type")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid refresh token")
    user = await find_user_by_id(payload["sub"])
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    new_access = create_access_token(str(user["_id"]), user["email"])
    response.set_cookie("access_token", new_access, httponly=True, secure=True, samesite="none", max_age=900, path="/")
    return {"status": "refreshed", "access_token": new_access}

# ---------------- content CMS ----------------
COLLECTIONS = {
    "case-studies": "case_studies",
    "content-items": "content_items",
    "testimonials": "testimonials",
    "career": "career_entries",
    "about-cards": "about_cards",
}


@api_router.get("/content/{collection}")
async def get_public_collection(collection: str):
    if collection not in COLLECTIONS:
        raise HTTPException(status_code=404, detail="Unknown collection")
    docs = await db[COLLECTIONS[collection]].find({"visible": {"$ne": False}}, {"_id": 0}).sort("order", 1).to_list(500)
    return docs


@api_router.get("/content/{collection}/{item_id}")
async def get_public_item(collection: str, item_id: str):
    if collection not in COLLECTIONS:
        raise HTTPException(status_code=404, detail="Unknown collection")
    doc = await db[COLLECTIONS[collection]].find_one({"$or": [{"id": item_id}, {"slug": item_id}]}, {"_id": 0})
    if not doc or doc.get("visible") is False:
        raise HTTPException(status_code=404, detail="Not found")
    return doc


@api_router.get("/settings")
async def get_settings():
    doc = await db.site_settings.find_one({"id": "site_settings"}, {"_id": 0})
    return doc or {}


@api_router.post("/admin/upload")
async def admin_upload(file: UploadFile = File(...), user=Depends(get_current_user)):
    ext = Path(file.filename).suffix.lower()
    if ext not in (".jpg", ".jpeg", ".png", ".webp", ".gif"):
        raise HTTPException(status_code=400, detail="Only image files are allowed")
    name = f"{uuid.uuid4().hex}{ext}"
    content = await file.read()
    if len(content) > 8 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File too large (max 8MB)")
    try:
        (UPLOAD_DIR / name).write_bytes(content)
    except OSError:
        raise HTTPException(status_code=503, detail="Image uploads need cloud storage on this host — coming in phase 3")
    return {"url": f"/api/uploads/{name}"}


@api_router.get("/admin/{collection}")
async def admin_list(collection: str, user=Depends(get_current_user)):
    if collection not in COLLECTIONS:
        raise HTTPException(status_code=404, detail="Unknown collection")
    return await db[COLLECTIONS[collection]].find({}, {"_id": 0}).sort("order", 1).to_list(500)


@api_router.post("/admin/{collection}")
async def admin_create(collection: str, payload: dict, user=Depends(get_current_user)):
    if collection not in COLLECTIONS:
        raise HTTPException(status_code=404, detail="Unknown collection")
    payload.setdefault("id", str(uuid.uuid4()))
    if collection == "case-studies":
        payload.setdefault("slug", payload["id"])
    await db[COLLECTIONS[collection]].insert_one(payload)
    payload.pop("_id", None)
    return payload


@api_router.put("/admin/{collection}/{item_id}")
async def admin_update(collection: str, item_id: str, payload: dict, user=Depends(get_current_user)):
    if collection not in COLLECTIONS:
        raise HTTPException(status_code=404, detail="Unknown collection")
    payload.pop("_id", None)
    payload["id"] = item_id
    await db[COLLECTIONS[collection]].replace_one({"id": item_id}, payload, upsert=True)
    return payload


@api_router.delete("/admin/{collection}/{item_id}")
async def admin_delete(collection: str, item_id: str, user=Depends(get_current_user)):
    if collection not in COLLECTIONS:
        raise HTTPException(status_code=404, detail="Unknown collection")
    await db[COLLECTIONS[collection]].delete_one({"id": item_id})
    return {"status": "deleted"}


@api_router.put("/admin/settings")
async def admin_update_settings(payload: dict, user=Depends(get_current_user)):
    payload.pop("_id", None)
    payload["id"] = "site_settings"
    await db.site_settings.replace_one({"id": "site_settings"}, payload, upsert=True)
    return payload


# ---------------- contact ----------------

class ContactInput(BaseModel):
    name: str
    email: EmailStr
    project_type: str = ""
    message: str


@api_router.post("/contact")
async def contact(input: ContactInput, request: Request):
    ip = request.client.host
    recent = await db.contact_messages.count_documents({
        "ip": ip,
        "created_at": {"$gt": (datetime.now(timezone.utc) - timedelta(hours=1)).isoformat()},
    })
    if recent >= 5:
        raise HTTPException(status_code=429, detail="Too many messages. Please try again later.")
    doc = {
        "id": str(uuid.uuid4()),
        "name": input.name.strip()[:200],
        "email": input.email.lower(),
        "project_type": input.project_type.strip()[:200],
        "message": input.message.strip()[:5000],
        "ip": ip,
        "read": False,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.contact_messages.insert_one(doc)
    if OWNER_EMAIL:
        subject = f"New portfolio enquiry from {escape(doc['name'])}"
        html = (
            '<table role="presentation" width="100%"><tr><td style="padding:24px;font-family:Arial,sans-serif">'
            f'<h2 style="margin:0 0 16px">New message via your portfolio</h2>'
            f'<p><strong>Name:</strong> {escape(doc["name"])}</p>'
            f'<p><strong>Email:</strong> {escape(doc["email"])}</p>'
            f'<p><strong>Project type:</strong> {escape(doc["project_type"] or "—")}</p>'
            f'<p><strong>Message:</strong></p>'
            f'<p style="white-space:pre-wrap">{escape(doc["message"])}</p>'
            f'<p style="font-size:12px;color:#888">Sent by {escape(EMAIL_FROM_NAME)}. We never ask for your password or card details by email.</p>'
            "</td></tr></table>"
        )
        email_id = await send_email(to=OWNER_EMAIL, subject=subject, html=html)
        doc["email_id"] = email_id
    doc.pop("_id", None)
    doc.pop("ip", None)
    return {"status": "received", "id": doc["id"]}


@api_router.get("/admin-messages")
async def list_messages(user=Depends(get_current_user)):
    return await db.contact_messages.find({}, {"_id": 0, "ip": 0}).sort("created_at", -1).to_list(200)


@api_router.put("/admin-messages/{msg_id}/read")
async def mark_read(msg_id: str, user=Depends(get_current_user)):
    await db.contact_messages.update_one({"id": msg_id}, {"$set": {"read": True}})
    return {"status": "ok"}


@api_router.get("/")
async def root():
    return {"message": "Anjali Singh Portfolio API"}


@api_router.get("/export/{token}")
async def download_export(token: str):
    expected = os.environ.get("EXPORT_TOKEN", "")
    if not expected or token != expected:
        raise HTTPException(status_code=404, detail="Not found")
    zip_path = Path("/app/anjali-singh-portfolio-full-source.zip")
    if not zip_path.exists():
        raise HTTPException(status_code=404, detail="Export file not found")
    return FileResponse(zip_path, filename="anjali-singh-portfolio-full-source.zip", media_type="application/zip")


app.include_router(api_router)
# Vercel's FastAPI runtime strips the /api prefix before invoking the function,
# so also expose the same routes WITHOUT the /api prefix for serverless.
bare_router = APIRouter()
for route in api_router.routes:
    bare_router.add_api_route(
        route.path[len("/api"):] or "/",
        route.endpoint,
        methods=list(route.methods),
        name=route.name,
        include_in_schema=False,
    )
app.include_router(bare_router)
app.mount("/api/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")
app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads_root")

frontend_url = os.environ.get("FRONTEND_URL", "http://localhost:3000")
allowed_origins = [o.strip() for o in frontend_url.split(",") if o.strip()] + ["http://localhost:3000"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------- startup seeding ----------------
async def seed_admin():
    admin_email = os.environ.get("ADMIN_EMAIL")
    admin_password = os.environ.get("ADMIN_PASSWORD")
    if not admin_email or not admin_password:
        return
    existing = await db.users.find_one({"email": admin_email})
    if existing is None:
        await db.users.insert_one({
            "email": admin_email, "password_hash": hash_password(admin_password),
            "name": "Anjali Singh", "role": "admin",
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
        logger.info("Admin user seeded")
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one({"email": admin_email}, {"$set": {"password_hash": hash_password(admin_password)}})
        logger.info("Admin password updated")


async def seed_content():
    if await db.site_settings.count_documents({}) == 0:
        await db.site_settings.insert_one(dict(seed_data.SITE_SETTINGS))
    mapping = [
        ("case_studies", seed_data.CASE_STUDIES),
        ("content_items", seed_data.CONTENT_ITEMS),
        ("testimonials", seed_data.TESTIMONIALS),
        ("career_entries", seed_data.CAREER_ENTRIES),
        ("about_cards", seed_data.ABOUT_CARDS),
    ]
    for coll, docs in mapping:
        if await db[coll].count_documents({}) == 0:
            await db[coll].insert_many([dict(d) for d in docs])
            logger.info(f"Seeded {coll} ({len(docs)})")


_seeded = False


@app.middleware("http")
async def ensure_seeded_middleware(request, call_next):
    global _seeded
    if not _seeded:
        try:
            await db.users.create_index("email", unique=True)
            await seed_admin()
            await seed_content()
            _seeded = True
        except Exception as e:
            logger.error(f"Seed error: {e}")
    return await call_next(request)


@app.on_event("startup")
async def startup():
    try:
        await db.users.create_index("email", unique=True)
        await db.login_attempts.create_index("identifier")
        await seed_admin()
        await seed_content()
    except Exception as e:
        logger.error(f"Startup seed skipped (DB unreachable): {e}")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
