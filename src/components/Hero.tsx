"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SystemCard from "./SystemCard";
import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="grid lg:grid-cols-2 gap-12 items-center py-16">
      {/* Left Side */}
      <div>
        <p className="text-blue-400 tracking-[0.3em] mb-6">
          {profile.tagline}
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-bold leading-none mb-8"
        >
          {profile.name}
        </motion.h1>

        <p className="text-xl text-gray-400 leading-relaxed mb-10 max-w-xl">
          {profile.summary}
        </p>

        <div className="flex gap-5">
          <a
            href="#projects"
            className="px-8 py-4 bg-white text-black rounded-xl font-semibold transition-all hover:scale-105"
          >
            View My Work
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            className="px-8 py-4 border border-gray-700 rounded-xl hover:border-white transition-all"
          >
            Download Resume
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 max-w-2xl">
          <div className="bg-white/5 border border-gray-800 rounded-2xl p-4 text-center">
            <h3 className="text-2xl font-bold text-blue-400">3+</h3>
            <p className="text-sm text-gray-400">Internships</p>
          </div>

          <div className="bg-white/5 border border-gray-800 rounded-2xl p-4 text-center">
            <h3 className="text-2xl font-bold text-blue-400">4+</h3>
           <p className="text-sm text-gray-400">Projects</p>
          </div>

          <div className="bg-white/5 border border-gray-800 rounded-2xl p-4 text-center">
            <h3 className="text-2xl font-bold text-blue-400">86%</h3>
            <p className="text-sm text-gray-400">Diploma</p>
          </div>

          <div className="bg-white/5 border border-gray-800 rounded-2xl p-4 text-center">
           <h3 className="text-2xl font-bold text-blue-400">2028</h3>
           <p className="text-sm text-gray-400">Graduate</p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex flex-col items-center gap-6">
        <motion.div
          initial={{ opacity: 0, x: 60 }}
            animate={{
              opacity: 1,
              x: 0,
              y: [0, -8, 0],
            }}
            transition={{
              duration: 1,
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          className="relative"
        >
          <Image
            src={profile.photo}
            alt="Ranjith"
            width={340}
            height={425}
            className="rounded-3xl border border-gray-800 shadow-2xl"
          />
        </motion.div>

        <SystemCard />
      </div>
    </section>
  );
}