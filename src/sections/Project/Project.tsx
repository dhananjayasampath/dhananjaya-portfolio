
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";

const projects = [
  {
    id: "01",
    title: "Portfolio Web",
    category: "PERSONAL WEBSITE",
    description:
      "A motion-led personal portfolio built with Next.js, Tailwind CSS and Framer Motion. Designed to showcase my work, technical interests and development journey through a distinctive visual experience.",
    image: "/images/projects/portfolio.png",
    demoUrl: "",
  },
  {
    id: "02",
    title: "BookBloom",
    category: "MOBILE APPLICATION",
    description:
      "A book management application developed with Flutter and Firebase. It brings together user authentication, wishlists, reading history and a calendar to help readers organize their reading journey.",
    image: "/images/projects/bookbloom.png",
    demoUrl: "",
  },
  {
    id: "03",
    title: "Student Performance Prediction",
    category: "MACHINE LEARNING",
    description:
      "A machine learning project exploring the relationship between study hours, sleep duration and student performance. A Logistic Regression model classifies student outcomes into Pass and Fail.",
    image: "/images/projects/student-performance.png",
    demoUrl: "",
  },
];

export default function Project() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Update the active project according to page scroll.
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIndex = Math.min(
      projects.length - 1,
      Math.floor(latest * projects.length)
    );

    setActiveIndex(nextIndex);
  });

  const activeProject = projects[activeIndex];

  // Scroll to a selected project when its thumbnail is clicked.
  const goToProject = (index: number) => {
    const section = sectionRef.current;

    if (!section) return;

    const sectionTop =
      section.getBoundingClientRect().top + window.scrollY;

    const scrollDistance =
      section.offsetHeight - window.innerHeight;

    const progress = index / (projects.length - 1);

    window.scrollTo({
      top: sectionTop + scrollDistance * progress,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative h-[300vh] bg-[#050505]"
    >
      {/* Sticky Showcase */}
      <div className="sticky top-0 h-screen min-h-155 overflow-hidden">

        {/* Background Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="pointer-events-none absolute left-[4%] top-[8%] z-0 font-heading text-[clamp(55px,8vw,110px)] font-bold uppercase leading-[0.82] tracking-[-0.07em] text-[#171717]"
        >
          WORK IN
          <br />
          ACTION
        </motion.h2>

        {/* Project Counter */}
        <div className="absolute left-[4.2%] top-[36%] z-20 font-roboto text-[14px] text-white">
          <div className="mb-1 h-px w-11 bg-white/60" />
          <span>{activeProject.id}</span>
          <span className="mx-1 text-white/40">/</span>
          <span className="text-white/50">03</span>
        </div>

        {/* Project Thumbnails - Left */}
        <div className="absolute bottom-[5%] left-[8%] z-20 flex flex-row gap-3 md:bottom-auto md:left-[4%] md:top-[65%] md:flex-col">
          {projects.map((project, index) => (
            <motion.button
              key={project.id}
              onClick={() => goToProject(index)}
              animate={{
                opacity: activeIndex === index ? 1 : 0.38,
                scale: activeIndex === index ? 1.08 : 0.92,
              }}
              whileHover={{
                opacity: 1,
                scale: 1.08,
              }}
              transition={{ duration: 0.35 }}
              aria-label={`Show ${project.title}`}
              aria-current={
                activeIndex === index ? "true" : undefined
              }
              className={`relative h-12 w-12 overflow-hidden border ${
                activeIndex === index
                  ? "border-white/70"
                  : "border-white/10"
              }`}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="48px"
                className="object-cover"
              />
            </motion.button>
          ))}
        </div>

        {/* Main Project Image - Centre */}
        <div className="absolute left-1/2 top-[25%] z-10 w-[54vw] max-w-115 -translate-x-1/2 md:left-[30%] md:top-[35%] md:w-[36vw] md:translate-x-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="relative aspect-[2/1.8] w-full overflow-hidden bg-[#111111]"
            >
              <Image
                src={activeProject.image}
                alt={activeProject.title}
                fill
                priority
                sizes="(max-width: 768px) 54vw, 460px"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Project Description - Right */}
        <div className="absolute left-[8%] right-[8%] top-[67%] z-10 md:left-[70%] md:right-auto md:top-[70%] md:w-[25%]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {/* Category */}
              <p className="mb-3 font-roboto text-[9px] tracking-[0.18em] text-[#ff3d0a]">
                {activeProject.category}
              </p>

              {/* Project Title */}
              <h3 className="font-roboto text-[17px] font-normal text-white md:text-[14px]">
                {activeProject.title}
              </h3>

              {/* Description */}
              <p className="mt-3 font-roboto text-[11px] font-light leading-normal text-[#989898] md:text-[12px] md:leading-[1.45]">
                {activeProject.description}
              </p>

              {/* Live Demo */}
              {activeProject.demoUrl ? (
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block font-roboto text-[10px] font-normal text-[#ff3d0a] transition-opacity duration-300 hover:opacity-60"
                >
                  Live demo &gt;&gt;&gt;
                </a>
              ) : (
                <span className="mt-4 inline-block font-roboto text-[14px] font-normal text-[#ff3d0a]">
                  Live demo &gt;&gt;&gt;
                </span>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Line */}
        <div className="absolute bottom-0 left-[14.8%] right-[1%] h-px bg-white/25" />

      </div>
    </section>
  );
}
