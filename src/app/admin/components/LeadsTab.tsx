"use client";

import { useState, useEffect } from "react";
import { GoldButton } from "@/components/ui";

export default function LeadsTab() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLeads() {
      const res = await fetch("/api/leads");
      if (res.ok) {
        const data = await res.json();
        setLeads(data.leads);
      }
      setLoading(false);
    }
    fetchLeads();
  }, []);

  if (loading) return <div>Loading leads...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-serif text-ink">Contact Form Leads</h2>
      {leads.length === 0 ? (
        <p className="text-ink/60">No leads found yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-line bg-white text-sm">
            <thead>
              <tr className="bg-ink/5 border-b border-line">
                <th className="p-3 font-medium">Date</th>
                <th className="p-3 font-medium">Name</th>
                <th className="p-3 font-medium">Contact</th>
                <th className="p-3 font-medium">Project</th>
                <th className="p-3 font-medium">Message</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l._id} className="border-b border-line hover:bg-ink/5">
                  <td className="p-3 whitespace-nowrap text-xs text-ink/70">
                    {new Date(l.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-3 font-medium">{l.name}</td>
                  <td className="p-3">
                    <div>{l.email}</div>
                    <div className="text-xs text-ink/60">{l.phone}</div>
                  </td>
                  <td className="p-3">
                    <div>{l.projectType || "-"}</div>
                    <div className="text-xs text-gold">{l.budget || "-"}</div>
                  </td>
                  <td className="p-3 max-w-xs truncate" title={l.message}>
                    {l.message}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
