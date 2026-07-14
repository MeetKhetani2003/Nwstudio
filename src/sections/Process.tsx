"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { process } from "@/lib/data";
import { Eyebrow, Reveal } from "@/components/ui";

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="relative bg-white dark:bg-stone-900 py-28 md:py-36 transition-colors duration-500">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          {/* sticky intro */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <Eyebrow index="05" className="dark:text-stone-300">How we work</Eyebrow>
              </Reveal>
              <h2 className="display mt-6 text-5xl sm:text-6xl md:text-7xl text-stone-900 dark:text-stone-100">
                The <span className="italic-serif text-gold">process</span>
              </h2>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-sm text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  A calm, deliberate path from the first conversation to the day
                  you move in. Seven considered stages, one continuous vision.
                </p>
              </Reveal>
            </div>
          </div>

          {/* timeline */}
          <div className="lg:col-span-8">
            <div ref={ref} className="relative pl-12">
              {/* track + animated fill */}
              <div className="absolute left-[7px] top-3 bottom-3 w-px bg-stone-200 dark:bg-stone-800 transition-colors duration-500" />
              <motion.div
                style={{ scaleY }}
                className="absolute left-[7px] top-3 bottom-3 w-px origin-top bg-gold"
              />

              {process.map((step, i) => (
                <Reveal key={step.no} delay={i * 0.05} className="relative pb-14 last:pb-0 group">
                  <span className="absolute -left-12 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-gold bg-white dark:bg-stone-900 transition-colors duration-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold transition-transform duration-300 group-hover:scale-150" />
                  </span>
                  <div className="grid grid-cols-12 items-baseline gap-4">
                    <span className="col-span-2 font-serif text-3xl text-gold/70 group-hover:text-gold transition-colors duration-300 md:col-span-1 md:text-4xl">
                      {step.no}
                    </span>
                    <div className="col-span-10 md:col-span-11">
                      <h3 className="font-serif text-2xl text-stone-800 dark:text-stone-200 group-hover:text-stone-900 dark:group-hover:text-white transition-colors duration-300 md:text-3xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-stone-500 dark:text-stone-400 group-hover:text-stone-700 dark:group-hover:text-stone-300 transition-colors duration-300">
                        {step.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
