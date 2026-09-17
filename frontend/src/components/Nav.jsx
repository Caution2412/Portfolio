import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const LINKS = [
  { to: "/", label: "Home", testid: "nav-link-home" },
  { to: "/work", label: "Work", testid: "nav-link-work" },
  { to: "/content", label: "Content", testid: "nav-link-content" },
  { to: "/about", label: "About", testid: "nav-link-about" },
  { to: "/journey", label: "Journey", testid: "nav-link-journey" },
  { to: "/testimonials", label: "Testimonials", testid: "nav-link-testimonials" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  React.useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 py-3">
          <Link to="/" data-testid="nav-brand-logo" className="font-display text-lg sm:text-xl font-black tracking-tight">
            ANJALI SINGH <span className="text-coral" aria-hidden="true">✦</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                data-testid={l.testid}
                className={({ isActive }) =>
                  `font-mono text-xs tracking-[0.2em] uppercase transition-colors hover:text-coral ${isActive ? "text-coral" : "text-ink/70"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              data-testid="nav-link-contact"
              className="rounded-full bg-ink px-5 py-2 font-mono text-xs uppercase tracking-[0.2em] text-paper transition-transform duration-300 hover:scale-105 hover:bg-coral hover:text-ink"
            >
              Contact
            </Link>
          </nav>
          <button
            data-testid="nav-mobile-toggle"
            className="lg:hidden p-2"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-paper grain lg:hidden"
            data-testid="nav-mobile-menu"
          >
            <div className="flex h-full flex-col justify-center px-8 pt-16">
              {[...LINKS, { to: "/contact", label: "Contact", testid: "nav-link-contact-mobile" }].map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.4 }}
                >
                  <NavLink
                    to={l.to}
                    data-testid={l.testid + "-mobile"}
                    className={({ isActive }) =>
                      `block border-b border-dashed border-ink/15 py-4 font-display text-4xl font-black ${isActive ? "text-coral" : "text-ink"}`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
              <p className="mt-8 font-hand text-2xl text-coral -rotate-2">from 'we should' to 'it's live.'</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
