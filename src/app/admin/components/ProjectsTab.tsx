"use client";

import { useState, useEffect } from "react";
import { GoldButton } from "@/components/ui";

export default function ProjectsTab() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<any>(null);
  
  const fetchProjects = async () => {
    setLoading(true);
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

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    fetchProjects();
  };

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    if (editing?._id) {
        await fetch(`/api/projects/${editing._id}`, { method: "PUT", body: formData });
    } else {
        await fetch("/api/projects", { method: "POST", body: formData });
    }
    
    setEditing(null);
    fetchProjects();
  };

  if (loading && !projects.length) return <div>Loading projects...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-serif text-ink">Manage Projects</h2>
        <GoldButton onClick={() => setEditing({})} className="!px-4 !py-2 !text-xs">Add New Project</GoldButton>
      </div>

      {editing ? (
        <div className="bg-white p-6 rounded-md shadow-sm border border-line">
            <h3 className="text-xl font-serif mb-4">{editing._id ? "Edit Project" : "New Project"}</h3>
            <form onSubmit={handleSave} className="space-y-4">
                <div>
                    <label className="block text-sm text-ink/70">Title</label>
                    <input type="text" name="title" defaultValue={editing.title} required className="w-full border border-line p-2 rounded-sm text-ink bg-transparent" />
                </div>
                <div>
                    <label className="block text-sm text-ink/70">Category</label>
                    <input type="text" name="category" defaultValue={editing.category} required className="w-full border border-line p-2 rounded-sm text-ink bg-transparent" />
                </div>
                <div>
                    <label className="block text-sm text-ink/70">Description</label>
                    <textarea name="description" defaultValue={editing.description} required className="w-full border border-line p-2 rounded-sm text-ink bg-transparent" rows={3}></textarea>
                </div>
                <div>
                    <label className="block text-sm text-ink/70">Image (Leave blank to keep existing)</label>
                    <input type="file" name="image" accept="image/*" className="w-full border border-line p-2 rounded-sm text-ink bg-transparent" required={!editing._id} />
                </div>
                <div className="flex items-center gap-2">
                    <input type="checkbox" name="showInInteractive" id="showInInteractive" value="true" defaultChecked={editing.showInInteractive} />
                    <label htmlFor="showInInteractive" className="text-sm text-ink/70">Show in Interactive Portfolio (Homepage)</label>
                </div>
                <div className="flex gap-4 pt-4">
                    <GoldButton type="submit">Save Project</GoldButton>
                    <button type="button" onClick={() => setEditing(null)} className="text-sm text-ink/60 underline">Cancel</button>
                </div>
            </form>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map(p => (
                <div key={p._id} className="border border-line p-4 rounded-sm flex gap-4 bg-white/50">
                    <img src={`/api/images/${p.imageId}`} alt="" className="w-24 h-24 object-cover rounded-sm" />
                    <div className="flex-1">
                        <h4 className="font-serif text-lg">{p.title}</h4>
                        <p className="text-xs text-ink/60">{p.category}</p>
                        <p className="text-xs text-ink/50 mt-1 line-clamp-2">{p.description}</p>
                        <div className="mt-3 flex gap-3 text-xs font-medium uppercase tracking-wider">
                            <button onClick={() => setEditing(p)} className="text-gold hover:underline">Edit</button>
                            <button onClick={() => handleDelete(p._id)} className="text-red-500 hover:underline">Delete</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      )}
    </div>
  );
}
