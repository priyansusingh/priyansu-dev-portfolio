"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Terminal } from "lucide-react";
import SpotlightCard from "../components/SpotlightCard";

export default function AboutSection() {
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "Type 'help' or click a command below.",
  ]);

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    let response: string[] = [];

    switch (trimmed) {
      case "help":
        response = [
          "bio       — overview",
          "exp       — work experience",
          "edu       — education",
          "stack     — core technologies",
          "devops    — engineering focus",
          "clear     — reset output",
        ];
        break;
      case "bio":
        response = [
          "Priyansu Singh — Full-Stack Engineer & DevOps Enthusiast",
          "B.Tech CSE '26 graduate shipping clean, reliable web apps.",
        ];
        break;
      case "exp":
        response = [
          "Twilearn · Full Stack Web Developer Intern (Dec 2024 – Jan 2025)",
          "Built a responsive EdTech platform using Next.js, TypeScript & Tailwind.",
        ];
        break;
      case "edu":
        response = [
          "Asansol Engineering College (2022 – 2026)",
          "B.Tech in Computer Science & Engineering · 7.41 CGPA",
        ];
        break;
      case "stack":
        response = [
          "Frontend : Next.js, React, TypeScript, Tailwind CSS",
          "Backend  : Node.js, Express, PostgreSQL, Prisma, Drizzle, MongoDB",
          "Systems  : Docker, Linux, Git, C++, Java",
        ];
        break;
      case "devops":
        response = [
          "Reproducible Docker containers, clean CI/CD pipelines,",
          "and Linux-first deployment workflows.",
        ];
        break;
      case "clear":
        setTerminalOutput(["Terminal cleared. Type 'help' to explore."]);
        setTerminalInput("");
        return;
      default:
        response = [`command not found: '${trimmed}'. Try 'help'.`];
    }

    setTerminalOutput((prev) => [...prev, `$ ${cmd}`, ...response]);
    setTerminalInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && terminalInput.trim()) {
      runCommand(terminalInput);
    }
  };

  return (
    <section
      id="about"
      className="py-24 px-4 border-t border-white/[0.06] relative"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
            02 / About &amp; Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-100">
            Background
          </h2>
          <p className="text-sm sm:text-[15px] text-zinc-400 max-w-lg">
            Engineering full-stack products with an emphasis on clarity, maintainability, and smooth deployment pipelines.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1: Bio */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex"
          >
            <SpotlightCard className="p-6 sm:p-8 flex flex-col justify-between w-full gap-6">
              <div className="space-y-4">
                <p className="text-base sm:text-lg leading-relaxed text-zinc-200 font-normal">
                  I&apos;m a{" "}
                  <span className="text-white font-medium">
                    Computer Science graduate
                  </span>{" "}
                  and full-stack web developer with a strong interest in{" "}
                  <span className="text-white font-medium">DevOps</span> and
                  modern AI-assisted products.
                </p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-400">
                  Over the past year and a half, I&apos;ve built end-to-end web
                  applications—from relational schemas and API design to
                  responsive interfaces and production deployments. I enjoy
                  working across the stack, automating workflows, and constantly
                  refining how software is built and shipped.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/[0.07]">
                {[
                  {
                    title: "Frontend",
                    desc: "Next.js, React, TypeScript & accessible UI craft.",
                  },
                  {
                    title: "Backend",
                    desc: "Node.js APIs, PostgreSQL, Prisma & Drizzle ORM.",
                  },
                  {
                    title: "DevOps",
                    desc: "Docker, Linux environments & streamlined CI/CD.",
                  },
                ].map((pillar) => (
                  <div key={pillar.title} className="space-y-1">
                    <h3 className="text-sm font-medium text-zinc-100">
                      {pillar.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-zinc-500">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 2: Interactive Minimal Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <SpotlightCard className="p-5 flex flex-col justify-between w-full font-mono text-xs">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.07]">
                <span className="inline-flex items-center gap-2 text-zinc-400">
                  <Terminal className="w-3.5 h-3.5 text-zinc-500" />
                  <span>priyansu.sh</span>
                </span>
                <span className="text-[10px] text-zinc-600">interactive</span>
              </div>

              <div className="flex-1 min-h-[160px] max-h-[190px] overflow-y-auto space-y-1.5 pr-1">
                {terminalOutput.map((line, idx) => (
                  <div
                    key={idx}
                    className={
                      line.startsWith("$")
                        ? "text-zinc-100 font-medium"
                        : line.startsWith("command not found")
                        ? "text-zinc-500 italic"
                        : "text-zinc-400 text-[11px] leading-relaxed"
                    }
                  >
                    {line}
                  </div>
                ))}
              </div>

              <div className="pt-3 mt-3 border-t border-white/[0.07] space-y-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {["bio", "exp", "edu", "stack", "devops", "clear"].map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => runCommand(cmd)}
                      className="px-2 py-0.5 rounded bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.07] text-[10px] text-zinc-300 transition-colors"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 bg-black/40 border border-white/[0.08] rounded-lg px-2.5 py-2">
                  <span className="text-zinc-500">$</span>
                  <input
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="type command + enter"
                    aria-label="Interactive terminal command input"
                    className="w-full bg-transparent text-zinc-100 placeholder-zinc-600 text-[11px] focus:outline-none"
                  />
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 3: Experience & Education Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Experience */}
              <SpotlightCard className="p-6 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span className="inline-flex items-center gap-2">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Experience</span>
                  </span>
                  <span>Dec 2024 — Jan 2025</span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-zinc-100">
                    Full Stack Web Developer Intern
                  </h3>
                  <p className="text-sm text-zinc-400">Twilearn</p>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  Designed and built a dynamic EdTech platform with Next.js, TypeScript, and Tailwind CSS, collaborating on requirements and optimizing server-side logic and API integrations.
                </p>
              </SpotlightCard>

              {/* Education */}
              <SpotlightCard className="p-6 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span className="inline-flex items-center gap-2">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Education</span>
                  </span>
                  <span>2022 — 2026</span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-zinc-100">
                    B.Tech in Computer Science &amp; Engineering
                  </h3>
                  <p className="text-sm text-zinc-400">
                    Asansol Engineering College · 7.41 CGPA
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  Core coursework in Data Structures &amp; Algorithms, Operating Systems, DBMS, OOP, and Computer Networks. Solved 150+ DSA problems across LeetCode, GFG, and Coding Ninjas.
                </p>
              </SpotlightCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
