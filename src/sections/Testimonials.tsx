"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { px, testimonials } from "@/lib/data";
import { ArrowIcon, Eyebrow, Reveal } from "@/components/ui";
import { cn } from "@/utils/cn";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = testimonials[active];

  const next = useCallback(
    () => setActive((a) => (a + 1) % testimonials.length),
    []
  );
  const prev = () =>
    setActive((a) => (a - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 7000);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-ink py-28 text-cream md:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="relative mx-auto max-w-[1500px] px-6 sm:px-10">
        <div className="flex items-end justify-between border-b border-cream/10 pb-8">
          <div>
            <Reveal>
              <Eyebrow className="text-cream/60">Client Voices</Eyebrow>
            </Reveal>
            <h2 className="display mt-6 text-5xl sm:text-6xl md:text-7xl">
              In their <span className="italic-serif text-gold">words</span>
            </h2>
          </div>
          <div className="hidden gap-3 sm:flex">
            <button
              onClick={prev}
              aria-label="Previous"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/25 transition-colors hover:bg-cream hover:text-ink"
            >
              <ArrowIcon className="h-4 w-4 rotate-180" />
            </button>
            <button
              onClick={next}
              aria-label="Next"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/25 transition-colors hover:bg-cream hover:text-ink"
            >
              <ArrowIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* portrait */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] max-w-md overflow-hidden rounded-sm">
              <AnimatePresence mode="wait">
                <motion.img
                  key={t.portrait}
                  src={px(t.portrait, 800, 1000)}
                  alt={t.author}
                  loading="lazy"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="font-serif text-2xl text-cream">{t.author}</p>
                <p className="eyebrow mt-1 text-cream/70">{t.role}</p>
              </div>
            </div>
          </div>

          {/* quote */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <span className="display block text-8xl leading-none text-gold/40">
                “
              </span>
              <div className="-mt-8 min-h-[14rem]">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={active}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="font-serif text-2xl leading-snug text-cream/95 sm:text-3xl md:text-4xl md:leading-[1.25]"
                  >
                    {t.quote}
                  </motion.blockquote>
                </AnimatePresence>
              </div>
            </div>

            {/* dots */}
            <div className="mt-10 flex items-center gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Testimonial ${i + 1}`}
                  className={cn(
                    "h-px transition-all duration-500",
                    i === active ? "w-12 bg-gold" : "w-6 bg-cream/25 hover:bg-cream/50"
                  )}
                />
              ))}
              <span className="ml-auto eyebrow text-cream/40">
                {String(active + 1).padStart(2, "0")} —{" "}
                {String(testimonials.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
