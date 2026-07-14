"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { AnimatePresence, motion } from "framer-motion";
import { NavContext } from "@/lib/nav";
import { CustomCursor } from "@/components/ui";
import Loader from "@/components/Loader";

gsap.registerPlugin(ScrollTrigger);

export default function ClientProvider({ children }: { children: ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // ---- Lenis smooth scroll + GSAP integration ----
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const ticker = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // ---- lock scroll during loader ----
  useEffect(() => {
    if (!loaded) {
      lenisRef.current?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = "";
      const id = setTimeout(() => ScrollTrigger.refresh(), 300);
      return () => clearTimeout(id);
    }
  }, [loaded]);

  // ---- refresh ScrollTrigger after route changes settle ----
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 700);
    return () => clearTimeout(id);
  }, [pathname]);

  const pendingTarget = useRef<string | null>(null);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (id === "home") {
      lenisRef.current?.scrollTo(0, { duration: 1.3 });
      return;
    }
    lenisRef.current?.scrollTo(el, { offset: -64, duration: 1.3 });
  }, []);

  const goToProject = useCallback((slug: string) => {
    pendingTarget.current = null;
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    router.push(`/project/${slug}`);
  }, [router]);

  const goHome = useCallback((targetId?: string) => {
    pendingTarget.current = targetId && targetId !== "home" ? targetId : null;
    if (pathname === "/") {
      if (pendingTarget.current) {
        scrollToSection(pendingTarget.current);
        pendingTarget.current = null;
      } else {
        lenisRef.current?.scrollTo(0, { duration: 1.3 });
      }
    } else {
      router.push("/");
    }
  }, [pathname, router, scrollToSection]);

  // after a route lands on home, jump to a pending section (post-transition)
  useEffect(() => {
    if (pathname !== "/") return;
    if (pendingTarget.current) {
      const id = pendingTarget.current;
      pendingTarget.current = null;
      const t = setTimeout(() => scrollToSection(id), 680);
      return () => clearTimeout(t);
    }
  }, [pathname, scrollToSection]);

  const currentRoute = pathname === "/" ? { name: "home" as const } : { name: "project" as const, slug: pathname.split("/").pop() };

  return (
    <NavContext.Provider value={{ route: currentRoute, goToProject, goHome, scrollToSection }}>
      <CustomCursor />
      
      <AnimatePresence>
        {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {children}
    </NavContext.Provider>
  );
}
