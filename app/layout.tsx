import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Priyansu Singh — Full-Stack Engineer",
  description:
    "Portfolio of Priyansu Singh — Full-Stack Engineer & DevOps Enthusiast building reliable web products, AI tools, and scalable backend systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-[#0a0a0b] text-zinc-100 selection:bg-zinc-200 selection:text-zinc-900 overflow-x-hidden`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
