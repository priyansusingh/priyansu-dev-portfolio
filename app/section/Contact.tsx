"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from "lucide-react";
import SpotlightCard from "../components/SpotlightCard";

const EMAIL = "aec.cse.priyansusingh@gmail.com";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name || "Portfolio Visitor"}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 border-t border-white/[0.06] relative"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
                04 / Contact
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-100 leading-tight text-balance">
                Let&apos;s build something meaningful together.
              </h2>
              <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed">
                Open to full-time software engineering roles, freelance product work, and interesting collaborations.
              </p>
            </div>

            {/* Email Copy Block */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 p-2 pl-4 rounded-full bg-white/[0.03] border border-white/[0.09]">
                <span className="text-xs sm:text-[13px] font-mono text-zinc-200 truncate">
                  {EMAIL}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-medium transition-colors flex-shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 pl-1">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-zinc-100 transition-colors"
                >
                  <span>Open in Gmail</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-1 hover:text-zinc-100 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Default Mail App</span>
                </a>
              </div>
            </div>

            {/* Location + Social List */}
            <div className="pt-6 border-t border-white/[0.07] space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                <MapPin className="w-3.5 h-3.5" />
                <span>Asansol, West Bengal, India · IST (UTC+5:30)</span>
              </div>

              <div className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
                {[
                  {
                    name: "GitHub",
                    handle: "@priyansusingh",
                    href: "https://github.com/priyansusingh",
                  },
                  {
                    name: "LinkedIn",
                    handle: "in/priyansusingh",
                    href: "https://www.linkedin.com/in/priyansusingh/",
                  },
                  {
                    name: "X / Twitter",
                    handle: "@priyansu__singh",
                    href: "https://x.com/priyansu__singh",
                  },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3 text-sm group"
                  >
                    <span className="text-zinc-300 group-hover:text-white transition-colors">
                      {social.name}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors">
                      <span>{social.handle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Minimal Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-zinc-100">
                    Send a message
                  </h3>
                  <p className="text-xs text-zinc-500">
                    Opens your email client pre-filled with your note.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-mono text-zinc-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.09] text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/[0.28] transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-mono text-zinc-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="you@domain.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.09] text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/[0.28] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="text-xs font-mono text-zinc-400"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="Role, project, or collaboration"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.09] text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/[0.28] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-mono text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell me a bit about what you're building..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.09] text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/[0.28] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-5 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-medium inline-flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
                >
                  <span>Compose Email</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
