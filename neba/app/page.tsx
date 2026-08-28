import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Capabilities />
      <Projects />
      <Publications />
      <Experience />
      <Footer />
    </main>
  );
}
