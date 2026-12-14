
"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-black bg-cover bg-center"
      style={{
          backgroundImage: "url('/images/backgrounds/hero1.png')",
          backgroundSize: "65%",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Extra gradient for text readability */}
      <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/35 to-transparent" />

      {/* Hero content */}
      <div className="container-main relative z-10 flex min-h-screen flex-col justify-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <p className="mb-5 font-mono text-xs tracking-[0.35em] text-white/70">
            WELCOME TO MY PORTFOLIO
          </p>

          <h1 className="max-w-5xl text-5xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl lg:text-9xl">
            DHANANJAYA
            <br />
            SAMPATH
          </h1>

          <p className="mt-6 text-sm font-semibold tracking-[0.35em] text-orange-500 sm:text-base">
            AI/ML ENGINEER
          </p>
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <p className="font-mono text-[10px] tracking-[0.3em] text-white/60">
          SCROLL TO EXPLORE
        </p>
      </div>
    </section>
  );
}
