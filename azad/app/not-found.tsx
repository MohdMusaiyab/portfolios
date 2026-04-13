"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative min-h-screen flex items-center justify-center p-6 bg-white overflow-hidden selection:bg-rose-100 selection:text-rose-900">
      {/* Background decoration consistent with Hero */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[40%] h-[40%] bg-blue-50 rounded-full blur-[120px] opacity-40 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[40%] h-[40%] bg-rose-50 rounded-full blur-[120px] opacity-40 animate-pulse" />
      </div>

      <div className="max-w-xl w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 text-slate-500 text-xs font-bold tracking-widest uppercase mb-8">
            <Sparkles className="w-3.5 h-3.5 text-rose-500" />
            Lost in Space
          </div>
          
          <h1 className="font-[family-name:var(--font-outfit)] text-9xl font-black text-slate-900 tracking-tighter mb-4 leading-none">
            404
          </h1>
          
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-6 italic">
            Oops! This page doesn&apos;t exist.
          </h2>
          
          <p className="text-slate-500 text-lg mb-12 max-w-md mx-auto leading-relaxed">
            The page you are looking for might have been moved, deleted, or is temporarily unavailable.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="group flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 hover:shadow-xl hover:shadow-slate-200"
            >
              <Home className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
              Return Home
            </Link>
            
            <Link
              href="/#contact"
              className="group flex items-center gap-2 bg-white border-2 border-slate-100 text-slate-600 px-8 py-4 rounded-2xl font-bold transition-all hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50/30"
            >
              <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
              Report Issue
            </Link>
          </div>
        </motion.div>

        {/* Decorative elements */}
        <div className="mt-20 pt-12 border-t border-slate-100 flex flex-col items-center gap-4 text-slate-400 text-sm font-medium">
          <p>© {new Date().getFullYear()} Pratibha Azad. All rights reserved.</p>
        </div>
      </div>
    </main>
  );
}
