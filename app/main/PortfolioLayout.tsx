"use client";

import React, { useEffect, useState } from "react";
import PortfolioBackground from "../components/PortfolioBackground";
import ScrollProgress from "../components/ScrollProgress";
import CommandPalette from "../components/CommandPalette";
import Navbar from "../section/Navbar";
import HeroSection from "../section/Hero";
import ProjectSection from "../section/Projects";
import AboutSection from "../section/About";
import SkillsSection from "../section/Skills";
import ContactSection from "../section/Contact";
import FooterSection from "../section/Footer";

export function PortfolioLayout() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen">
      <PortfolioBackground />
      <ScrollProgress />
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />

      <div className="relative z-10">
        <Navbar onOpenCommand={() => setCommandOpen(true)} />
        <main>
          <HeroSection />
          <ProjectSection />
          <AboutSection />
          <SkillsSection />
          <ContactSection />
        </main>
        <FooterSection />
      </div>
    </div>
  );
}
