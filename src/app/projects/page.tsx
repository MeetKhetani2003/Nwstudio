import HorizontalPortfolio from "@/sections/HorizontalPortfolio";
import Testimonials from "@/sections/Testimonials";

export const metadata = {
  title: "Projects | Luxury Architectural Studio",
};

export default function ProjectsPage() {
  return (
    <main className="pt-24 md:pt-32">
      <HorizontalPortfolio />
      <Testimonials />
    </main>
  );
}
