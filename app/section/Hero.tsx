"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import avatar from "../../public/avatar.jpg";

export default function HeroSection() {
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime("IST");
      }
    };
    updateTime();
    const id = setInterval(updateTime, 30000);
    return () => clearInterval(id);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="root"
      className="relative min-h-[90vh] flex flex-col justify-center px-4 pt-28 pb-16"
    >
      <div className="max-w-5xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-7 text-left"
          >
            {/* Status Pill */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.09] text-xs font-mono text-zinc-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>Available for full-time roles</span>
                <span className="text-zinc-600">/</span>
                <span className="text-zinc-400">2027</span>
              </span>
            </motion.div>

            {/* Primary Display Heading */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-semibold tracking-[-0.04em] leading-[1.04] headline-gradient text-balance">
                Priyansu Singh
              </h1>
              <p className="text-xl sm:text-2xl font-normal tracking-[-0.02em] leading-[1.35] text-zinc-400 max-w-xl text-balance">
                Full-stack engineer crafting reliable web products,{" "}
                <span className="text-zinc-100">AI-powered tools</span>, and{" "}
                <span className="text-zinc-100">scalable systems</span>.
              </p>
            </motion.div>

            {/* Concise Bio */}
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-[15px] leading-relaxed text-zinc-400 max-w-lg"
            >
              Computer Science graduate (B.Tech CSE &apos;26) focused on Next.js,
              TypeScript, PostgreSQL, and DevOps workflows. I care deeply about
              clean architecture, tactile interfaces, and software that ships fast
              and holds up in production.
            </motion.p>

            {/* Actions */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-medium transition-all active:scale-[0.98]"
              >
                <span>Selected Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="./resume.pdf"
                download="Priyansu_Singh_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-zinc-200 text-sm font-medium transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-zinc-400" />
                <span>Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-zinc-400 hover:text-zinc-100 text-sm font-medium transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact</span>
              </a>
            </motion.div>

            {/* Social Row */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4 pt-2"
            >
              {[
                {
                  href: "https://github.com/priyansusingh",
                  icon: FaGithub,
                  label: "GitHub",
                },
                {
                  href: "https://www.linkedin.com/in/priyansusingh/",
                  icon: FaLinkedin,
                  label: "LinkedIn",
                },
                {
                  href: "https://x.com/priyansu__singh",
                  icon: FaTwitter,
                  label: "X / Twitter",
                },
                {
                  href: "mailto:aec.cse.priyansusingh@gmail.com",
                  icon: Mail,
                  label: "Email",
                },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="p-2 -ml-2 first:ml-0 rounded-full text-zinc-500 hover:text-zinc-100 hover:bg-white/[0.05] transition-colors"
                  >
                    <Icon className="w-[17px] h-[17px]" />
                  </a>
                );
              })}
              <span className="h-3.5 w-[1px] bg-white/[0.1] mx-1 hidden sm:inline-block" />
              <span className="text-xs font-mono text-zinc-500 hidden sm:inline-flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-[10px] text-zinc-400">
                  ⌘K
                </kbd>
                <span>to navigate</span>
              </span>
            </motion.div>
          </motion.div>

          {/* Right Editorial Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-start lg:justify-end"
          >
            <div className="w-full max-w-[330px] rounded-[22px] p-2.5 surface-card">
              <div className="relative aspect-[4/4.6] w-full rounded-[15px] overflow-hidden bg-zinc-900 border border-white/[0.06]">
                <Image
                  src={avatar}
                  alt="Portrait of Priyansu Singh"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 330px"
                  className="object-cover object-top grayscale-[28%] contrast-[1.04] hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/70 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Minimal Metadata Footer */}
              <div className="flex items-center justify-between px-2 pt-3 pb-1 text-[11px] font-mono text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-zinc-500" />
                  Asansol, IN
                </span>
                <span className="text-zinc-500 tabular-nums">
                  {istTime ? `${istTime} IST` : "IST (UTC+5:30)"}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quiet Metrics / Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 pt-8 border-t border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: "B.Tech '26", label: "Computer Science (CSE)" },
            { value: "1+ Year", label: "Full-Stack & DevOps" },
            { value: "150+", label: "DSA Problems Solved" },
            { value: "4+", label: "Shipped Full-Stack Apps" },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="text-lg sm:text-xl font-semibold tracking-tight text-zinc-100 tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs font-mono text-zinc-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
