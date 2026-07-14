"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const LETTERS = "NEWANGLE".split("");

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};
const letter = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const dur = 2300;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(e * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onComplete, 450);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center overflow-hidden bg-ink text-cream"
      exit={{ y: "-101%" }}
      transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.06]" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex overflow-hidden"
        aria-label="Newangle"
      >
        {LETTERS.map((l, i) => (
          <span key={i} className="overflow-hidden">
            <motion.span
              variants={letter}
              className="display block text-[14vw] leading-none text-cream sm:text-[11vw] md:text-[9rem]"
            >
              {l}
            </motion.span>
          </span>
        ))}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="eyebrow mt-4 text-cream/60"
      >
        Interior &amp; Architecture · Rajkot, India
      </motion.p>

      {/* progress line */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-cream/15">
        <motion.div
          className="h-full bg-gold"
          style={{ width: `${count}%` }}
        />
      </div>

      <div className="absolute bottom-6 left-6 eyebrow text-cream/40">
        © Newangle Studio
      </div>
      <div className="absolute bottom-6 right-6 font-serif text-2xl text-cream/80 tabular-nums">
        {String(count).padStart(3, "0")}
      </div>
    </motion.div>
  );
}
