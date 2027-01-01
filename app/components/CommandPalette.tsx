"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Copy,
  Download,
  Home,
  Layers,
  Mail,
  Search,
  User,
  Wrench,
  Check,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteItem {
  id: string;
  label: string;
  hint?: string;
  group: "Navigate" | "Actions" | "Social";
  icon: React.ReactNode;
  action: () => void;
}

const EMAIL = "aec.cse.priyansusingh@gmail.com";

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const navigateTo = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const items = useMemo<PaletteItem[]>(
    () => [
      {
        id: "nav-home",
        label: "Home",
        hint: "Top",
        group: "Navigate",
        icon: <Home className="w-4 h-4" />,
        action: () => navigateTo("root"),
      },
      {
        id: "nav-projects",
        label: "Projects",
        hint: "Selected work",
        group: "Navigate",
        icon: <Layers className="w-4 h-4" />,
        action: () => navigateTo("projects"),
      },
      {
        id: "nav-about",
        label: "About & Experience",
        hint: "Bio & timeline",
        group: "Navigate",
        icon: <User className="w-4 h-4" />,
        action: () => navigateTo("about"),
      },
      {
        id: "nav-skills",
        label: "Skills & Stack",
        hint: "Tools",
        group: "Navigate",
        icon: <Wrench className="w-4 h-4" />,
        action: () => navigateTo("skills"),
      },
      {
        id: "nav-contact",
        label: "Contact",
        hint: "Get in touch",
        group: "Navigate",
        icon: <Mail className="w-4 h-4" />,
        action: () => navigateTo("contact"),
      },
      {
        id: "act-email",
        label: copied ? "Email copied" : "Copy email address",
        hint: EMAIL,
        group: "Actions",
        icon: copied ? (
          <Check className="w-4 h-4 text-emerald-400" />
        ) : (
          <Copy className="w-4 h-4" />
        ),
        action: () => {
          navigator.clipboard.writeText(EMAIL);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        },
      },
      {
        id: "act-resume",
        label: "Download Resume / CV",
        hint: "PDF",
        group: "Actions",
        icon: <Download className="w-4 h-4" />,
        action: () => {
          const link = document.createElement("a");
          link.href = "./resume.pdf";
          link.download = "Priyansu_Singh_Resume.pdf";
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.click();
          onClose();
        },
      },
      {
        id: "act-codelens",
        label: "Open CodeLens",
        hint: "Live app",
        group: "Actions",
        icon: <Code2 className="w-4 h-4" />,
        action: () => {
          window.open("https://code-lens-zeta.vercel.app/", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-uddeshya",
        label: "Open Uddeshya AI",
        hint: "Live app",
        group: "Actions",
        icon: <Code2 className="w-4 h-4" />,
        action: () => {
          window.open("https://uddeshya-ai.vercel.app/", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-postgenix",
        label: "Open PostgeniX AI",
        hint: "Live app",
        group: "Actions",
        icon: <Code2 className="w-4 h-4" />,
        action: () => {
          window.open("https://postgenix-ai.vercel.app/", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "soc-github",
        label: "GitHub",
        hint: "@priyansusingh",
        group: "Social",
        icon: <FaGithub className="w-4 h-4" />,
        action: () => {
          window.open("https://github.com/priyansusingh", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "soc-linkedin",
        label: "LinkedIn",
        hint: "/in/priyansusingh",
        group: "Social",
        icon: <FaLinkedin className="w-4 h-4" />,
        action: () => {
          window.open(
            "https://www.linkedin.com/in/priyansusingh/",
            "_blank",
            "noopener,noreferrer"
          );
          onClose();
        },
      },
      {
        id: "soc-x",
        label: "X / Twitter",
        hint: "@priyansu__singh",
        group: "Social",
        icon: <FaTwitter className="w-4 h-4" />,
        action: () => {
          window.open("https://x.com/priyansu__singh", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [copied]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q)) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, filtered, activeIndex, onClose]);

  const groups: PaletteItem["group"][] = ["Navigate", "Actions", "Social"];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[16vh] px-4 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#111113] border border-white/[0.12] shadow-2xl shadow-black/80 overflow-hidden"
          >
            {/* Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
              <Search className="w-4 h-4 text-zinc-500 flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
              />
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-zinc-400 bg-white/[0.05] border border-white/[0.08] rounded">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[340px] overflow-y-auto p-2 space-y-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-zinc-500">
                  No results for &ldquo;{query}&rdquo;
                </div>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((item) => item.group === group);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="space-y-0.5">
                      <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                        {group}
                      </div>
                      {groupItems.map((item) => {
                        const globalIndex = filtered.findIndex((x) => x.id === item.id);
                        const isActive = globalIndex === activeIndex;
                        return (
                          <button
                            key={item.id}
                            onMouseEnter={() => setActiveIndex(globalIndex)}
                            onClick={item.action}
                            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm transition-colors ${
                              isActive
                                ? "bg-white/[0.08] text-white"
                                : "text-zinc-300 hover:bg-white/[0.05]"
                            }`}
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <span
                                className={
                                  isActive ? "text-zinc-100" : "text-zinc-500"
                                }
                              >
                                {item.icon}
                              </span>
                              <span className="truncate font-medium">{item.label}</span>
                            </span>
                            <span className="flex items-center gap-2 text-xs font-mono text-zinc-500 flex-shrink-0 pl-2">
                              {item.hint && <span className="hidden sm:inline truncate max-w-[160px]">{item.hint}</span>}
                              {group !== "Navigate" && (
                                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/[0.06] bg-white/[0.015] text-[11px] font-mono text-zinc-500">
              <span>Use ↑↓ to navigate · ↵ to select</span>
              <span>priyansu.dev</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
