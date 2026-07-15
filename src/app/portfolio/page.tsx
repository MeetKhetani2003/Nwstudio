"use client";

import { useEffect, useState } from "react";
import { Eyebrow, Reveal } from "@/components/ui";

type Project = {
  _id: string;
  title: string;
  category: string;
  description: string;
  imageId: string;
};

export default function PortfolioPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch("/api/projects");
        if (res.ok) {
          const data = await res.json();
          setProjects(data.projects);
        }
      } catch (error) {
        console.error("Failed to fetch projects", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  return (
    <main className="min-h-screen bg-cream pt-32 pb-20">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
        <Reveal>
          <Eyebrow index="01">Portfolio</Eyebrow>
          <h1 className="display mt-6 text-5xl sm:text-7xl lg:text-[6rem]">
            Selected Works
          </h1>
        </Reveal>

        {loading ? (
          <div className="mt-20 flex justify-center">
            <p className="text-ink/60">Loading projects...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="mt-20 flex justify-center">
            <p className="text-ink/60">No projects found. Add some from the admin panel.</p>
          </div>
        ) : (
          <div className="mt-20 columns-1 sm:columns-2 lg:columns-3 gap-10 space-y-10">
            {projects.map((project, idx) => (
              <Reveal key={project._id} delay={idx * 0.1}>
                <div 
                  className="group relative overflow-hidden rounded-sm bg-ink/5 cursor-pointer break-inside-avoid"
                  onClick={() => setLightboxImage(`/api/images/${project.imageId}`)}
                >
                  <img
                    src={`/api/images/${project.imageId}`}
                    alt={project.title}
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-105 block"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  
                  <div className="absolute bottom-0 left-0 p-6 translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 pointer-events-none">
                    <p className="eyebrow text-gold mb-2">{project.category}</p>
                    <h3 className="font-serif text-2xl text-cream">{project.title}</h3>
                    <p className="mt-2 text-sm text-cream/70 line-clamp-2">{project.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 backdrop-blur-sm p-4 sm:p-10 cursor-zoom-out"
          onClick={() => setLightboxImage(null)}
        >
          <img 
            src={lightboxImage} 
            alt="Full screen" 
            className="max-w-full max-h-full object-contain shadow-2xl rounded-sm"
          />
        </div>
      )}
    </main>
  );
}
