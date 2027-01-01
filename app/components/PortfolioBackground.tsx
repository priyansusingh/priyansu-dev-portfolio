"use client";

import React from "react";

export default function PortfolioBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#0a0a0b]"
      aria-hidden="true"
    >
      {/* Subtle architectural grid faded smoothly toward edges */}
      <div
        className="absolute inset-0 bg-arch-grid"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 55% at 50% 0%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 55% at 50% 0%, #000 35%, transparent 100%)",
        }}
      />

      {/* Restrained overhead cool light wash */}
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full opacity-40 blur-[120px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(228, 228, 231, 0.14) 0%, rgba(161, 161, 170, 0.05) 45%, transparent 75%)",
        }}
      />

      {/* Subtle film grain texture for tactile depth */}
      <div className="absolute inset-0 bg-noise opacity-[0.028] mix-blend-overlay" />
    </div>
  );
}
