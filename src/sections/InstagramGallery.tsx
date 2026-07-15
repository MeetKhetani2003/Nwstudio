"use client";
import { useState, useEffect } from "react";
import { instagram, px } from "@/lib/data";
import { Eyebrow, Reveal } from "@/components/ui";
import { cn } from "@/utils/cn";

const aspects = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]", "aspect-[4/5]"];

function IgIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export default function InstagramGallery({ pageName = "home" }: { pageName?: string }) {
  const [content, setContent] = useState<any>({});
  
  useEffect(() => {
      fetch(`/api/cms?page=${pageName}`).then(r => r.ok ? r.json() : {}).then((data: any) => {
          setContent(data.content || {});
      });
  }, [pageName]);

  return (
    <section id="journal" className="relative bg-cream py-28 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
        <div className="flex flex-col items-start justify-between gap-8 pb-12 md:flex-row md:items-end">
          <div>
            <Reveal>
              <Eyebrow index="09">{content.igEyebrow || "The Journal"}</Eyebrow>
            </Reveal>
            <h2 className="display mt-6 text-5xl sm:text-6xl md:text-7xl">
              {content.igHeadline || "On"} <span className="italic-serif text-gold">{content.igHeadlineGold || "Instagram"}</span>
            </h2>
          </div>
          <Reveal delay={0.1}>
            <a
              href="#"
              className="btn-underline flex items-center gap-2 text-sm font-medium tracking-wide text-ink"
            >
              <IgIcon className="h-5 w-5" />
              <span>{content.igHandle || "@newangle.studio"}</span>
            </a>
          </Reveal>
        </div>

        <div className="columns-2 gap-3 md:columns-3 lg:columns-4 md:gap-4 [&>*]:mb-3 md:[&>*]:mb-4">
          {(content.instagram?.length ? content.instagram : instagram).map((shot: any, i: number) => (
            <a
              key={shot.id || i}
              href="#"
              className="group relative block w-full overflow-hidden bg-ink"
            >
              <img
                src={shot.imageId ? `/api/images/${shot.imageId}` : px(shot.id || `ig${i+1}`, 700, i % 2 ? 875 : 700)}
                alt={shot.caption}
                loading="lazy"
                className={cn(
                  "w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110",
                  aspects[i % aspects.length]
                )}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/0 text-cream opacity-0 transition-all duration-500 group-hover:bg-ink/55 group-hover:opacity-100">
                <IgIcon className="h-7 w-7" />
                <span className="px-4 text-center text-xs uppercase tracking-[0.18em]">
                  {shot.caption}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
