"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, GraduationCap, Code, Mail, Home } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "#", icon: <Home className="w-5 h-5" /> },
  { name: "Experience", href: "#experience", icon: <Briefcase className="w-5 h-5" /> },
  { name: "Skills", href: "#skills", icon: <Code className="w-5 h-5" /> },
  { name: "Education", href: "#education", icon: <GraduationCap className="w-5 h-5" /> },
  { name: "Contact", href: "#contact", icon: <Mail className="w-5 h-5" /> },
];

export default function Navbar() {
  const [activeTab, setActiveTab] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ["experience", "skills", "education", "contact"];
      let current = "Home";

      // Detect which section is in view with a more stable logic
      const scrollPosition = window.scrollY + 400;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          if (scrollPosition >= element.offsetTop) {
            current = section.charAt(0).toUpperCase() + section.slice(1);
          }
        }
      }
      setActiveTab(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Desktop Navigation - Top Center */}
      <motion.nav
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: scrolled ? 20 : 30, x: "-50%", opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed left-1/2 z-[100] hidden md:flex items-center gap-1 p-1.5 rounded-2xl bg-white/70 backdrop-blur-md border border-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.07),inset_2px_2px_5px_rgba(255,255,255,0.8),inset_-2px_-2px_5px_rgba(0,0,0,0.03)]"
      >
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setActiveTab(item.name)}
            className={cn(
              "relative px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300",
              activeTab === item.name
                ? "text-slate-900"
                : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
            )}
          >
            {activeTab === item.name && (
              <motion.div
                layoutId="activeTabUnderlineDesktop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute bottom-1 left-4 right-4 h-0.5 bg-slate-900 rounded-full z-0"
                transition={{ type: "spring", stiffness: 450, damping: 30 }}
              />
            )}
            <span className="relative z-10">{item.name}</span>
          </Link>
        ))}
      </motion.nav>

      {/* Mobile Navigation - Bottom Center */}
      <motion.nav
        initial={{ y: 100, x: "-50%", opacity: 0 }}
        animate={{ y: -24, x: "-50%", opacity: 1 }}
        className="fixed bottom-0 left-1/2 z-[100] flex md:hidden items-center gap-1 p-2 rounded-2xl bg-white/80 backdrop-blur-lg border border-white/20 shadow-[0_10px_40px_rgba(0,0,0,0.1)] w-[90%] max-w-sm"
      >
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setActiveTab(item.name)}
            className={cn(
              "flex-1 flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl transition-all duration-300 relative",
              activeTab === item.name ? "text-slate-900" : "text-slate-400"
            )}
          >
            {activeTab === item.name && (
              <motion.div
                layoutId="activeTabUnderlineMobile"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute top-0 left-4 right-4 h-0.5 bg-slate-900 rounded-full z-0"
                transition={{ type: "spring", stiffness: 450, damping: 30 }}
              />
            )}
            <div className="relative z-10 transition-transform duration-300 group-active:scale-90">
              {item.icon}
            </div>
            <span className="relative z-10 text-[10px] font-bold uppercase tracking-tighter">
              {item.name}
            </span>
          </Link>
        ))}
      </motion.nav>
    </>
  );
}
