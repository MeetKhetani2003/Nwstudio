"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { navLinks } from "@/lib/data";
import { useNav } from "@/lib/nav";
import { cn } from "@/utils/cn";
import { GoldButton, Logo } from "@/components/ui";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { scrollToSection } = useNav();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const solid = scrolled || pathname !== "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNav = (path: string) => {
    setOpen(false);
    if (path.startsWith("/#")) {
      const sectionId = path.substring(2);
      if (pathname === "/") {
        scrollToSection(sectionId);
      } else {
        router.push(path);
      }
    } else {
      router.push(path);
    }
  };

  return (
    <>
      <header className={cn(
        "fixed inset-x-0 top-0 z-[200] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
        solid ? "bg-cream/95 backdrop-blur-md shadow-sm border-b border-line" : "bg-transparent"
      )}>
        <div
          className={cn(
            "mx-auto flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            solid ? "px-6 py-4 sm:px-10" : "px-6 py-8 sm:px-10"
          )}
        >
          <button
            onClick={() => {
              setOpen(false);
              handleNav("/");
            }}
            className="magnetic transition-transform hover:scale-105"
            aria-label="Newangle — home"
          >
            <Logo light={!solid && pathname === "/"} />
          </button>

          {/* desktop nav */}
          <nav className="hidden items-center gap-10 lg:flex">
            {navLinks.map((l) => (
              <button
                key={l.id}
                onClick={() => handleNav(l.id)}
                className={cn(
                  "editorial-link text-[0.75rem] font-semibold uppercase tracking-[0.2em] transition-all duration-300",
                  solid ? "text-ink/60 hover:text-ink" : "text-cream/80 hover:text-white"
                )}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:block">
            <GoldButton
              variant={solid ? "solid" : "outline"}
              className={cn(
                solid
                  ? ""
                  : "border-cream/40 text-cream hover:bg-cream/10 hover:border-cream"
              )}
              onClick={() => handleNav("/contact")}
            >
              Book Consultation
            </GoldButton>
          </div>

          {/* mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className={cn(
              "relative z-[210] flex h-10 w-10 flex-col items-center justify-center gap-[6px] lg:hidden",
              open ? "text-cream" : solid ? "text-ink" : "text-cream"
            )}
          >
            <span
              className={cn(
                "h-px w-7 bg-current transition-all duration-500",
                open && "translate-y-[3.5px] rotate-45"
              )}
            />
            <span
              className={cn(
                "h-px w-7 bg-current transition-all duration-500",
                open && "-translate-y-[3.5px] -rotate-45"
              )}
            />
          </button>
        </div>
      </header>

      {/* mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[190] flex flex-col bg-ink px-8 pb-12 pt-32 text-cream lg:hidden"
          >
            <div className="grain-overlay pointer-events-none absolute inset-0 opacity-10" />
            <nav className="relative flex flex-col gap-2">
              {navLinks.map((l, i) => (
                <motion.button
                  key={l.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleNav(l.id)}
                  className="group flex items-baseline justify-between border-b border-cream/10 py-6 text-left"
                >
                  <span className="font-serif text-5xl font-light tracking-wide">{l.label}</span>
                  <span className="eyebrow text-gold">0{i + 1}</span>
                </motion.button>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="relative mt-auto flex items-center justify-between pt-10"
            >
              <a href="mailto:hello@newangle.studio" className="editorial-link text-sm text-cream/60 hover:text-cream">
                hello@newangle.studio
              </a>
              <span className="eyebrow text-cream/40">Rajkot · IN</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
