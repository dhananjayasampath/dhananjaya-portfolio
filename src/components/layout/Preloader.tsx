
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = 1800;
    const intervalTime = 20;
    const increment = (100 * intervalTime) / duration;

    const timer = setInterval(() => {
      setProgress((current) => {
        const next = Math.min(current + increment, 100);

        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => setVisible(false), 350);
        }

        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-[#050505]"
        >
          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-10 text-center"
          >
            <p className="font-heading text-[clamp(24px,5vw,42px)] font-light tracking-tighter text-white">
              DHANANJAYA
            </p>

            <p className="mt-1 font-roboto text-[9px] tracking-[0.45em] text-[#ff3d0a] sm:text-[10px]">
              AI/ML ENGINEER
            </p>
          </motion.div>

          {/* Progress line */}
          <div className="h-px w-48 overflow-hidden bg-white/15 sm:w-60">
            <motion.div
              className="h-full bg-[#ff3d0a]"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Percentage */}
          <div className="mt-4 flex w-48 justify-between font-mono text-[9px] tracking-widest text-[#777777] sm:w-60">
            <span>LOADING EXPERIENCE</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
