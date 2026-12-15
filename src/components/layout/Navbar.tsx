
"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "/ About", href: "#about" },
  { label: "/ Education", href: "#education" },
  { label: "/ Projects", href: "#projects" },
  { label: "/ Contact", href: "#contact" },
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
          className="font-heading text-[14px] font-thin tracking-tight text-[#989898]"
        >
          have a nice day !
        </a>

        {/* Desktop Navigation */}
        <div
          className="absolute left-160 hidden items-center md:flex"
          style={{ gap: "5px" }}
        >
          {links.map((link) => (
            <div
              key={link.label}
              className="flex items-center"
              style={{ gap: "8px" }}
            >
              <a href={link.href} className="navbar-link">
                {link.label}
              </a>

              
            </div>
          ))}
        </div>

        {/* Download CV */}
        <a
          href="/Dhananjaya_CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="download-cv hidden md:block"
        >
          Download CV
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
        <div className="flex flex-col gap-6 bg-black/90 px-8 py-8 md:hidden">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="navbar-link"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </motion.header>
  );
}