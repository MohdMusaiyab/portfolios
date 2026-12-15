import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  facebookPosts,
  governmentCommittees,
  impactStats,
  initiatives,
  milestones,
  politicianProfile,
  pressHighlights,
  socialOrganizations,
} from "@/data/profile";

export const metadata = {
  title: "Maneesh Kumar Gupta | BJP Uttar Pradesh — Traders Welfare Board",
  description:
    "Official BJP & Government of Uttar Pradesh profile of Shri Maneesh Kumar Gupta, Advocate & Vice-Chairman, UP Traders Welfare Board.",
};

export default function V3Page() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      {/* Indian Tricolour Top Accent */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#FF9933]" />
        <div className="bg-white" />
        <div className="bg-[#138808]" />
      </div>

      {/* Top Version & Party Bar */}
      <div className="border-b border-orange-100 bg-orange-50/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-xs sm:px-6">
          <span className="font-semibold text-[#C2410C]">
            भारतीय जनता पार्टी (BJP) • उत्तर प्रदेश
          </span>
          <span className="font-medium text-slate-600">
            {politicianProfile.helpline}
          </span>
        </div>
      </div>

      {/* Sticky Modern Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <a href="#profile" className="leading-tight">
            <span className="block text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              {politicianProfile.name}
            </span>
            <span className="block text-[11px] font-medium text-[#C2410C]">
              {politicianProfile.designation}
            </span>
          </a>

          <nav
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-slate-600 sm:gap-6"
            aria-label="Primary Navigation"
          >
            <a href="#journey" className="transition hover:text-[#E85D04]">
              Journey
            </a>
            <a href="#initiatives" className="transition hover:text-[#E85D04]">
              Initiatives
            </a>
            <a href="#updates" className="transition hover:text-[#E85D04]">
              Updates
            </a>
            <a
              href="#contact"
              className="rounded-lg bg-[#E85D04] px-3.5 py-2 text-white shadow-xs transition hover:bg-[#C2410C]"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Modern Hero Section */}
        <section
          id="profile"
          className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-orange-50/60 via-white to-emerald-50/30 py-12 sm:py-20"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#C2410C] shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#138808]" />
                <span>{politicianProfile.party}</span>
                <span className="text-slate-300">•</span>
                <span>{politicianProfile.profession}</span>
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.1]">
                {politicianProfile.name}
              </h1>
              <p className="mt-2.5 text-base font-semibold text-[#C2410C] sm:text-lg">
                {politicianProfile.hindiDesignation}
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {politicianProfile.heroSummary}
              </p>
              <p className="mt-2 text-xs font-semibold text-slate-500">
                Education: {politicianProfile.education} • {politicianProfile.publicLifeYears} Years in Public &amp; Organizational Life
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#E85D04] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#C2410C]"
                >
                  Camp Office &amp; Contact
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#journey"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  Public Service Timeline
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-orange-200/80 bg-white p-3 shadow-lg">
                <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src="/one.jpg"
                    alt={`${politicianProfile.name} — ${politicianProfile.designation}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs">
                  <div>
                    <p className="font-bold text-slate-900">
                      {politicianProfile.hindiName}
                    </p>
                    <p className="text-slate-500">Minister of State Rank</p>
                  </div>
                  <span className="rounded-md bg-emerald-50 px-2.5 py-1 font-semibold text-[#138808]">
                    Lucknow, UP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Metrics Strip */}
        <section className="border-b border-slate-200 bg-white py-10 sm:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {impactStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-5"
                >
                  <p className="text-2xl font-extrabold text-[#E85D04] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-900">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Organizational & Public Service Journey */}
        <section id="journey" className="border-b border-slate-200 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#138808]">
                1987 – Present
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Organizational &amp; Public Service Journey
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {milestones.map((item) => (
                <div
                  key={item.year}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-orange-300"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-orange-50 px-2.5 py-1 text-xs font-bold text-[#C2410C]">
                      {item.year}
                    </span>
                    <span className="text-xs font-semibold text-[#138808]">
                      {item.role}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Initiatives */}
        <section
          id="initiatives"
          className="border-b border-slate-200 bg-slate-50/70 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C]">
                Trader Welfare &amp; Governance
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Key Initiatives &amp; Focus Areas
              </h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {initiatives.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="rounded-md bg-orange-50 px-2.5 py-1 text-[#C2410C]">
                        {item.category}
                      </span>
                      <span className="text-[#138808]">{item.status}</span>
                    </div>
                    <h3 className="mt-3.5 text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-slate-100 pt-3.5 text-xs font-semibold text-slate-700">
                    {item.location} • {item.impact}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Government Committees & Social Organizations */}
        <section className="border-b border-slate-200 bg-white py-14 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div className="border border-slate-200 border-t-4 border-t-[#E85D04] p-6 sm:p-7">
              <h2 className="text-lg font-bold text-slate-900">
                Government &amp; Central Advisory Committees
              </h2>
              <ul className="mt-4 divide-y divide-slate-100 text-sm text-slate-700">
                {governmentCommittees.map((item) => (
                  <li key={item} className="py-3 first:pt-1 last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-slate-200 border-t-4 border-t-[#138808] p-6 sm:p-7">
              <h2 className="text-lg font-bold text-slate-900">
                Social &amp; Trade Organizations
              </h2>
              <ul className="mt-4 divide-y divide-slate-100 text-sm">
                {socialOrganizations.map((org) => (
                  <li
                    key={org.role}
                    className="flex flex-col justify-between gap-1 py-3 first:pt-1 last:pb-0 sm:flex-row sm:items-center"
                  >
                    <span className="font-medium text-slate-800">{org.role}</span>
                    <span className="shrink-0 text-xs font-semibold text-[#138808]">
                      {org.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Press & Facebook Updates */}
        <section id="updates" className="border-b border-slate-200 py-14 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <h2 className="border-b border-slate-200 pb-3 text-lg font-bold text-slate-900">
                Press &amp; Board Highlights
              </h2>
              <div className="mt-4 divide-y divide-slate-100">
                {pressHighlights.map((item) => (
                  <article key={item.id} className="py-4 first:pt-2 last:pb-0">
                    <p className="text-xs font-semibold text-[#C2410C]">
                      {item.date} • {item.source}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">
                      {item.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h2 className="text-lg font-bold text-slate-900">
                  Recent Facebook Updates
                </h2>
                <a
                  href={politicianProfile.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C2410C] hover:underline"
                >
                  Facebook Page
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-4 divide-y divide-slate-100">
                {facebookPosts.map((post) => (
                  <article key={post.id} className="py-4 first:pt-2 last:pb-0">
                    <p className="text-xs font-semibold text-[#138808]">
                      {post.date} • {post.category}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {post.content}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-slate-900 py-14 text-white sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-2xl font-bold text-white">
              Camp Office &amp; Direct Contact
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3 sm:gap-6">
              <div className="rounded-xl border border-slate-800 bg-slate-800/50 p-5">
                <MapPin className="h-5 w-5 text-[#FF9933]" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Camp Office
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {politicianProfile.officeAddress}
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-800/50 p-5">
                <Phone className="h-5 w-5 text-[#FF9933]" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Contact Numbers
                </p>
                <a
                  href={`tel:${politicianProfile.primaryPhone}`}
                  className="mt-1 block text-sm font-medium text-white hover:underline"
                >
                  {politicianProfile.helpline}
                </a>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-800/50 p-5">
                <Mail className="h-5 w-5 text-[#138808]" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Email
                </p>
                <a
                  href={`mailto:${politicianProfile.email}`}
                  className="mt-1 block text-sm font-medium text-white hover:underline"
                >
                  {politicianProfile.email}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Tricolour Strip */}
      <div className="grid h-1.5 w-full grid-cols-3">
        <div className="bg-[#FF9933]" />
        <div className="bg-white" />
        <div className="bg-[#138808]" />
      </div>
    </div>
  );
}
