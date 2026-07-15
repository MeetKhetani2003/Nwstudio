"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { px, services } from "@/lib/data";
import { Eyebrow, Reveal } from "@/components/ui";

const SERVICE_IMAGES = [
  7546323, 6394514, 8134750, 7031594, 29560257, 8089172, 7005703, 33259929, 6980661,
];

export default function Services() {
  const [content, setContent] = useState<any>({});
  
  useEffect(() => {
      fetch("/api/cms?page=home").then(r => r.ok ? r.json() : {}).then((data: any) => {
          setContent(data.content || {});
      });
  }, []);

  return (
    <section id="services" className="relative bg-stone-50 dark:bg-stone-950 py-28 md:py-36 transition-colors duration-500">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center pb-20">
          <Reveal>
            <Eyebrow index="03" className="dark:text-stone-300">{content.servicesEyebrow || "Capabilities"}</Eyebrow>
          </Reveal>
          <h2 className="display mt-6 text-5xl sm:text-6xl md:text-7xl text-stone-900 dark:text-stone-100">
            {content.servicesHeadline || "What we"} <span className="italic-serif text-gold">{content.servicesHeadlineGold || "do"}</span>
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              {content.servicesDesc || "Nine disciplines, one seamless practice — from first sketch to the final styled detail."}
            </p>
          </Reveal>
        </div>

        {/* Image Based Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.1}>
              <motion.div
                whileHover="hover"
                className="group relative overflow-hidden rounded-2xl h-[420px] shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={px(SERVICE_IMAGES[i % SERVICE_IMAGES.length], 800, 1000)}
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    alt={s.title}
                  />
                </div>
                
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/90 transition-opacity duration-500 group-hover:opacity-90" />
                <div className="absolute inset-0 bg-stone-900/40 opacity-0 transition-opacity duration-500 group-hover:opacity-60" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="flex flex-col gap-4">
                    <span className="font-mono text-xs tracking-widest text-gold opacity-90">
                      {s.no}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl text-white">
                      {s.title}
                    </h3>
                    
                    {/* Expandable Text using CSS Max-Height */}
                    <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-700 ease-in-out">
                      <p className="text-sm leading-relaxed text-stone-200 mt-2">
                        {s.long}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Corner icon (arrow) */}
                <div className="absolute top-6 right-6 opacity-0 translate-x-4 -translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 text-white p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>

              </motion.div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
