import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Timeline from "@/components/Timeline";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background Glow */}
      <div className="fixed top-0 left-0 w-[700px] h-[700px] bg-blue-500/15 blur-[200px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
      </div>
    </main>
  );
}