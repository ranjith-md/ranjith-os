"use client";

import { motion } from "framer-motion";

import PageLoader from "@/components/PageLoader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Education from "@/components/Education";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <PageLoader />
      {/* Background Glow */}
      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="fixed top-0 left-0 w-[700px] h-[700px] bg-blue-500/15 blur-[200px] rounded-full pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <Navbar />
        <Hero />
        <About />
        <Experience />  
        <Skills />
        <Projects />
        <Education />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}