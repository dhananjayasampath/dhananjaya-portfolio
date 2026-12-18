
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#050505] text-white"
    >
      {/* Desktop Layout */}
      <div className="relative mx-auto hidden min-h-180 max-w-360 lg:block">

        {/* Vertical Background Title */}
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute -left-49 top-105 w-130 -translate-y-1/2 -rotate-90 text-left font-heading text-[120px] font-bold uppercase leading-none tracking-[-0.06em] text-[#171717]"
        >
          BEHIND&nbsp;THE CODE
        </motion.h2>

        {/* Short Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="absolute left-[11%] top-[20%] w-62.5 font-roboto text-[14px] font-normal leading-4.5 text-[#B0B0B0]"
        >
          I am an
          <br />
          Undergraduate at
          <br />
          Rajarata University of Sri Lanka
          <div className="mt-2 h-px w-full bg-white/20" />
        </motion.p>

        

        {/* Main Colour Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="absolute right-[36%] top-[8%] h-82.5 w-82.5 overflow-hidden"
        >
          <Image
            src="/images/aboutImages/about1.png"
            alt="Dhananjaya portrait"
            fill
            priority={false}
            sizes="330px"
            className="object-cover"
          />
        </motion.div>

        {/* Secondary Black and White Portrait */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="absolute bottom-[14%] left-[25%] h-57.5 w-57.5 overflow-hidden"
        >
          <Image
            src="/images/aboutImages/about2.png"
            alt="Dhananjaya black and white portrait"
            fill
            sizes="230px"
            className="object-cover"
          />
        </motion.div>

        {/* About Description */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute bottom-[14%] right-[12%] w-[38%] max-w-120"
        >
          <p className="font-roboto text-[13px] font-normal leading-4.5 text-[#A0A0A0]">
            I&apos;m a developer focused on building intelligent and
            efficient solutions using data and modern technologies.
            I enjoy working on solutions that analyze patterns,
            technologies, and transform raw data into meaningful
            insights. From data preprocessing to model development,
            I aim to create systems that are accurate, scalable,
            and useful in real-world scenarios.
          </p>

          <p className="mt-4 font-roboto text-[13px] font-normal leading-4.5 text-[#A0A0A0]">
            My journey in AI and machine learning is driven by
            curiosity and continuous learning. I&apos;m actively exploring
            areas like computer vision, data analysis, and modern
            optimization while strengthening my foundation in
            programming and algorithms. I focus on writing clean,
            efficient code and building projects that combine
            practical impact with smart, data-driven decision making.
          </p>
        </motion.div>
      </div>

      {/* Mobile Layout */}
      <div className="flex flex-col gap-10 px-6 py-20 lg:hidden">

        <h2 className="font-heading text-5xl font-bold uppercase leading-none tracking-tighter text-[#171717]">
          BEHIND THE CODE
        </h2>

        <p className="font-roboto text-sm leading-6 text-[#B0B0B0]">
          I am an Undergraduate at Rajarata University of Sri Lanka.
        </p>

        <div className="relative aspect-square w-full max-w-95 self-end">
          <Image
            src="/images/aboutImages/about1.png"
            alt="Dhananjaya portrait"
            fill
            sizes="90vw"
            className="object-cover"
          />
        </div>

        <div className="relative aspect-square w-[65%] max-w-65">
          <Image
            src="/images/aboutImages/about2.png"
            alt="Dhananjaya black and white portrait"
            fill
            sizes="65vw"
            className="object-cover"
          />
        </div>

        <div className="font-roboto text-[12px] leading-4.25 text-[#A0A0A0]">
          <p>
            I&apos;m a developer focused on building intelligent and
            efficient solutions using data and modern technologies.
            I enjoy working on solutions that analyze patterns and
            transform raw data into meaningful insights. From data
            preprocessing to model development, I aim to create
            systems that are accurate, scalable, and useful in
            real-world scenarios.
          </p>

          <p className="mt-4">
            My journey in AI and machine learning is driven by
            curiosity and continuous learning. I&apos;m actively exploring
            computer vision, data analysis, and modern optimization
            while strengthening my foundation in programming and
            algorithms.
          </p>
        </div>
      </div>
      <div className="absolute bottom-13.75 left-[14%] right-[0%] h-0.5 bg-white/10" />
    </section>
  );
}
