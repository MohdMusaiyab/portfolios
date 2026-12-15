import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Building2,
  ExternalLink,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Scale,
  Sparkles,
} from "lucide-react";
import {
  facebookPosts,
  governmentCommittees,
  initiatives,
  milestones,
  politicianProfile,
  socialOrganizations,
} from "@/data/profile";

export const metadata = {
  title: "Maneesh Kumar Gupta | Modern Bento Portfolio (v4)",
  description:
    "Official portfolio of Shri Maneesh Kumar Gupta — Advocate, Vice-Chairman (Minister of State Rank), Uttar Pradesh Traders Welfare Board.",
};

export default function V4Page() {
  return (
    <div className="min-h-screen bg-[#0B132B] text-slate-100 antialiased selection:bg-[#FF9933] selection:text-slate-950">
      {/* Indian Tricolour Top Hairline */}
      <div className="grid h-1.5 w-full grid-cols-3">
        <div className="bg-[#FF9933]" />
        <div className="bg-white" />
        <div className="bg-[#138808]" />
      </div>

      {/* Floating Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B132B]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#FF9933] to-[#138808] text-xs font-extrabold text-white">
              MKG
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-white sm:text-base">
                {politicianProfile.name}
              </p>
              <p className="text-[11px] text-slate-400">
                UP Traders Welfare Board
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a
              href="#contact"
              className="rounded-full bg-[#FF9933] px-4 py-1.5 font-bold text-slate-950 transition hover:bg-orange-400"
            >
              Contact
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Centered Executive Hero */}
        <section className="border-b border-white/10 bg-[#0B132B] py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <div className="mx-auto relative h-32 w-32 overflow-hidden rounded-full border-2 border-[#FF9933] p-1 shadow-2xl sm:h-40 sm:w-40">
              <div className="relative h-full w-full overflow-hidden rounded-full">
                <Image
                  src="/one.jpg"
                  alt={politicianProfile.name}
                  fill
                  priority
                  sizes="160px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-slate-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#138808]" />
              <span>Minister of State Rank • Government of Uttar Pradesh</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              {politicianProfile.name}
            </h1>
            <p className="mt-3 text-base font-semibold text-[#FF9933] sm:text-xl">
              {politicianProfile.hindiDesignation}
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {politicianProfile.heroSummary}
            </p>

            {/* Tricolour Identity Strip */}
            <div className="mt-8 grid gap-3 text-left sm:grid-cols-3">
              <div className="rounded-xl border border-orange-500/30 bg-orange-500/10 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF9933]">
                  Political Affiliation
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {politicianProfile.party}
                </p>
              </div>
              <div className="rounded-xl border border-white/20 bg-white/10 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Legal &amp; Academic
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {politicianProfile.profession} • {politicianProfile.education}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  Public Life
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {politicianProfile.publicLifeYears} Years of Service
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Asymmetric Bento Grid */}
        <section className="bg-slate-50 py-14 text-slate-900 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-5 lg:grid-cols-12">
              {/* Featured Historic Milestone */}
              <div className="flex flex-col justify-between rounded-3xl bg-[#0B132B] p-7 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 lg:col-span-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF9933]/20 px-3 py-1 text-xs font-bold text-[#FF9933]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Historic Milestone
                  </span>
                  <h2 className="mt-4 text-2xl font-bold leading-snug sm:text-3xl">
                    Sworn in by Prime Minister Atal Bihari Vajpayee Ji
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    As President of Sri J.N.P.G. College (KKC) Students&apos;
                    Union, Lucknow (1996–1998), Shri Maneesh Kumar Gupta holds
                    the rare distinction of being administered the oath of
                    office by a sitting Prime Minister of India.
                  </p>
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  Unopposed President, Sanyukt Mahavidyalaya Chhatra Sangh UP (1997–Present)
                </p>
              </div>

              {/* Right Bento Column: Stats + Camp Office */}
              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#FF9933]">
                  <p className="text-3xl font-extrabold text-[#EA580C]">75</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                    Districts Covered
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Statewide Vyapari Kalyan outreach
                  </p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#138808]">
                  <p className="text-3xl font-extrabold text-[#138808]">22K+</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                    Community Followers
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Active civic &amp; trader network
                  </p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 sm:col-span-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                        Hazratganj Camp Office
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-slate-900">
                        {politicianProfile.officeAddress}
                      </p>
                    </div>
                    <a
                      href="#contact"
                      className="rounded-full bg-slate-100 p-2 text-slate-700 transition hover:bg-[#EA580C] hover:text-white"
                      aria-label="Jump to contact"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Committees & Organizations Bento */}
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <Landmark className="h-5 w-5 text-[#EA580C]" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-slate-900">
                    Government &amp; Central Advisory Committees
                  </h3>
                </div>
                <ul className="mt-4 divide-y divide-slate-100 text-sm text-slate-700">
                  {governmentCommittees.map((c) => (
                    <li key={c} className="py-3 first:pt-1 last:pb-0">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <Building2 className="h-5 w-5 text-[#138808]" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-slate-900">
                    Social &amp; Trade Organizations
                  </h3>
                </div>
                <ul className="mt-4 divide-y divide-slate-100 text-sm">
                  {socialOrganizations.map((org) => (
                    <li
                      key={org.role}
                      className="flex flex-col justify-between gap-1 py-3 first:pt-1 last:pb-0 sm:flex-row sm:items-center"
                    >
                      <span className="font-medium text-slate-800">
                        {org.role}
                      </span>
                      <span className="shrink-0 text-xs font-semibold text-[#138808]">
                        {org.period}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Party & Leadership Inspiration */}
            <div className="mt-8 rounded-3xl border border-orange-200 bg-white p-7 shadow-xs">
              <div className="flex flex-col justify-between gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                    Bharatiya Janata Party (BJP)
                  </p>
                  <h3 className="text-lg font-bold text-slate-900">
                    Guided by National &amp; State Leadership
                  </h3>
                </div>
                <span className="text-xs font-semibold text-[#138808]">
                  Rashtra Pratham • Antyodaya
                </span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="border-l-2 border-[#FF9933] pl-4">
                  <p className="text-sm font-bold text-slate-900">
                    Shri Atal Bihari Vajpayee Ji
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Administered Shri Maneesh Kumar Gupta&apos;s KKC Students&apos;
                    Union oath of office (1996–1998).
                  </p>
                </div>
                <div className="border-l-2 border-slate-300 pl-4">
                  <p className="text-sm font-bold text-slate-900">
                    PM Shri Narendra Modi Ji
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Worked under his leadership as BJYM Prabhari in national
                    youth &amp; organizational campaigns.
                  </p>
                </div>
                <div className="border-l-2 border-[#138808] pl-4">
                  <p className="text-sm font-bold text-slate-900">
                    CM Yogi Adityanath Ji
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Serving as Vice-Chairman (Minister of State Rank), UP
                    Traders Welfare Board since 2019.
                  </p>
                </div>
              </div>
            </div>

            {/* Milestones & Initiatives */}
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <Award className="h-5 w-5 text-[#EA580C]" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-slate-900">
                    Organizational Timeline
                  </h3>
                </div>
                <div className="mt-4 space-y-4">
                  {milestones.slice(0, 4).map((m) => (
                    <div
                      key={m.year}
                      className="border-l-2 border-[#FF9933] pl-4"
                    >
                      <p className="text-xs font-bold text-[#C2410C]">
                        {m.year}
                      </p>
                      <p className="text-sm font-bold text-slate-900">
                        {m.title}
                      </p>
                      <p className="text-xs text-slate-600">{m.role}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Scale className="h-5 w-5 text-[#138808]" aria-hidden="true" />
                    <h3 className="text-lg font-bold text-slate-900">
                      Recent Facebook Updates
                    </h3>
                  </div>
                  <a
                    href={politicianProfile.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#EA580C] hover:underline"
                  >
                    View Page
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="mt-4 divide-y divide-slate-100">
                  {facebookPosts.map((post) => (
                    <div key={post.id} className="py-3 first:pt-1 last:pb-0">
                      <p className="text-xs font-semibold text-[#138808]">
                        {post.date} • {post.category}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        {post.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Initiatives Strip */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {initiatives.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#EA580C]">
                    {item.category}
                  </p>
                  <h4 className="mt-1.5 text-sm font-bold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-600">{item.impact}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-[#0B132B] py-14 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-2xl font-bold">Camp Office &amp; Contact</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <MapPin className="h-5 w-5 text-[#FF9933]" aria-hidden="true" />
                <p className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Address
                </p>
                <p className="mt-1 text-sm text-white">
                  {politicianProfile.officeAddress}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Phone className="h-5 w-5 text-[#FF9933]" aria-hidden="true" />
                <p className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Phone
                </p>
                <a
                  href={`tel:${politicianProfile.primaryPhone}`}
                  className="mt-1 block text-sm text-white hover:underline"
                >
                  {politicianProfile.helpline}
                </a>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Mail className="h-5 w-5 text-[#138808]" aria-hidden="true" />
                <p className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Email
                </p>
                <a
                  href={`mailto:${politicianProfile.email}`}
                  className="mt-1 block text-sm text-white hover:underline"
                >
                  {politicianProfile.email}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Tricolour Hairline */}
      <div className="grid h-1.5 w-full grid-cols-3">
        <div className="bg-[#FF9933]" />
        <div className="bg-white" />
        <div className="bg-[#138808]" />
      </div>
    </div>
  );
}
