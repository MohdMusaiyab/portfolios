"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Parallax effect for the background image
  const bgY = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.6]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 selection:bg-rose-100 selection:text-rose-900"
    >
      {/* Background Image with subtle overlay */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none z-0"
      >
        <Image
          src="/hero-bg.png"
          alt="Abstract Background"
          fill
          priority
          className="object-cover opacity-40 sm:opacity-50"
        />
        {/* Soft gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-white/30" />
      </motion.div>

      <div className="max-w-7xl w-full mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
        {/* Main Content Area - Centered on mobile, left on desktop */}
        <div className="lg:col-span-7 xl:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-[family-name:var(--font-outfit)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold tracking-tight text-slate-900 mb-6 sm:mb-8 leading-[1.1] sm:leading-[0.95]"
          >
            Pratibha <br />
            <span className="italic font-medium text-slate-900">
              Azad.
            </span>
          </motion.h1>

          {/* Empowering Badge - Moved below name for better visual hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/60 backdrop-blur-sm border border-slate-200/80 text-slate-700 text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-sm hover:shadow-md transition-shadow duration-300 mb-8 sm:mb-10"
          >
            <Sparkles className="w-3.5 h-3.5 text-rose-500" />
            <span className="whitespace-nowrap sm:whitespace-normal">
              Empowering Growth Through People & Data
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full max-w-2xl mx-auto lg:mx-0"
          >
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-600 leading-relaxed font-medium mb-8 sm:mb-10">
              Senior People Operations Strategist bridging the gap between{" "}
              <span className="text-rose-600 font-semibold">Human Capital</span>{" "}
              and{" "}
              <span className="text-blue-600 font-semibold">
                Digital Marketing ROI
              </span>
              .
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6">
              <Link
                href="#experience"
                className="group relative flex items-center gap-3 bg-slate-900 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-xl overflow-hidden w-full sm:w-auto justify-center"
              >
                <span className="relative z-10">Explore My Work</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 relative z-10 transition-transform duration-300 group-hover:translate-x-1.5" />
                <div className="absolute inset-0 bg-slate-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>

              <div className="flex items-center gap-3 sm:gap-4">
                <a
                  href="mailto:pratibha.azad18@gmail.com"
                  className="p-3 sm:p-4 rounded-lg sm:rounded-xl border border-slate-200 bg-white/50 backdrop-blur-sm text-slate-600 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
                  title="Direct Email"
                >
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href="https://www.linkedin.com/in/pratibha-azad-2024783bb/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 sm:p-4 rounded-lg sm:rounded-xl border border-slate-200 bg-white/50 backdrop-blur-sm text-slate-600 hover:border-rose-300 hover:text-rose-600 hover:bg-rose-50/50 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
                  title="LinkedIn Profile"
                >
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side / Portrait Area - Larger on big screens */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.8,
            delay: 0.5,
            type: "spring",
            stiffness: 100,
          }}
          className="lg:col-span-5 xl:col-span-6 flex justify-center items-center mt-8 lg:mt-0"
        >
          <div className="relative w-[280px] sm:w-[320px] md:w-[380px] lg:w-[420px] xl:w-[480px] 2xl:w-[540px] aspect-square rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl shadow-slate-300/50 group hover:shadow-slate-400/40 transition-shadow duration-500">
            {/* Glassmorphism frame effect */}
            <div className="absolute inset-0 rounded-xl sm:rounded-2xl ring-1 ring-white/20 z-10 pointer-events-none" />
            <Image
              src="/hero.jpeg"
              alt="Pratibha Azad - People Operations Strategist"
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 640px) 280px, (max-width: 768px) 320px, (max-width: 1024px) 380px, (max-width: 1280px) 420px, (max-width: 1536px) 480px, 540px"
            />
            {/* Subtle inner shadow overlay for depth */}
            <div className="absolute inset-0 rounded-xl sm:rounded-2xl shadow-inner pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
