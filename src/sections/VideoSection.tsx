"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { px, studioImages } from "@/lib/data";
import { Eyebrow, Magnetic, Reveal, SplitText, useParallax } from "@/components/ui";

const VIDEO_SRC =
  "https://videos.pexels.com/video-files/7578546/7578546-uhd_3840_2160_30fps.mp4";

export default function VideoSection() {
  const [open, setOpen] = useState(false);
  const bgRef = useParallax(80);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden bg-ink text-cream">
      <div className="absolute inset-0 overflow-hidden">
        <div ref={bgRef} className="absolute inset-[-12%]">
          <img
            src={px(studioImages.videoPoster, 2000, 1200)}
            alt="Cinematic view of a luxury interior"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-ink/60" />
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.06]" />
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <Reveal>
          <Eyebrow className="text-cream/60">A Short Film</Eyebrow>
        </Reveal>
        <h2 className="display mt-6 max-w-4xl text-5xl sm:text-6xl md:text-8xl">
          <SplitText text="Inside" />{" "}
          <span className="italic-serif text-gold">Newangle</span>
        </h2>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/70">
          Two minutes inside the studio — our process, our makers, and the
          spaces we bring to life.
        </p>

        <Magnetic strength={0.4}>
          <button
            onClick={() => setOpen(true)}
            data-cursor="play"
            aria-label="Play film"
            className="group relative mt-12 flex h-28 w-28 items-center justify-center rounded-full border border-cream/40 transition-colors duration-500 hover:border-gold sm:h-32 sm:w-32"
          >
            <span className="absolute inset-0 animate-ping rounded-full border border-gold/40" />
            <span className="absolute inset-0 rounded-full bg-cream/0 transition-colors duration-500 group-hover:bg-cream" />
            <svg
              viewBox="0 0 24 24"
              className="relative h-7 w-7 translate-x-[2px] fill-cream transition-colors duration-500 group-hover:fill-ink"
              aria-hidden
            >
              <path d="M6 4.5v15l13-7.5z" />
            </svg>
          </button>
        </Magnetic>
        <span className="mt-5 eyebrow text-cream/60">Watch the film</span>
      </div>

      {/* modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm"
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors hover:bg-cream hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="aspect-video w-full max-w-5xl overflow-hidden rounded-sm bg-black shadow-2xl"
            >
              <video
                src={VIDEO_SRC}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
