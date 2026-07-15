"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { px } from "@/lib/data";
import { useNav } from "@/lib/nav";
import { ArrowIcon, Eyebrow, useIsDesktop } from "@/components/ui";
import { cn } from "@/utils/cn";

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalPortfolio() {
  const { scrollToSection } = useNav();
  const isDesktop = useIsDesktop();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [panels, setPanels] = useState<any[]>([]);

  useEffect(() => {
    async function fetchFeatured() {
        try {
            const res = await fetch("/api/projects");
            if (res.ok) {
                const data = await res.json();
                const featured = data.projects.filter((p: any) => p.showInInteractive);
                
                if (featured.length === 0) {
                    setPanels([
                        { id: "/interior 4.jpg", title: "Minimalist Haven", category: "Interior · 2025", sub: "Calm urban living" },
                        { id: "/interior 8.jpg", title: "Glass House", category: "Villa · 2024", sub: "Outdoors brought inside" },
                        { id: "/interior2.jpg", title: "Oasis Residence", category: "Interior · 2023", sub: "Warm tones and natural materials" },
                    ]);
                } else {
                    setPanels(featured);
                }
            }
        } catch (e) {
            console.error("Failed to fetch featured projects", e);
        }
    }
    fetchFeatured();
  }, []);

  useEffect(() => {
    if (!isDesktop || !window.matchMedia("(min-width: 1024px)").matches || panels.length === 0) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const distance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current)
              progressRef.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      return tween;
    }, section);

    return () => ctx.revert();
  }, [isDesktop, panels]);

  const introW = isDesktop ? "w-[88vw]" : "w-[85vw] shrink-0";
  const imgW = isDesktop ? "w-[80vw]" : "w-[82vw] shrink-0";

  return (
    <section
      ref={sectionRef}
      className="relative bg-ink text-cream"
      aria-label="Portfolio reel"
    >
      <div
        ref={trackRef}
        className={cn(
          "flex",
          isDesktop ? "h-[100svh]" : "h-auto overflow-x-auto hide-scrollbar snap-x snap-mandatory py-24"
        )}
      >
        {/* intro */}
        <div
          className={cn(
            "relative flex h-[100svh] shrink-0 items-center",
            introW,
            !isDesktop && "snap-center"
          )}
        >
          <div className="px-8 sm:px-16">
            <Eyebrow className="text-cream/60">Interactive Portfolio</Eyebrow>
            <h2 className="display mt-6 text-6xl text-cream sm:text-7xl md:text-8xl">
              Step inside <br />
              <span className="italic-serif text-gold">our world</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/60">
              A horizontal reel through spaces we've shaped — scroll to move
              through the gallery.
            </p>
            <div className="mt-8 flex items-center gap-3 text-cream/50">
              <ArrowIcon className="h-4 w-4" />
              <span className="eyebrow">Scroll to advance</span>
            </div>
          </div>
        </div>

        {/* image panels */}
        {panels.map((p, i) => (
          <div
            key={p._id || p.id}
            className={cn(
              "relative h-[100svh] shrink-0 overflow-hidden",
              imgW,
              !isDesktop && "snap-center"
            )}
          >
            <img
              src={p.imageId ? `/api/images/${p.imageId}` : px(p.id, 1400)}
              alt={p.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/20" />
            <div className="absolute left-8 top-8 font-serif text-2xl text-cream/40 sm:left-12 sm:top-12">
              0{i + 1}
            </div>
            <div className="absolute inset-x-8 bottom-8 flex items-end justify-between sm:inset-x-12 sm:bottom-12">
              <div>
                <span className="eyebrow eyebrow-gold">{p.category}</span>
                <h3 className="mt-3 font-serif text-4xl text-cream sm:text-6xl">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-cream/70">{p.description || p.sub}</p>
              </div>
            </div>
          </div>
        ))}

        {/* outro */}
        <div
          className={cn(
            "relative flex h-[100svh] shrink-0 items-center justify-center text-center",
            isDesktop ? "w-[60vw]" : "w-[85vw] snap-center"
          )}
        >
          <div className="px-8">
            <p className="eyebrow eyebrow-gold">More to explore</p>
            <h3 className="display mt-5 text-5xl text-cream sm:text-7xl">
              Let's build <br />
              <span className="italic-serif text-gold">something timeless</span>
            </h3>
            <button
              onClick={() => scrollToSection("contact")}
              className="group mt-9 inline-flex items-center gap-3 rounded-full border border-cream/30 px-8 py-4 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-cream transition-colors hover:bg-cream hover:text-ink"
            >
              Start a project <ArrowIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* progress bar (desktop) */}
      {isDesktop && (
        <div className="pointer-events-none absolute bottom-8 left-1/2 z-10 h-px w-48 -translate-x-1/2 bg-cream/20">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 bg-gold"
          />
        </div>
      )}
    </section>
  );
}
