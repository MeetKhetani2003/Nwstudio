"use client";
import { useState, useEffect } from "react";
import { px, stats } from "@/lib/data";
import { CountUp, Eyebrow, Reveal } from "@/components/ui";

export default function Stats({ pageName = "home" }: { pageName?: string }) {
  const [content, setContent] = useState<any>({});
  
  useEffect(() => {
      fetch(`/api/cms?page=${pageName}`).then(r => r.ok ? r.json() : {}).then((data: any) => {
          setContent(data.content || {});
      });
  }, [pageName]);

  return (
    <section className="relative overflow-hidden bg-ink text-cream py-24 md:py-32">
      <div className="absolute inset-0">
        <img
          src={content.statsBgImage ? `/api/images/${content.statsBgImage}` : "/interior5.jpg"}
          alt=""
          aria-hidden
          loading="lazy"
          className="h-full w-full object-cover opacity-[0.14]"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.06]" />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-6 sm:px-10">
        <div className="flex items-end justify-between border-b border-cream/10 pb-8">
          <Reveal>
            <Eyebrow className="text-cream/60">{content.statsEyebrow || "By the numbers"}</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="hidden eyebrow text-cream/40 sm:block">
              {content.statsSub || "A decade of craft"}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-y-12 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.1}
              className="border-cream/10 px-2 md:px-8 md:border-l md:first:border-l-0"
            >
              <p className="display text-6xl text-gold md:text-7xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 eyebrow text-cream/60">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
