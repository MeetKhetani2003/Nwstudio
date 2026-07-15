"use client";
import { useState, useEffect } from "react";
import { materials, px } from "@/lib/data";
import { useNav } from "@/lib/nav";
import { ArrowIcon, Eyebrow, Reveal } from "@/components/ui";

export default function MaterialLibrary({ pageName = "home" }: { pageName?: string }) {
  const { scrollToSection } = useNav();
  const [content, setContent] = useState<any>({});
  
  useEffect(() => {
      fetch(`/api/cms?page=${pageName}`).then(r => r.ok ? r.json() : {}).then((data: any) => {
          setContent(data.content || {});
      });
  }, [pageName]);

  return (
    <section id="materials" className="relative bg-cream py-28 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
        <div className="flex flex-col items-start justify-between gap-8 pb-12 md:flex-row md:items-end">
          <div>
            <Reveal>
              <Eyebrow index="06">{content.matEyebrow || "The Library"}</Eyebrow>
            </Reveal>
            <h2 className="display mt-6 text-5xl sm:text-6xl md:text-7xl">
              {content.matHeadline || "Material"} <span className="italic-serif text-gold">{content.matHeadlineGold || "palette"}</span>
            </h2>
          </div>
          <Reveal delay={0.1} className="max-w-xs">
            <p className="text-sm leading-relaxed text-ink/60">
              {content.matDesc || "A curated library of stone, wood, metal and fabric — materials chosen to age gracefully and feel inevitable."}
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {(content.materials?.length ? content.materials : materials).map((m: any, i: number) => (
            <Reveal key={m.name || i} delay={(i % 4) * 0.06}>
              <button className="group relative block aspect-[4/5] w-full overflow-hidden bg-ink text-left">
                <img
                  src={m.imageId ? `/api/images/${m.imageId}` : px(m.id || `mat${i+1}`, 700, 875)}
                  alt={m.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-ink/30 transition-colors duration-500 group-hover:bg-ink/60" />
                <span className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />

                <div className="absolute inset-0 flex flex-col justify-between p-4 text-cream sm:p-5">
                  <span className="eyebrow eyebrow-gold">0{i + 1}</span>
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl">{m.name}</h3>
                    <p className="mt-0.5 text-[0.7rem] tracking-wide text-cream/70">
                      {m.spec}
                    </p>
                    <p className="mt-0 max-h-0 overflow-hidden text-[0.72rem] leading-relaxed text-cream/80 opacity-0 transition-all duration-500 ease-out group-hover:mt-2 group-hover:max-h-20 group-hover:opacity-100">
                      {m.tone}
                    </p>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}

          {/* CTA tile */}
          <Reveal delay={0.18}>
            <button
              onClick={() => scrollToSection("contact")}
              className="group relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden bg-cream-2 p-5 text-left ring-1 ring-inset ring-line transition-colors duration-500 hover:bg-gold"
            >
              <ArrowIcon className="h-6 w-6 rotate-[-45deg] text-ink/50 transition-all duration-500 group-hover:rotate-0 group-hover:text-ink" />
              <div>
                <h3 className="font-serif text-2xl text-ink sm:text-3xl">
                  Visit the <span className="italic-serif">studio</span>
                </h3>
                <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-ink/50">
                  Rajkot, India
                </p>
              </div>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
