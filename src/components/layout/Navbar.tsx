
"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const links = [
  { label: "Home / ", href: "#home" },
  { label: "About / ", href: "#about" },
  { label: "Education /", href: "#education" },
  { label: "Projects /", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed left-0 top-0 z-50 w-full bg-transparent"
    >
      <nav className="container-main relative flex h-20 items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="font-heading text-xl font-bold tracking-tight text-white"
        >
          DS<span className="text-[#ff3d0a]">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="absolute left-179.5 hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-(family-name:--font-roboto) text-[16px] font-normal leading-3.5 tracking-normal text-[#989898] opacity-100 transition-colors hover:text-[#ff3d0a]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Let's Talk */}
        <a
          href="#contact"
          className="hidden px-5 py-3 text-xs uppercase tracking-widest text-white transition-colors hover:text-[#ff3d0a] md:block"
        >
          Let&apos;s Talk ↗
        </a>

        {/* Mobile Menu Button */}
        <button
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-white md:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="flex flex-col gap-6 bg-transparent px-8 py-8 md:hidden">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-(family-name:--font-roboto) text-[16px] font-normal leading-3.5 text-[#989898] opacity-100 transition-colors hover:text-[#ff3d0a]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </motion.header>
  );
}
