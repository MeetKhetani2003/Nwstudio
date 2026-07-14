"use client";
import { projects, px } from "@/lib/data";
import { useNav } from "@/lib/nav";
import { ArrowIcon, Eyebrow, Reveal } from "@/components/ui";
import { cn } from "@/utils/cn";

const aspects = [
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-[1/1]",
  "aspect-[4/5]",
  "aspect-[3/4]",
  "aspect-[4/3]",
];

function ProjectCard({
  project,
  aspect,
  index,
}: {
  project: (typeof projects)[number];
  aspect: string;
  index: number;
}) {
  const { goToProject } = useNav();
  return (
    <button
      onClick={() => goToProject(project.slug)}
      data-cursor="view"
      className={cn(
        "magnetic group relative block w-full overflow-hidden rounded-sm bg-ink text-left",
        aspect
      )}
    >
      <img
        src={px(project.cover, 1200)}
        alt={`${project.name} — ${project.location}`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-ink/25 transition-opacity duration-700 group-hover:from-ink/85" />

      {/* gold accent line */}
      <span className="absolute left-5 top-0 h-px w-0 bg-gold transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-14 sm:left-7" />

      {/* top row */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-7">
        <span className="rounded-full border border-cream/25 bg-ink/10 px-3 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-cream/90 backdrop-blur-sm">
          {project.category}
        </span>
        <span className="font-serif text-cream/60">{project.index}</span>
      </div>

      {/* bottom info */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
        <div className="overflow-hidden">
          <h3 className="font-serif text-3xl text-cream transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 sm:text-4xl">
            {project.name}
          </h3>
        </div>
        <div className="mt-3 flex items-center justify-between gap-4 text-[0.78rem] text-cream/70">
          <span className="tracking-wide">{project.location}</span>
          <span className="hidden sm:block">·</span>
          <span className="hidden sm:block">{project.area}</span>
          <span>{project.year}</span>
        </div>

        <div className="mt-4 flex max-h-0 items-center gap-2 overflow-hidden text-[0.7rem] uppercase tracking-[0.2em] text-gold opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-h-10 group-hover:opacity-100">
          View Project <ArrowIcon className="h-3.5 w-3.5" />
        </div>
      </div>

      <span className="sr-only">Project {index + 1}</span>
    </button>
  );
}

export default function FeaturedProjects() {
  return (
    <section id="projects" className="relative bg-cream py-28 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-line pb-10 md:flex-row md:items-end">
          <div>
            <Reveal>
              <Eyebrow index="02">Selected Work</Eyebrow>
            </Reveal>
            <h2 className="display mt-6 max-w-2xl text-5xl sm:text-6xl md:text-7xl">
              Featured <span className="italic-serif text-gold">Projects</span>
            </h2>
          </div>
          <Reveal delay={0.1} className="max-w-xs">
            <p className="text-sm leading-relaxed text-ink/60">
              A curated selection of residences, villas and commercial spaces —
              each an exploration of light, material and proportion.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 columns-1 gap-5 sm:columns-2 [&>*]:mb-5">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08} className="break-inside-avoid">
              <ProjectCard project={p} aspect={aspects[i]} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
