import About from "@/sections/About";
import Stats from "@/sections/Stats";
import MaterialLibrary from "@/sections/MaterialLibrary";
import InstagramGallery from "@/sections/InstagramGallery";

export const metadata = {
  title: "About | Luxury Architectural Studio",
};

export default function AboutPage() {
  return (
    <main>
      <About pageName="about" />
      <Stats />
      <MaterialLibrary />
      <InstagramGallery />
    </main>
  );
}
