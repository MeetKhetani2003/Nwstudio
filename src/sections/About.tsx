"use client";
import { useState, useEffect } from "react";
import { px, studioImages } from "@/lib/data";
import { useNav } from "@/lib/nav";
import {
  Eyebrow,
  Magnetic,
  Reveal,
  SplitText,
  useParallax,
} from "@/components/ui";
import { ArrowIcon } from "@/components/ui";

const philosophy = [
  {
    k: "Philosophy",
    v: "We design for how a space should feel long before how it should look.",
  },
  {
    k: "Approach",
    v: "Restrained palettes, honest materials and a relentless focus on detail.",
  },
  {
    k: "Vision",
    v: "To create architecture that ages gracefully and feels inevitable.",
  },
];

export default function About({ pageName = "home" }: { pageName?: string }) {
  const { scrollToSection } = useNav();
  const portraitRef = useParallax(60);
  const detailRef = useParallax(-40);
  
  const [content, setContent] = useState<any>({});
  
  useEffect(() => {
      fetch(`/api/cms?page=${pageName}`).then(r => r.ok ? r.json() : {}).then((data: any) => {
          setContent(data.content || {});
      });
  }, [pageName]);

  return (
    <section id="about" className="relative bg-cream py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
        <Reveal>
          <Eyebrow index="01">{content.aboutEyebrow || "The Studio"}</Eyebrow>
        </Reveal>

        {/* oversized headline */}
        <div className="mt-10 max-w-5xl">
          <h2 className="display text-[9vw] leading-[0.95] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            <SplitText text={content.aboutHeadline1 || "Design isn't decoration."} />
            <span className="mt-1 block overflow-hidden">
              <span className="italic-serif block text-gold">
                {content.aboutHeadline2 || "It's how a space"}
              </span>
            </span>
            <span className="mt-1 block overflow-hidden">
              <span className="italic-serif block text-gold">{content.aboutHeadline3 || "makes people feel."}</span>
            </span>
          </h2>
        </div>

        {/* split content */}
        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* text column */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="max-w-md space-y-6 text-[0.98rem] leading-relaxed text-ink/70">
              <Reveal>
                <p>
                  {content.aboutPara1 || "Newangle was founded on a simple belief — that great design is invisible. Founded in Rajkot in 2013 by a small team of architects and interior designers, we have spent over a decade shaping homes, villas and spaces that feel quietly inevitable."}
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  {content.aboutPara2 || "We are obsessed with proportion, light and the way a room is entered. Our work strips away the unnecessary to reveal spaces that are calm, generous and deeply human."}
                </p>
              </Reveal>
            </div>

            <div className="mt-10 space-y-4 border-t border-line pt-8">
              {philosophy.map((p, i) => (
                <Reveal key={p.k} delay={i * 0.08}>
                  <div className="flex gap-5">
                    <span className="eyebrow mt-1 w-20 shrink-0 text-gold">
                      {p.k}
                    </span>
                    <span className="text-sm leading-relaxed text-ink/70">
                      {p.v}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-5">
              <Magnetic strength={0.3}>
                <button
                  onClick={() => scrollToSection("process")}
                  className="btn-underline flex items-center gap-2 text-sm font-medium tracking-wide text-ink"
                >
                  <span>Our process</span>
                  <ArrowIcon className="h-4 w-4" />
                </button>
              </Magnetic>
            </div>
          </div>

          {/* image column */}
          <div className="relative order-1 lg:order-2 lg:col-span-7">
            <div className="relative ml-auto aspect-[4/5] w-full max-w-xl overflow-hidden rounded-sm">
              <div ref={portraitRef} className="absolute inset-[-12%]">
                <img
                  src={content.aboutPortraitImage ? `/api/images/${content.aboutPortraitImage}` : "/designer1.jpg"}
                  alt="Portrait of the studio principal"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-cream">
                <div>
                  <p className="font-serif text-xl">Aarohi Mehta</p>
                  <p className="eyebrow text-cream/70">Founder &amp; Principal</p>
                </div>
                <span className="eyebrow text-cream/60">Est. 2013</span>
              </div>
            </div>

            {/* overlapping detail image */}
            <div className="absolute -left-2 bottom-[-3rem] hidden aspect-square w-44 overflow-hidden rounded-sm border-[6px] border-cream shadow-xl sm:block lg:w-52">
              <div ref={detailRef} className="absolute inset-[-15%]">
                <img
                  src="/interior 3.jpg"
                  alt="Interior detail"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* floating signature card */}
            <Reveal
              delay={0.2}
              className="absolute -right-2 top-6 hidden rounded-sm border border-line bg-cream/90 p-5 shadow-[0_30px_60px_-40px_rgba(32,32,32,0.5)] backdrop-blur-sm lg:block"
            >
              <p className="font-serif text-4xl text-gold">“ ”</p>
              <p className="mt-1 max-w-[8rem] text-xs leading-relaxed text-ink/60">
                Timeless spaces, crafted with intention.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
