"use client";

import { motion } from "framer-motion";
import { useEffect, useState, use } from "react";
import { projects, px, type Project } from "@/lib/data";
import { useNav } from "@/lib/nav";
import {
  ArrowIcon,
  Eyebrow,
  Reveal,
  SplitText,
  useParallax,
} from "@/components/ui";
import { cn } from "@/utils/cn";

/* ---------------------------------------------------------------- floor plan */
function FloorPlan() {
  return (
    <svg viewBox="0 0 800 480" className="h-auto w-full text-stone-800 dark:text-stone-200/70" role="img" aria-label="Floor plan">
      <rect x="0.5" y="0.5" width="799" height="479" fill="none" stroke="currentColor" strokeWidth="1.2" />
      {/* internal walls */}
      <g stroke="currentColor" strokeWidth="1.2" fill="none">
        <line x1="320" y1="0" x2="320" y2="220" />
        <line x1="320" y1="220" x2="800" y2="220" />
        <line x1="520" y1="220" x2="520" y2="480" />
        <line x1="0" y1="300" x2="320" y2="300" />
        <line x1="180" y1="300" x2="180" y2="480" />
      </g>
      {/* dashed partitions */}
      <g stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 5" fill="none" opacity="0.6">
        <line x1="520" y1="220" x2="800" y2="220" />
      </g>
      {/* furniture hints */}
      <g stroke="#c7a46b" strokeWidth="1" fill="none">
        <rect x="40" y="40" width="120" height="60" rx="6" />
        <rect x="200" y="40" width="80" height="80" rx="6" />
        <circle cx="640" cy="110" r="34" />
        <rect x="560" y="300" width="150" height="70" rx="6" />
        <rect x="60" y="360" width="90" height="60" rx="6" />
      </g>
      {/* labels */}
      <g fill="currentColor" fontFamily="var(--font-inter), sans-serif" fontSize="11" letterSpacing="1.5" opacity="0.7">
        <text x="60" y="170">LIVING</text>
        <text x="210" y="150">DINING</text>
        <text x="600" y="180">LOUNGE</text>
        <text x="560" y="410">KITCHEN</text>
        <text x="70" y="450">ENTRY</text>
        <text x="360" y="380">FOYER</text>
      </g>
      {/* north arrow */}
      <g stroke="currentColor" strokeWidth="1" fill="none">
        <circle cx="740" cy="430" r="20" />
        <path d="M740 414 746 440 740 434 734 440 Z" fill="currentColor" />
      </g>
      <text x="733" y="468" fill="currentColor" fontSize="10" opacity="0.6">N</text>
    </svg>
  );
}

/* ----------------------------------------------------------- before/after */
function BeforeAfter({ before, after }: { before: number | string; after: number | string }) {
  const [pct, setPct] = useState(50);
  return (
    <div>
      <div className="relative aspect-[16/10] w-full select-none overflow-hidden bg-stone-900 rounded-xl shadow-2xl">
        <img src={px(before, 1200, 750)} alt="Before" className="absolute inset-0 h-full w-full object-cover" />
        <div
          className="absolute inset-0 h-full w-full overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        >
          <img src={px(after, 1200, 750)} alt="After" className="absolute inset-0 h-full w-full object-cover" />
        </div>

        {/* handle */}
        <div className="pointer-events-none absolute inset-y-0 z-10" style={{ left: `${pct}%` }}>
          <div className="absolute inset-y-0 -ml-px w-0.5 bg-stone-100" />
          <div className="absolute top-1/2 -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-stone-100/30 bg-stone-100/10 backdrop-blur-md shadow-lg">
            <ArrowIcon className="h-4 w-4 -rotate-90 text-stone-100" />
            <ArrowIcon className="h-4 w-4 rotate-90 text-stone-100" />
          </div>
        </div>

        {/* labels */}
        <span className="absolute left-5 top-5 rounded-full bg-stone-900/60 backdrop-blur-md px-4 py-1.5 text-[0.6rem] uppercase tracking-[0.2em] text-stone-100 border border-stone-100/10">
          Before
        </span>
        <span className="absolute right-5 top-5 rounded-full bg-stone-900/60 backdrop-blur-md px-4 py-1.5 text-[0.6rem] uppercase tracking-[0.2em] text-stone-100 border border-stone-100/10">
          After
        </span>

        <input
          type="range"
          min={0}
          max={100}
          value={pct}
          onChange={(e) => setPct(Number(e.target.value))}
          aria-label="Compare before and after"
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="mt-4 text-center text-xs tracking-wider text-stone-500 uppercase">Drag to compare</p>
    </div>
  );
}

/* --------------------------------------------------------------- page */
export default function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { goHome, goToProject } = useNav();
  const idx = projects.findIndex((p) => p.slug === slug);
  const project: Project | undefined = projects[idx];
  const heroRef = useParallax(90);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6">
        <p className="font-serif text-3xl">Project not found.</p>
        <button onClick={() => goHome("projects")} className="btn-underline text-sm">
          <span>Back to projects</span>
        </button>
      </div>
    );
  }

  const next = projects[(idx + 1) % projects.length];

  return (
    <article>
      {/* hero */}
      <section className="relative flex h-[100svh] min-h-[600px] items-end overflow-hidden bg-stone-900 text-stone-50">
        <div className="absolute inset-0 overflow-hidden">
          <div ref={heroRef} className="absolute inset-[-12%]">
            <img src={px(project.hero, 2000, 1300)} alt={project.name} className="h-full w-full object-cover" fetchPriority="high" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-stone-950/40" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 pb-12 sm:px-10 sm:pb-16">
          <button onClick={() => goHome("projects")} className="btn-underline mb-10 flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.2em] text-stone-200/70 hover:text-stone-50 transition-colors">
            <ArrowIcon className="h-3.5 w-3.5 rotate-180" />
            <span>All Projects</span>
          </button>
          <p className="eyebrow eyebrow-gold mb-4">
            {project.index} · {project.category}
          </p>
          <h1 className="display text-[clamp(2.6rem,11vw,7rem)] leading-[0.9]">
            {project.name}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-stone-200/75">
            <span>{project.location}</span>
            <span className="text-gold">·</span>
            <span>{project.area}</span>
            <span className="text-gold">·</span>
            <span>{project.year}</span>
            <span className="text-gold">·</span>
            <span>{project.scope}</span>
          </div>
        </div>
      </section>

      {/* overview */}
      <section className="bg-stone-50 dark:bg-stone-950 py-24 md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow>Overview</Eyebrow>
              </Reveal>
              <h2 className="display mt-6 max-w-2xl text-4xl sm:text-5xl md:text-6xl">
                <SplitText text={project.tagline} />
              </h2>
              <div className="mt-8 max-w-xl space-y-5 text-[0.98rem] leading-relaxed text-stone-600 dark:text-stone-300">
                {project.overview.map((p, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <p>{p}</p>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal delay={0.1}>
                <dl className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
                  {project.meta.map((m) => (
                    <div key={m.label} className="flex items-center justify-between py-4">
                      <dt className="eyebrow text-stone-500">{m.label}</dt>
                      <dd className="text-sm font-medium">{m.value}</dd>
                    </div>
                  ))}
                  <div className="flex items-center justify-between py-4">
                    <dt className="eyebrow text-stone-500">Client</dt>
                    <dd className="text-sm font-medium">{project.client}</dd>
                  </div>
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* gallery */}
      <section className="bg-stone-100 dark:bg-stone-900 pb-24 md:pb-32">
        <Gallery images={project.gallery} />
      </section>

      {/* floor plan + materials */}
      <section className="bg-stone-50 dark:bg-stone-950 py-24 md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow>Drawings</Eyebrow>
                <h2 className="display mt-6 text-4xl sm:text-5xl">Floor plan</h2>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-8 border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/50 p-6 sm:p-10 rounded-2xl shadow-sm">
                  <FloorPlan />
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal>
                <Eyebrow>Palette</Eyebrow>
                <h2 className="display mt-6 text-4xl sm:text-5xl">Materials</h2>
              </Reveal>
              <ul className="mt-8 divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
                {project.materials.map((m) => (
                  <Reveal key={m.name}>
                    <li className="flex items-center gap-5 py-5 group">
                      <span className="h-3 w-3 shrink-0 rotate-45 bg-gold transition-transform duration-300 group-hover:rotate-90 group-hover:scale-125" />
                      <div>
                        <p className="text-sm font-medium">{m.name}</p>
                        <p className="text-xs text-stone-500 mt-1">{m.detail}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* mood board */}
      <section className="bg-stone-100 dark:bg-stone-900 py-24 md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
          <Reveal>
            <Eyebrow>Atmosphere</Eyebrow>
            <h2 className="display mt-6 text-4xl sm:text-5xl md:text-6xl">
              Mood board
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            <MoodImage id={project.gallery[0]} className="col-span-2 aspect-[4/3] rounded-2xl" />
            <MoodImage id={project.gallery[1]} className="aspect-square rounded-2xl" />
            <MoodImage id={project.gallery[2]} className="aspect-square rounded-2xl" />
            <MoodImage
              id={project.gallery[3] ?? project.hero}
              className="col-span-2 aspect-[16/7] md:col-span-4 rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* before / after */}
      <section className="bg-stone-50 dark:bg-stone-950 py-24 md:py-32">
        <div className="mx-auto max-w-[1100px] px-6 sm:px-10">
          <Reveal>
            <Eyebrow>Transformation</Eyebrow>
            <h2 className="display mt-6 text-4xl sm:text-5xl">Before &amp; after</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10">
              <BeforeAfter before={project.beforeAfter.before} after={project.beforeAfter.after} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* testimonial */}
      <section className="bg-stone-900 dark:bg-stone-950 py-24 text-stone-50 md:py-32 border-y border-stone-800">
        <div className="mx-auto max-w-[1100px] px-6 text-center sm:px-10">
          <span className="display block text-7xl text-gold/40">“</span>
          <Reveal>
            <blockquote className="-mt-6 font-serif text-2xl leading-snug text-stone-100 sm:text-4xl md:leading-[1.25]">
              {project.testimonial.quote}
            </blockquote>
          </Reveal>
          <div className="mt-8">
            <p className="font-serif text-xl text-stone-50">{project.testimonial.author}</p>
            <p className="eyebrow mt-1 text-stone-400">{project.testimonial.role}</p>
          </div>
        </div>
      </section>

      {/* next project */}
      <section className="bg-stone-100 dark:bg-stone-900">
        <button
          onClick={() => goToProject(next.slug)}
          className="group relative block w-full overflow-hidden py-24 text-center md:py-32"
        >
          <p className="eyebrow text-stone-500">Next Project</p>
          <motion.h2
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="display mt-4 text-6xl text-stone-900 dark:text-stone-50 sm:text-8xl"
          >
            {next.name}
          </motion.h2>
          <span className="mt-8 inline-flex items-center gap-3 text-sm font-medium tracking-wide">
            View project <ArrowIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-2" />
          </span>
        </button>
      </section>
    </article>
  );
}

/* ----------------------------------------------------------- gallery grid */
function Gallery({ images }: { images: (number | string)[] }) {
  const [a, b, c, d, e] = images;
  return (
    <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
      <GalleryImage id={a} className="aspect-[16/9] w-full rounded-2xl" />
      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 md:mt-4">
        <GalleryImage id={b} className="aspect-[4/3] rounded-2xl" />
        <GalleryImage id={c} className="aspect-[4/3] rounded-2xl" />
      </div>
      {d && <GalleryImage id={d} className="mt-3 aspect-[16/9] w-full md:mt-4 rounded-2xl" />}
      {e && (
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 md:mt-4">
          <GalleryImage id={e} className="aspect-[4/3] rounded-2xl" />
          <div className="hidden md:block" />
        </div>
      )}
    </div>
  );
}

function GalleryImage({ id, className }: { id: number | string; className?: string }) {
  const ref = useParallax(40);
  return (
    <Reveal>
      <div className={cn("group relative overflow-hidden bg-stone-200 dark:bg-stone-800", className)}>
        <div ref={ref} className="absolute inset-[-10%]">
          <img
            src={px(id, 1600)}
            alt="Project detail"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        </div>
      </div>
    </Reveal>
  );
}

function MoodImage({ id, className }: { id: number | string; className?: string }) {
  return (
    <Reveal>
      <div className={cn("group overflow-hidden bg-stone-200 dark:bg-stone-800", className)}>
        <img
          src={px(id, 800)}
          alt="Mood board detail"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      </div>
    </Reveal>
  );
}
