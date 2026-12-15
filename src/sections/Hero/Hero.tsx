
"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-black bg-cover bg-center"
      style={{
          backgroundImage: "url('/images/backgrounds/hero.jpeg')",
          backgroundSize: "73%",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark overlay */}
      {/*<div className="absolute inset-0 bg-black/30" />*/}

      {/* Extra gradient for text readability */}
      <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/35 to-transparent" />

      {/* Hero content */}
      <div className="container-main relative z-10 flex min-h-screen flex-col justify-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="mb-5 font-roboto text-white">
          <span className="block text-[14px] font-extralight leading-4.25">
            Hi there!
          </span>

          <span className="block text-[20px] font-normal">
            It&apos;s me
          </span>
      </div>

      <h1 className="max-w-5xl font-poppins text-[120px] font-bold uppercase leading-25.75 tracking-tighter text-white">
        DHANANJAYA
      <br />
        SAMPATH
      </h1>

      <p className="mt-6 font-poppins text-[120px] font-bold leading-15.75 tracking-tighter text-[#ff3d0a]">
        AI<b>/</b>ML ENGINEER
      </p>
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <p className="font-mono text-[10px] tracking-[0.3em] text-white/40">
          SCROLL TO EXPLORE 
        </p>
      </div>

      {/* Passion Statement - Bottom Right */}
      <div className="absolute bottom-10 right-[3%] hidden w-85 text-center md:block">
        <p
          className="text-white/80"
          style={{
            fontFamily: "var(--font-roboto)",
            fontSize: "12px",
            fontWeight: 400,
            lineHeight: "14px",
          }}
        >
          Passionate about building smart solutions, learning,
          experimenting, and creating projects that turn data
          into meaningful insights with clean and efficient code.
        </p>

        <div className="mt-3 h-px w-full bg-white/80" />
      </div>
    </section>
  );
}
