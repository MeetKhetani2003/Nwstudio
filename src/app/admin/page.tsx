"use client";

import { useState } from "react";
import { Eyebrow, Reveal } from "@/components/ui";
import ProjectsTab from "./components/ProjectsTab";
import PortfolioTab from "./components/PortfolioTab";
import LeadsTab from "./components/LeadsTab";
import PagesTab from "./components/PagesTab";
import SettingsTab from "./components/SettingsTab";

const TABS = [
  { id: "projects", label: "1. Projects" },
  { id: "portfolio", label: "2. Portfolio" },
  { id: "leads", label: "3. Leads" },
  { id: "pages", label: "4. Edit Pages" },
  { id: "settings", label: "5. Settings" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("projects");

  return (
    <main className="h-[100dvh] overflow-hidden bg-cream pt-24 pb-6 flex flex-col">
      <div className="mx-auto w-full max-w-[1500px] px-6 sm:px-10 flex-1 flex flex-col min-h-0">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-line pb-6 gap-4">
            <div>
              <Eyebrow index="Admin">Dashboard</Eyebrow>
              <h1 className="display mt-4 text-4xl sm:text-5xl">
                Studio Management
              </h1>
            </div>
            
            {/* Tabs Navigation */}
            <div className="flex flex-wrap gap-2">
              {TABS.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-xs font-medium uppercase tracking-widest rounded-sm transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-gold text-white shadow-sm' 
                      : 'bg-ink/5 text-ink/70 hover:bg-ink/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex-1 mt-8 min-h-0">
          <div className="h-full overflow-y-auto pb-10">
            {activeTab === "projects" && <ProjectsTab />}
            {activeTab === "portfolio" && <PortfolioTab />}
            {activeTab === "leads" && <LeadsTab />}
            {activeTab === "pages" && <PagesTab />}
            {activeTab === "settings" && <SettingsTab />}
          </div>
        </Reveal>
      </div>
    </main>
  );
}
