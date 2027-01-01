"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Command, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "#projects", text: "Projects", id: "projects" },
  { href: "#about", text: "About", id: "about" },
  { href: "#skills", text: "Skills", id: "skills" },
  { href: "#contact", text: "Contact", id: "contact" },
];

interface NavbarProps {
  onOpenCommand: () => void;
}

export default function Navbar({ onOpenCommand }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("root");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = ["root", "projects", "about", "skills", "contact"];
      const scrollPosition = window.scrollY + 240;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 flex justify-center pointer-events-none">
        <nav
          className={`pointer-events-auto w-full max-w-4xl rounded-full px-3 sm:px-4 py-2 flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "nav-glass shadow-2xl shadow-black/60"
              : "bg-transparent border border-transparent"
          }`}
        >
          {/* Minimal Wordmark */}
          <Link
            href="#root"
            onClick={() => setActiveSection("root")}
            className="flex items-center gap-2.5 pl-1 group focus:outline-none"
          >
            <span className="w-7 h-7 rounded-full bg-zinc-100 text-zinc-950 flex items-center justify-center text-[11px] font-bold font-mono tracking-tight transition-transform duration-200 group-hover:scale-105">
              PS
            </span>
            <span className="text-sm font-medium text-zinc-100 tracking-tight hidden sm:inline">
              Priyansu Singh
            </span>
          </Link>

          {/* Desktop Center Nav */}
          <div className="hidden md:flex items-center gap-0.5 rounded-full bg-white/[0.03] border border-white/[0.07] p-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative px-3.5 py-1 text-xs font-medium rounded-full transition-colors ${
                    isActive
                      ? "text-zinc-950"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navPill"
                      className="absolute inset-0 rounded-full bg-zinc-100"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{item.text}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCommand}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-400 hover:text-zinc-200 transition-colors"
              aria-label="Open command palette"
              title="Command Menu (⌘K)"
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>

            <a
              href="./resume.pdf"
              download="Priyansu_Singh_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-medium transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-full bg-white/[0.05] border border-white/[0.09] text-zinc-200 hover:bg-white/[0.1] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-4 top-[72px] z-40 md:hidden rounded-2xl nav-glass bg-[#111113]/95 p-4 shadow-2xl shadow-black/70"
          >
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? "bg-white/[0.08] text-white"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  {item.text}
                </Link>
              ))}

              <div className="pt-3 mt-2 border-t border-white/[0.08] flex gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCommand();
                  }}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-white/[0.05] border border-white/[0.08] text-zinc-200 text-xs font-mono flex items-center justify-center gap-1.5"
                >
                  <Command className="w-3.5 h-3.5" />
                  <span>Menu</span>
                </button>
                <a
                  href="./resume.pdf"
                  download="Priyansu_Singh_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-zinc-100 text-zinc-950 text-xs font-medium flex items-center justify-center gap-1"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
