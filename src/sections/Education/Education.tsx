"use client";

import { motion } from "framer-motion";

const education = [
  {
    title: "BSc in Information Technology",
    university: "Rajarata University of Sri Lanka",
    from: "October, 2024",
    to: "Present",
  },
  {
    title: "MSc in Artificial Intelligence",
    university: "University of Moratuwa",
    from: "One Day...",
    to: "One Day...",
  },
];

export default function Knowledge() {
  return (
    <motion.section
      id="education"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="relative min-h-[760px] overflow-hidden bg-[#050505] px-6 pb-14 pt-[230px] md:px-[4%] md:pt-[340px]"
    >
      {/* Background Heading */}
      <h2 className="pointer-events-none absolute right-[2%] top-12 z-0 text-right font-heading text-[clamp(3.2rem,8.5vw,8rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.065em] text-[#151515]">
        KNOWLEDGE
        <br />
        INITIALIZATION
      </h2>

      {/* Education Content */}
      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 md:grid-cols-2">

        {/* First Column */}
        <div className="pb-12 text-right md:pr-6">
          <h3 className="font-roboto text-[clamp(20px,2.1vw,34px)] font-light tracking-[-0.04em] text-[#e5e5e5]">
            {education[0].title}
          </h3>

          <p className="font-roboto text-sm font-light text-[#777777] md:text-base">
            {education[0].university}
          </p>

          <div className="mt-9 space-y-9 font-roboto font-light text-[#777777]">
            <div>
              <p className="text-lg">From</p>
              <p className="text-sm">{education[0].from}</p>
            </div>

            <div>
              <p className="text-lg">To</p>
              <p className="text-sm">{education[0].to}</p>
            </div>
          </div>
        </div>

        {/* Second Column */}
        <div className="border-t border-white/15 pt-10 text-left md:border-l md:border-t-0 md:pl-6 md:pt-0">
          <h3 className="font-roboto text-[clamp(20px,2.1vw,34px)] font-light tracking-[-0.04em] text-[#e5e5e5]">
            {education[1].title}
          </h3>

          <p className="font-roboto text-sm font-light text-[#777777] md:text-base">
            {education[1].university}
          </p>

          <div className="mt-9 space-y-9 font-roboto font-light text-[#777777]">
            <div>
              <p className="text-lg">From</p>
              <p className="text-sm">{education[1].from}</p>
            </div>

            <div>
              <p className="text-lg">To</p>
              <p className="text-sm">{education[1].to}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Horizontal Line */}
      <div className="absolute bottom-0 left-[4%] h-px w-[92%] bg-white/15" />
    </motion.section>
  );
}