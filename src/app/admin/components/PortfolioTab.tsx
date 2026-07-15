"use client";

import { useState, useEffect } from "react";
import { GoldButton } from "@/components/ui";

export default function PortfolioTab() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);

  const fetchProjects = async () => {
    const res = await fetch("/api/projects");
    if (res.ok) {
      const data = await res.json();
      setProjects(data.projects);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const toggleInteractive = async (project: any) => {
    setSaving(project._id);
    const formData = new FormData();
    formData.append("title", project.title);
    formData.append("category", project.category);
    formData.append("description", project.description);
    if (!project.showInInteractive) {
        formData.append("showInInteractive", "true");
    }
    
    await fetch(`/api/projects/${project._id}`, { method: "PUT", body: formData });
    await fetchProjects();
    setSaving(null);
  };

  if (loading) return <div>Loading portfolio...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-serif text-ink">Interactive Portfolio Manager</h2>
      <p className="text-sm text-ink/70">Select which projects should appear in the horizontally scrolling "Interactive Portfolio" section on the Homepage.</p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {projects.map((p) => (
          <div key={p._id} className={`relative border p-2 rounded-sm transition-colors ${p.showInInteractive ? 'border-gold bg-gold/5' : 'border-line bg-white'}`}>
            <img src={`/api/images/${p.imageId}`} alt={p.title} className="w-full aspect-[4/3] object-cover rounded-sm mb-2" />
            <h4 className="font-serif text-sm truncate">{p.title}</h4>
            <div className="mt-2">
              <button 
                disabled={saving === p._id}
                onClick={() => toggleInteractive(p)}
                className={`w-full py-1.5 text-xs font-medium tracking-widest uppercase transition-colors rounded-sm ${p.showInInteractive ? 'bg-gold text-white' : 'bg-ink/5 text-ink/50 hover:bg-ink/10'}`}
              >
                {saving === p._id ? "Saving..." : p.showInInteractive ? "Featured" : "Show on Home"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
