import React from "react";
import useSEO from "../hooks/useSEO";
import Hero from "../sections/Hero";
import Position from "../sections/Position";
import SelectedWork from "../sections/SelectedWork";
import Receipts from "../sections/Receipts";
import HowIWork from "../sections/HowIWork";
import Capabilities from "../sections/Capabilities";
import ContentPreview from "../sections/ContentPreview";
import AboutPreview from "../sections/AboutPreview";
import TestimonialPreview from "../sections/TestimonialPreview";
import FinalCTA from "../sections/FinalCTA";
import Marquee from "../components/Marquee";

export default function Home() {
  useSEO({
    title: "Anjali Singh — Project & Marketing Manager Portfolio",
    description: "Anjali Singh turns ideas into work that moves: project management, marketing strategy, campaigns and SEO case studies backed by real before-and-after data.",
    path: "/",
  });
  return (
    <main data-testid="home-page">
      <Hero />
      <Marquee items={[
        "STRATEGY IS NICE. EXECUTION IS WHERE IT GETS INTERESTING.",
        "THE WORK IS THE PROOF.",
        "THE DATA IS THE EVIDENCE.",
        "THE DESIGN IS THE PERSONALITY.",
        "IDEA → PLAN → LAUNCH",
        "CLIENTS. CAMPAIGNS. CHAOS.",
      ]} />
      <Position />
      <SelectedWork limit={3} />
      <Receipts />
      <HowIWork />
      <Marquee dark items={[
        "GOOD IDEAS NEED GOOD PROJECT MANAGEMENT.",
        "MAKE IT MAKE SENSE. THEN MAKE IT WORK.",
        "NO VANITY METRICS.",
        "THE MAGIC IS USUALLY IN THE FOLLOW-UP.",
      ]} />
      <Capabilities />
      <ContentPreview />
      <AboutPreview />
      <TestimonialPreview />
      <FinalCTA />
    </main>
  );
}
