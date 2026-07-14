import { marqueeWords } from "@/lib/data";
import { Marquee } from "@/components/ui";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import FeaturedProjects from "@/sections/FeaturedProjects";
import HorizontalPortfolio from "@/sections/HorizontalPortfolio";
import Services from "@/sections/Services";
import Process from "@/sections/Process";
import Stats from "@/sections/Stats";
import MaterialLibrary from "@/sections/MaterialLibrary";
import VideoSection from "@/sections/VideoSection";
import Testimonials from "@/sections/Testimonials";
import InstagramGallery from "@/sections/InstagramGallery";
import Contact from "@/sections/Contact";

function MarqueeBand() {
  return (
    <div className="border-y border-line py-4 overflow-hidden bg-cream">
      <Marquee duration={25}>
        {marqueeWords.map((w, i) => (
          <div key={i} className="flex items-center gap-12 pr-12">
            <span className="font-serif text-3xl font-light italic tracking-wider text-ink/70">
              {w}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold/50" />
          </div>
        ))}
      </Marquee>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <MarqueeBand />
      <FeaturedProjects />
      <HorizontalPortfolio />
      <Services />
      <Process />
      <Stats />
      <MaterialLibrary />
      <VideoSection />
      <Testimonials />
      <InstagramGallery />
      <Contact />
    </main>
  );
}
