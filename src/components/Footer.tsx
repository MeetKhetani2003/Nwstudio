"use client";
import { useState, useEffect } from "react";
import { navLinks } from "@/lib/data";
import { useNav } from "@/lib/nav";
import { ArrowIcon, GoldButton, Reveal } from "@/components/ui";

export default function Footer() {
  const { route, goHome, scrollToSection } = useNav();
  const [settings, setSettings] = useState<any>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetch("/api/cms/global").then(r => r.ok ? r.json() : {}).then((data: any) => {
      setSettings(data.settings || {});
    });
  }, []);

  const go = (id: string) => (route.name !== "home" ? goHome(id) : scrollToSection(id));

  const dynSocials = [
    { label: "Instagram", href: settings.instagram },
    { label: "Facebook", href: settings.facebook },
    { label: "YouTube", href: settings.youtube },
    { label: "Behance", href: settings.behance },
    { label: "Pinterest", href: settings.pinterest },
    { label: "LinkedIn", href: settings.linkedin },
  ].filter(s => s.href);

  if (dynSocials.length === 0 && mounted) {
      dynSocials.push(
          { label: "Instagram", href: "#" },
          { label: "Behance", href: "#" },
          { label: "Pinterest", href: "#" },
          { label: "LinkedIn", href: "#" }
      );
  }

  return (
    <footer id="footer" className="relative overflow-hidden bg-ink text-cream">
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.05]" />

      {/* CTA */}
      <div className="relative mx-auto max-w-[1500px] px-6 pb-16 pt-24 sm:px-10">
        <Reveal>
          <p className="eyebrow eyebrow-gold mb-6">Start a conversation</p>
        </Reveal>
        <div className="flex flex-col items-start justify-between gap-10 border-b border-cream/10 pb-16 lg:flex-row lg:items-end">
          <h2 className="display max-w-3xl text-[12vw] leading-[0.9] sm:text-7xl lg:text-[5.5rem]">
            Have a space <br />
            <span className="italic-serif text-gold">in mind?</span>
          </h2>
          <div onClick={() => go("contact")}>
            <GoldButton variant="solid" className="bg-cream text-ink hover:text-ink">
              Book Consultation <ArrowIcon />
            </GoldButton>
          </div>
        </div>
      </div>

      {/* columns */}
      <div className="relative mx-auto grid max-w-[1500px] grid-cols-2 gap-10 px-6 py-16 sm:px-10 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <p className="font-serif text-2xl">Newangle</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/55">
            A luxury interior &amp; architectural design studio crafting timeless spaces from
            Rajkot, India.
          </p>
        </div>

        <div>
          <p className="eyebrow mb-5 text-cream/40">Navigate</p>
          <ul className="space-y-3">
            {navLinks.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className="editorial-link text-sm text-cream/70 hover:text-cream"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5 text-cream/40">Contact</p>
          <ul className="space-y-3 text-sm text-cream/70">
            <li>
              <a href={`mailto:${settings.email || "hello@newangle.studio"}`} className="editorial-link hover:text-cream">
                {settings.email || "hello@newangle.studio"}
              </a>
            </li>
            <li>
              <a href={`tel:${(settings.phone || "+919825012345").replace(/\s/g, "")}`} className="editorial-link hover:text-cream">
                {settings.phone || "+91 98250 12345"}
              </a>
            </li>
            <li className="text-cream/50">
              {settings.address || "Kalavad Road, Rajkot, Gujarat 360005, India"}
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5 text-cream/40">Follow</p>
          <ul className="space-y-3">
            {dynSocials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="editorial-link text-sm text-cream/70 hover:text-cream">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* giant wordmark */}
      <div className="relative select-none overflow-hidden px-2">
        <p className="display -mb-[2vw] bg-gradient-to-b from-cream/10 to-cream/0 bg-clip-text text-center text-[26vw] leading-none text-transparent">
          NEWANGLE
        </p>
      </div>

      <div className="relative mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-3 px-6 py-8 text-[0.7rem] uppercase tracking-[0.18em] text-cream/40 sm:flex-row sm:px-10">
        <span>© {new Date().getFullYear()} Newangle Design Studio</span>
        <span>Crafted with intention · Rajkot</span>
        <span>Privacy · Terms</span>
      </div>
    </footer>
  );
}
