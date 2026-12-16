"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: "slide-1",
    tag: "Trader Welfare",
    date: "November 2026",
    headline:
      "Statewide Vyapari Samvad: Strengthening Market Security & MSME Support Across 75 Districts",
    summary:
      "Coordinating with district administrations and market associations to streamline licensing, GST facilitation, and civic infrastructure.",
    image: "/v5-summit.jpg",
  },
  {
    id: "slide-2",
    tag: "Lucknow Outreach",
    date: "October 2026",
    headline:
      "Hazratganj Camp Office Jan Sunwai: Direct Resolution for Citizens & Local Enterprises",
    summary:
      "Regular public hearings at Jahangirabad Mansion, Ashok Marg, connecting traders and families directly with officials.",
    image: "/v5-lucknow.jpg",
  },
  {
    id: "slide-3",
    tag: "Public Service",
    date: "September 2026",
    headline:
      "50+ Years of Organizational & Legal Dedication to Uttar Pradesh",
    summary:
      "From student union leadership sworn in by Shri Atal Bihari Vajpayee Ji to Minister of State rank at the UP Traders Welfare Board.",
    image: "/one.jpg",
  },
];

export default function NewsSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setActive((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setActive((i) => (i + 1) % slides.length);

  return (
    <section className="border-b border-slate-200 bg-[#FAFAFA] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700">
              In Focus
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-slate-950 sm:text-3xl">
              Featured Highlights
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center border border-slate-300 bg-white text-slate-700 transition hover:border-slate-900 hover:text-slate-950"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center border border-slate-300 bg-white text-slate-700 transition hover:border-slate-900 hover:text-slate-950"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Full-bleed Widescreen Slider */}
        <div className="relative h-[400px] w-full overflow-hidden border border-slate-200 bg-slate-950 sm:h-[460px] lg:h-[520px]">
          {slides.map((slide, idx) => {
            const isActive = idx === active;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-all duration-700 ease-out ${
                  isActive
                    ? "z-10 scale-100 opacity-100"
                    : "z-0 scale-105 opacity-0 pointer-events-none"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.headline}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1152px"
                  className="object-cover object-top"
                />

                {/* Bottom Scrim & Overlay Content */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent" />

                <div
                  className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-700 sm:p-10 lg:p-12 ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  }`}
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
                    {slide.tag} • {slide.date}
                  </p>
                  <h3 className="mt-2 max-w-3xl font-serif text-xl font-bold leading-snug text-white sm:text-3xl">
                    {slide.headline}
                  </h3>
                  <p className="mt-2.5 hidden max-w-2xl text-sm leading-relaxed text-slate-200 sm:block">
                    {slide.summary}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Slide Indicators */}
          <div className="absolute right-6 bottom-6 z-20 flex items-center gap-2 sm:right-10 sm:bottom-10">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 transition-all duration-300 ${
                  idx === active
                    ? "w-8 bg-amber-400"
                    : "w-3 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
