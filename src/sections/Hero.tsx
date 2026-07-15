"use client";
import { useState, useEffect } from "react";
import { px } from "@/lib/data";
import { useNav } from "@/lib/nav";
import { ArrowIcon, Magnetic, SplitText, useParallax } from "@/components/ui";

export default function Hero() {
  const [content, setContent] = useState<any>({});
  
  useEffect(() => {
      fetch("/api/cms?page=home").then(r => r.ok ? r.json() : {}).then((data: any) => {
          setContent(data.content || {});
      });
  }, []);

  const { scrollToSection } = useNav();
  const parallaxRef = useParallax(90);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* background */}
      <div className="absolute inset-0 overflow-hidden">
        <div ref={parallaxRef} className="absolute inset-[-12%]">
          <img
            src={content.heroBgImage ? `/api/images/${content.heroBgImage}` : px(7722168, 2000, 1300)}
            alt="Light-filled modern luxury interior with sculptural lighting"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/25 to-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/50 to-transparent" />
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.06]" />
      </div>

      {/* top meta */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] items-center justify-between px-6 pt-28 sm:px-10 sm:pt-32">
        <span className="eyebrow text-cream/60">Est. 2013 · Rajkot</span>
        <span className="hidden eyebrow text-cream/60 sm:block">
          Interior &amp; Architecture
        </span>
      </div>

      {/* main */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-center px-6 py-16 sm:px-10">
        <p className="eyebrow mb-5 text-cream/70">
          <span className="text-gold">●</span> Newangle Design Studio
        </p>

        <h1 className="display text-cream">
          <SplitText
            as="span"
            text={content.heroWord1 || "NEWANGLE"}
            className="block text-[clamp(3rem,15vw,12rem)] leading-[0.82]"
          />
          <span className="mt-2 block overflow-hidden">
            <span className="italic-serif block text-[clamp(1.5rem,6.5vw,4.5rem)] text-gold">
              {content.heroWord2 || "Design Studio"}
            </span>
          </span>
        </h1>

        <div className="mt-10 flex max-w-xl flex-col gap-9 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-sm text-pretty text-base leading-relaxed text-cream/80">
            {content.heroSubtext || "Crafting timeless interior & architectural experiences — where light, material and proportion become emotion."}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Magnetic strength={0.3}>
              <button
                onClick={() => scrollToSection("projects")}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-cream px-8 py-4 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink"
              >
                <span className="absolute inset-0 translate-y-full bg-gold transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                <span className="relative z-10 flex items-center gap-3">
                  Explore Projects <ArrowIcon className="h-4 w-4" />
                </span>
              </button>
            </Magnetic>
            <Magnetic strength={0.3}>
              <button
                onClick={() => scrollToSection("contact")}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-cream/40 px-8 py-4 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-cream"
              >
                <span className="absolute inset-0 translate-y-full bg-ink/90 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                <span className="relative z-10">Book Consultation</span>
              </button>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* scroll indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] items-end justify-between px-6 pb-10 sm:px-10">
        <button
          onClick={() => scrollToSection("about")}
          className="group flex items-center gap-4 text-cream/70 transition-colors hover:text-cream"
        >
          <span className="relative flex h-12 w-px overflow-hidden bg-cream/25">
            <span className="absolute left-0 top-0 h-4 w-px animate-scrollDot bg-gold" />
          </span>
          <span className="eyebrow">Scroll to explore</span>
        </button>
        <div className="hidden items-center gap-8 text-right sm:flex">
          <div>
            <p className="font-serif text-3xl text-cream">100+</p>
            <p className="eyebrow text-cream/50">Projects</p>
          </div>
          <div className="h-10 w-px bg-cream/20" />
          <div>
            <p className="font-serif text-3xl text-cream">12+</p>
            <p className="eyebrow text-cream/50">Years</p>
          </div>
        </div>
      </div>
    </section>
  );
}
