"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 px-4 py-12 border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <Link
            href="#root"
            className="text-sm font-medium text-zinc-200 hover:text-white transition-colors"
          >
            Priyansu Singh
          </Link>
          <p className="text-xs font-mono text-zinc-500">
            &copy; {new Date().getFullYear()} · Full-Stack Engineer
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-500">
          <Link href="#projects" className="hover:text-zinc-200 transition-colors">
            Projects
          </Link>
          <Link href="#about" className="hover:text-zinc-200 transition-colors">
            About
          </Link>
          <Link href="#skills" className="hover:text-zinc-200 transition-colors">
            Skills
          </Link>
          <Link href="#contact" className="hover:text-zinc-200 transition-colors">
            Contact
          </Link>
          <a
            href="./resume.pdf"
            download="Priyansu_Singh_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-200 transition-colors"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.09] text-zinc-300 flex items-center justify-center transition-colors ml-1"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
