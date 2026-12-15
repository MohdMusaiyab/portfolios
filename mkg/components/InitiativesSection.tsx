"use client";

import { useState } from "react";
import { initiatives, type InitiativeCategory } from "@/data/profile";

const categories: InitiativeCategory[] = [
  "All",
  "Trader Welfare",
  "Ease of Business",
  "Civic Outreach",
  "Youth & MSME",
];

export default function InitiativesSection() {
  const [activeCategory, setActiveCategory] =
    useState<InitiativeCategory>("All");

  const filtered =
    activeCategory === "All"
      ? initiatives
      : initiatives.filter((item) => item.category === activeCategory);

  return (
    <section
      id="initiatives"
      className="border-b border-stone-300/80 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 border-b border-stone-200 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A4A17]">
              Policy &amp; Constituency Work
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Key Focus Areas &amp; Initiatives
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter initiatives by category"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${
                    isActive
                      ? "border-stone-900 bg-stone-900 text-white"
                      : "border-stone-300 bg-transparent text-stone-600 hover:border-stone-900 hover:text-stone-900"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-px bg-stone-200 sm:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between bg-white p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.14em]">
                  <span className="text-[#9A4A17]">{item.category}</span>
                  <span className="text-stone-500">{item.status}</span>
                </div>

                <h3 className="mt-3 font-serif text-xl font-bold text-stone-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 pt-4 text-xs text-stone-500">
                <span>{item.location}</span>
                <span className="font-semibold text-stone-800">
                  {item.impact}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
