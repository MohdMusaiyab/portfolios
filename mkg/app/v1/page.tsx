import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import InitiativesSection from "@/components/InitiativesSection";
import FacebookFeedSection from "@/components/FacebookFeedSection";
import CitizenDeskForm from "@/components/CitizenDeskForm";
import {
  governmentCommittees,
  impactStats,
  milestones,
  politicianProfile,
  pressHighlights,
} from "@/data/profile";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F9F7F2] text-stone-900">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-stone-300/80 bg-[#F9F7F2] py-14 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A4A17]">
                {politicianProfile.party} • Government of Uttar Pradesh
              </p>

              <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                {politicianProfile.name}
              </h1>

              <p className="mt-4 border-l-2 border-[#9A4A17] pl-4 text-base font-medium text-stone-800 sm:text-lg">
                {politicianProfile.hindiDesignation}
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600">
                {politicianProfile.heroSummary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#citizen-desk"
                  className="border border-stone-900 bg-stone-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-stone-800"
                >
                  Contact Office
                </a>
                <a
                  href="#initiatives"
                  className="border border-stone-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-stone-800 transition hover:border-stone-900 hover:text-stone-950"
                >
                  View Focus Areas
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="border border-stone-300 bg-white p-3">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-stone-100">
                  <Image
                    src="/one.jpg"
                    alt={`${politicianProfile.name} — ${politicianProfile.designation}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-stone-200 px-1 pt-3 pb-1 text-xs text-stone-600">
                  <span className="font-semibold text-stone-900">
                    {politicianProfile.designation}
                  </span>
                  <span>Lucknow, UP</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Key Figures */}
        <section className="border-b border-stone-300/80 bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {impactStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-l border-stone-300 pl-5"
                >
                  <p className="font-serif text-3xl font-bold text-stone-900">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-stone-800">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs text-stone-500">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Profile & Mandate */}
        <section
          id="about"
          className="border-b border-stone-300/80 bg-[#F9F7F2] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A4A17]">
                  Leadership &amp; Mandate
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                  Serving Traders, Enterprises &amp; Citizens
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
                  As Vice-Chairman of the Uttar Pradesh Traders Welfare Board
                  (Minister of State rank), {politicianProfile.name} works
                  closely with market associations, MSMEs, and district
                  administrations to strengthen commercial confidence and civic
                  accountability across Lucknow and Uttar Pradesh.
                </p>

                <blockquote className="mt-8 border-l-2 border-stone-900 pl-5">
                  <p className="font-serif text-lg italic leading-relaxed text-stone-800">
                    &ldquo;{politicianProfile.quote}&rdquo;
                  </p>
                </blockquote>

                <div className="mt-8 border-t border-stone-300 pt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A4A17]">
                    Education &amp; Committees
                  </p>
                  <p className="mt-2 text-sm font-semibold text-stone-900">
                    {politicianProfile.profession} • {politicianProfile.education}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-stone-600">
                    {governmentCommittees.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="divide-y divide-stone-300 border-y border-stone-300 bg-white">
                  {milestones.map((item) => (
                    <div key={item.year} className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
                        <span className="text-[#9A4A17]">{item.year}</span>
                        <span className="text-stone-500">{item.role}</span>
                      </div>
                      <h3 className="mt-2 font-serif text-xl font-bold text-stone-900">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-stone-600">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Focus Areas & Initiatives */}
        <InitiativesSection />

        {/* Press & Board Highlights */}
        <section
          id="press"
          className="border-b border-stone-300/80 bg-white py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="border-b border-stone-200 pb-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A4A17]">
                In The News
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                Press &amp; Board Highlights
              </h2>
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {pressHighlights.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between border-t-2 border-stone-900 pt-5"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-500">
                      <span className="text-[#9A4A17]">{item.tag}</span>
                      <span>{item.date}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-lg font-bold leading-snug text-stone-900">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                      {item.summary}
                    </p>
                  </div>

                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-stone-500">
                    {item.source}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Facebook Posts */}
        <FacebookFeedSection />

        {/* Office & Direct Contact */}
        <CitizenDeskForm />
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-800 bg-stone-950 py-10 text-stone-400">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-serif text-base font-semibold text-white">
              {politicianProfile.name}
            </p>
            <p className="mt-1 text-xs">{politicianProfile.constituency}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs">
            <a
              href={`tel:${politicianProfile.helpline.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
              {politicianProfile.helpline}
            </a>
            <a
              href={`mailto:${politicianProfile.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
              {politicianProfile.email}
            </a>
            <a
              href={politicianProfile.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              X ({politicianProfile.twitterHandle})
            </a>
            <a
              href={politicianProfile.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              Facebook
            </a>
            <a
              href={politicianProfile.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
