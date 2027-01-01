"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-zinc-600 via-zinc-200 to-zinc-500 origin-left z-[60] pointer-events-none"
      aria-hidden="true"
    />
  );
}
