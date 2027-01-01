"use client";

import React, { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  X,
} from "lucide-react";
import SpotlightCard from "../components/SpotlightCard";

import codelens from "../../public/codelens.png";
import uddeshya from "../../public/uddeshya.png";
import postgenix from "../../public/postgenix.png";
import writely from "../../public/writely.png";

type ProjectFilter = "all" | "ai" | "fullstack";

interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectFilter, "all">;
  categoryLabel: string;
  year: string;
  status: string;
  description: string;
  highlights: string[];
  image: StaticImageData;
  liveLink?: string;
  githubLink?: string;
  techStack: string[];
}

const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "codelens",
    index: "01",
    title: "CodeLens",
    tagline: "AI-Powered Code Review SaaS",
    category: "ai",
    categoryLabel: "AI SaaS",
    year: "2026",
    status: "Live",
    description:
      "Full-stack AI code review SaaS built with Next.js 16, Monaco Editor, and the Google Gemini API. Developers paste code across 9 languages to get structured, severity-ranked reviews with strict Zod validation, atomic credit accounting, and Razorpay subscriptions.",
    highlights: [
      "Monaco Editor workspace for 9 languages with 7-section Gemini feedback & 0–100 quality scoring",
      "Prompt-injection hardened pipeline with line-numbered boundary tags and Zod v4 validation",
      "Atomic reserve-then-refund credits with automatic refunds on Gemini timeouts or quota errors",
      "Auth.js v5 (scrypt + Google OAuth), Razorpay HMAC-verified payments & idempotent webhooks",
    ],
    image: codelens,
    liveLink: "https://code-lens-zeta.vercel.app/",
    githubLink: "https://github.com/priyansusingh/CodeLens",
    techStack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Auth.js",
      "Monaco Editor",
      "Gemini API",
      "Zod",
      "Razorpay",
    ],
  },
  {
    id: "uddeshya-ai",
    index: "02",
    title: "Uddeshya AI",
    tagline: "Competitive Exam Guidance & AI Mentor",
    category: "ai",
    categoryLabel: "EdTech / AI",
    year: "2026",
    status: "Live",
    description:
      "Full-stack competitive exam guidance platform for students in India covering 14 major exams (JEE, NEET, UPSC, SSC, RRB, GATE, CAT & more). Combines a hybrid eligibility and fit-scoring engine, dynamic study roadmaps, curated free resources, and a streaming Gemini AI mentor.",
    highlights: [
      "Hybrid recommendation engine with eligibility filtering, Fit Score & Primary / Backup / Stretch strategy",
      "14 pre-seeded Indian exams with search, filters, 3-exam side-by-side comparison & syllabus tracker",
      "Dynamic phase-wise roadmap calculator that rescales daily study routines to any timeline",
      "Streaming exam-aware Gemini AI mentor with guest-first localStorage & optional PostgreSQL accounts",
    ],
    image: uddeshya,
    liveLink: "https://uddeshya-ai.vercel.app/",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Gemini API",
      "Recharts",
      "Radix UI",
      "Zod",
    ],
  },
  {
    id: "postgenix",
    index: "03",
    title: "PostgeniX AI",
    tagline: "AI-Powered Social Media Content Generator",
    category: "ai",
    categoryLabel: "AI SaaS",
    year: "2024",
    status: "Live",
    description:
      "An AI-powered social media content generator built with Next.js and Google's Generative AI — featuring live content previews, points-based gamification, authentication, and subscription billing.",
    highlights: [
      "Automated content generation using Google's Generative AI",
      "Clerk authentication with protected dashboard workflows",
      "Stripe subscriptions and points-based rewards system",
      "Type-safe PostgreSQL schema managed with Drizzle ORM",
    ],
    image: postgenix,
    liveLink: "https://postgenix-ai.vercel.app/",
    githubLink: "https://github.com/priyansusingh/postgenix-ai",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Drizzle ORM",
      "Clerk",
      "Stripe",
    ],
  },
  {
    id: "writely",
    index: "04",
    title: "Writely",
    tagline: "Full-Stack Publishing & Blogging Platform",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    year: "2024",
    status: "Live",
    description:
      "A clean blogging platform where writers create, publish, and discover articles with JWT-secured authentication, strict Zod validation, and a relational PostgreSQL backend.",
    highlights: [
      "End-to-end article authoring and reading experience",
      "Relational persistence with PostgreSQL and Prisma ORM",
      "JWT authentication and Zod schema validation",
      "Responsive React & Tailwind UI with Axios API layer",
    ],
    image: writely,
    liveLink: "https://writely-one.vercel.app/",
    githubLink: "https://github.com/priyansusingh/Writely",
    techStack: ["React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Zod"],
  },
];

const FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & Tools" },
  { id: "fullstack", label: "Full-Stack" },
];

export default function ProjectSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = PROJECTS_DATA.filter(
    (p) => activeFilter === "all" || p.category === activeFilter
  );

  return (
    <section
      id="projects"
      className="py-24 px-4 border-t border-white/[0.06] relative"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
              01 / Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-100">
              Projects
            </h2>
            <p className="text-sm sm:text-[15px] text-zinc-400 max-w-lg">
              A focused selection of AI tools and full-stack web applications I&apos;ve designed and shipped.
            </p>
          </div>

          {/* Minimal Filter Pills */}
          <div className="inline-flex items-center p-1 rounded-full bg-white/[0.03] border border-white/[0.08] self-start md:self-auto">
            {FILTERS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isActive
                      ? "text-zinc-950"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projFilterPill"
                      className="absolute inset-0 rounded-full bg-zinc-100"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Bento Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex"
              >
                <SpotlightCard className="w-full flex flex-col group">
                  <div className="flex flex-col h-full">
                    {/* Preview Frame */}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.07] bg-zinc-950 text-left focus:outline-none"
                      aria-label={`View details for ${project.title}`}
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/50 via-transparent to-transparent pointer-events-none" />
                    </button>

                    {/* Body */}
                    <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                          <span className="inline-flex items-center gap-2">
                            <span>{project.index}</span>
                            <span className="text-zinc-700">·</span>
                            <span>{project.categoryLabel}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                project.status === "Live"
                                  ? "bg-emerald-400"
                                  : "bg-zinc-400"
                              }`}
                            />
                            <span>{project.year}</span>
                          </span>
                        </div>

                        <div>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="text-left focus:outline-none group/title"
                          >
                            <h3 className="text-xl font-semibold tracking-[-0.02em] text-zinc-100 group-hover/title:text-white inline-flex items-center gap-1.5">
                              <span>{project.title}</span>
                              <ArrowUpRight className="w-4 h-4 text-zinc-500 transition-transform duration-200 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 group-hover/title:text-zinc-200" />
                            </h3>
                          </button>
                          <p className="text-xs font-mono text-zinc-500 mt-0.5">
                            {project.tagline}
                          </p>
                        </div>

                        <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
                          {project.description}
                        </p>
                      </div>

                      {/* Stack + Links Footer */}
                      <div className="space-y-4 pt-4 border-t border-white/[0.06]">
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.07] text-[11px] font-mono text-zinc-400"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.techStack.length > 5 && (
                            <span className="px-2 py-0.5 rounded-md text-[11px] font-mono text-zinc-500">
                              +{project.techStack.length - 5}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            {project.liveLink ? (
                              <a
                                href={project.liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-medium transition-colors"
                              >
                                <span>Live</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-400 text-xs font-mono">
                                Demo &amp; repo soon
                              </span>
                            )}

                            {project.githubLink && (
                              <a
                                href={project.githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.09] text-zinc-200 text-xs font-medium transition-colors"
                              >
                                <Github className="w-3.5 h-3.5" />
                                <span>Code</span>
                              </a>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="text-xs font-mono text-zinc-500 hover:text-zinc-200 transition-colors"
                          >
                            Details →
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Minimal Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} details`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#111113] border border-white/[0.12] shadow-2xl"
            >
              {/* Modal Preview Header */}
              <div className="relative aspect-[16/9] w-full bg-zinc-950 border-b border-white/[0.08] overflow-hidden">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover object-top"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 hover:bg-black border border-white/[0.15] text-zinc-200 flex items-center justify-center backdrop-blur-md transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-7 space-y-6">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                    <span>{selectedProject.index}</span>
                    <span>·</span>
                    <span>{selectedProject.categoryLabel}</span>
                    <span>·</span>
                    <span>{selectedProject.year}</span>
                  </div>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-zinc-400">{selectedProject.tagline}</p>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                    Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-zinc-500 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.08]">
                  {selectedProject.liveLink ? (
                    <a
                      href={selectedProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-medium transition-colors"
                    >
                      <span>Visit Live App</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-zinc-500">
                      Live demo and GitHub repository links coming soon.
                    </span>
                  )}

                  {selectedProject.githubLink && (
                    <a
                      href={selectedProject.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-zinc-200 text-sm font-medium transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
