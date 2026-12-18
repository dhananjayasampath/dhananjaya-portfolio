"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const email = "sasikadhananjaya433@gmail.com";

const socials = [
  {
    name: "LINKEDIN",
    url: "https://www.linkedin.com/in/dhananjayasampath/",
  },
  {
    name: "GITHUB",
    url: "https://github.com/DhananjayaSampath",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#050505] py-24 md:py-28"
    >
      {/* Background Typography */}
      <motion.h2
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="pointer-events-none absolute top-[75%] z-0 select-none font-heading text-[clamp(75px,13vw,135px)] font-bold uppercase leading-[0.82] tracking-[-0.07em] text-[#3d3d3d]"
      >
        REACH&nbsp; INTO&nbsp; MY&nbsp; WORLD
      </motion.h2>

      {/* Background Image */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 z-1 w-[min(90vw,450px)] -translate-x-1/2">
        <Image
          src="/images/contact/contact-v3.png"
          alt=""
          width={700}
          height={700}
          priority
          className="h-auto w-full object-contain opacity-70"
        />
      </div>

      {/* Main Content */}
      <div className="container-main relative z-10 flex flex-1 flex-col justify-center pb-24">

        {/* Contact Content */}
        <div className="mt-20 grid grid-cols-1 gap-16 md:mt-5 md:grid-cols-2 md:items-end">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <p className="mb-3 font-roboto text-[12px] font-extralight tracking-[0.08em] text-white/60">
              Have something in mind?
            </p>

            <h3 className="font-heading text-[clamp(32px,5vw,32px)] font-extralight leading-[0.95] tracking-tighter text-white">
              Let&apos;s build
              <br />
              something amazing
              <br />
              together
            </h3>

            <p className="mt-7 max-w-97.5 font-roboto text-[13px] font-light leading-[1.6] text-[#989898]">
              I&apos;m always interested in new opportunities,
              creative ideas and meaningful collaborations.
              Let&apos;s connect and build something valuable together.
            </p>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="md:justify-self-end md:w-[60%]"
          >
            {/* Email Label */}
            <p className="mb-4 font-roboto text-[10px] tracking-[0.18em] text-[#777777]">
              EMAIL ME AT
            </p>

            {/* Email Link */}
            <a
              href={`mailto:${email}`}
              className="group inline-flex items-center gap-3 border-b border-white/30 pb-3 font-roboto text-[clamp(16px,2vw,23px)] font-light text-white transition-colors duration-300 hover:border-[#ff3d0a] hover:text-[#ff3d0a]"
            >
              {email}
              <span className="text-[18px] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                ↗
              </span>
            </a>

            {/* Social Links */}
            <div className="mt-12">
              <p className="mb-5 font-roboto text-[10px] tracking-[0.18em] text-[#777777]">
                FIND ME ON
              </p>

              <div className="flex flex-wrap gap-x-8 gap-y-4">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-roboto text-[11px] tracking-[0.12em] text-[#989898] transition-colors duration-300 hover:text-[#ff3d0a]"
                  >
                    {social.name} ↗
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="container-main absolute bottom-6 left-0 right-0 z-10 flex flex-col justify-between gap-5 pt-6 md:flex-row md:items-center"
      >
        <p className="font-roboto text-[11px] font-light text-[#777777]">
          © 2026 Dhananjaya Sampath. All rights reserved.
        </p>

        <a
          href="#home"
          className="font-roboto text-[10px] tracking-[0.12em] text-[#989898] transition-colors duration-300 hover:text-[#ff3d0a]"
        >
          BACK TO TOP ↑
        </a>
      </motion.footer>
    </section>
  );
}