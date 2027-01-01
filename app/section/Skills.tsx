"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaDocker,
  FaGithub,
  FaJava,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiPostgresql,
  SiPrisma,
  SiDrizzle,
  SiNextdotjs,
  SiExpress,
  SiLinux,
  SiGit,
  SiMongodb,
  SiCplusplus,
  SiPostman,
  SiVercel,
} from "react-icons/si";
import SpotlightCard from "../components/SpotlightCard";

type SkillCategory = "all" | "frontend" | "backend" | "data" | "devops" | "languages";

interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, "all">;
  role: string;
  icon: React.ReactNode;
}

const SKILLS: SkillItem[] = [
  { name: "TypeScript", category: "languages", role: "Language", icon: <SiTypescript className="w-5 h-5" /> },
  { name: "JavaScript", category: "languages", role: "Language", icon: <SiJavascript className="w-5 h-5" /> },
  { name: "Next.js", category: "frontend", role: "Framework", icon: <SiNextdotjs className="w-5 h-5" /> },
  { name: "React", category: "frontend", role: "UI Library", icon: <FaReact className="w-5 h-5" /> },
  { name: "Tailwind CSS", category: "frontend", role: "Styling", icon: <SiTailwindcss className="w-5 h-5" /> },
  { name: "HTML5", category: "frontend", role: "Markup", icon: <FaHtml5 className="w-5 h-5" /> },
  { name: "CSS3", category: "frontend", role: "Styling", icon: <FaCss3Alt className="w-5 h-5" /> },
  { name: "Node.js", category: "backend", role: "Runtime", icon: <FaNodeJs className="w-5 h-5" /> },
  { name: "Express", category: "backend", role: "API Framework", icon: <SiExpress className="w-5 h-5" /> },
  { name: "PostgreSQL", category: "data", role: "Relational DB", icon: <SiPostgresql className="w-5 h-5" /> },
  { name: "Prisma", category: "data", role: "ORM", icon: <SiPrisma className="w-5 h-5" /> },
  { name: "Drizzle", category: "data", role: "ORM", icon: <SiDrizzle className="w-5 h-5" /> },
  { name: "MongoDB", category: "data", role: "NoSQL DB", icon: <SiMongodb className="w-5 h-5" /> },
  { name: "Docker", category: "devops", role: "Containers", icon: <FaDocker className="w-5 h-5" /> },
  { name: "Linux", category: "devops", role: "Systems", icon: <SiLinux className="w-5 h-5" /> },
  { name: "Git", category: "devops", role: "Version Control", icon: <SiGit className="w-5 h-5" /> },
  { name: "GitHub", category: "devops", role: "CI/CD & Code", icon: <FaGithub className="w-5 h-5" /> },
  { name: "Vercel", category: "devops", role: "Deployment", icon: <SiVercel className="w-5 h-5" /> },
  { name: "Postman", category: "backend", role: "API Testing", icon: <SiPostman className="w-5 h-5" /> },
  { name: "C++", category: "languages", role: "DSA & Core", icon: <SiCplusplus className="w-5 h-5" /> },
  { name: "Java", category: "languages", role: "OOP & Core", icon: <FaJava className="w-5 h-5" /> },
];

const CATEGORIES: { id: SkillCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "data", label: "Data" },
  { id: "devops", label: "DevOps" },
  { id: "languages", label: "Languages" },
];

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState<SkillCategory>("all");

  const filtered = SKILLS.filter(
    (s) => activeTab === "all" || s.category === activeTab
  );

  return (
    <section
      id="skills"
      className="py-24 px-4 border-t border-white/[0.06] relative"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
              03 / Toolkit
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-100">
              Skills &amp; Stack
            </h2>
            <p className="text-sm sm:text-[15px] text-zinc-400 max-w-lg">
              Languages, frameworks, databases, and infrastructure tools I reach for day-to-day.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="inline-flex flex-wrap items-center gap-0.5 p-1 rounded-full bg-white/[0.03] border border-white/[0.08] self-start md:self-auto">
            {CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    isActive
                      ? "text-zinc-950"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skillTabPill"
                      className="absolute inset-0 rounded-full bg-zinc-100"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Monochrome Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.2 }}
              >
                <SpotlightCard className="p-4 flex items-center gap-3 group h-full">
                  <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-zinc-400 group-hover:text-zinc-100 group-hover:border-white/[0.15] transition-colors flex-shrink-0">
                    {skill.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-zinc-200 group-hover:text-white truncate transition-colors">
                      {skill.name}
                    </div>
                    <div className="text-[11px] font-mono text-zinc-500 truncate">
                      {skill.role}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Quiet Ticker */}
        <div className="pt-4 overflow-hidden relative">
          <div className="absolute left-0 inset-y-0 w-16 bg-gradient-to-r from-[#0a0a0b] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 inset-y-0 w-16 bg-gradient-to-l from-[#0a0a0b] to-transparent z-10 pointer-events-none" />

          <div className="flex gap-8 animate-marquee whitespace-nowrap text-xs font-mono text-zinc-600">
            {[...SKILLS, ...SKILLS].map((item, idx) => (
              <span
                key={`${item.name}-${idx}`}
                className="inline-flex items-center gap-2"
              >
                <span className="w-1 h-1 rounded-full bg-zinc-700" />
                <span>{item.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
