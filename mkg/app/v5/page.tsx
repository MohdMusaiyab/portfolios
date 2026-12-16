import Image from "next/image";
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
import NewsSlider from "@/components/NewsSlider";

export const metadata = {
  title:
    "Maneesh Kumar Gupta | Vice-Chairman, Uttar Pradesh Traders Welfare Board",
  description:
    "Official international-standard portfolio of Shri Maneesh Kumar Gupta — Advocate, Vice-Chairman (Minister of State Rank), Government of Uttar Pradesh.",
};

export default function V5Page() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 antialiased selection:bg-amber-100 selection:text-slate-900">
      {/* Subtle Indian Tricolour Top Hairline */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#FF9933]" />
        <div className="bg-white" />
        <div className="bg-[#138808]" />
      </div>

      {/* Minimalist Executive Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#top" className="leading-tight">
            <span className="block font-serif text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
              {politicianProfile.name}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">
              Government of Uttar Pradesh • BJP
            </span>
          </a>

          <nav
            className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600 md:flex"
            aria-label="Primary Navigation"
          >
            <a href="#mandate" className="transition hover:text-slate-950">
              Mandate
            </a>
            <a href="#legacy" className="transition hover:text-slate-950">
              Legacy
            </a>
            <a href="#initiatives" className="transition hover:text-slate-950">
              Initiatives
            </a>
            <a href="#updates" className="transition hover:text-slate-950">
              Updates
            </a>
            <a
              href="#contact"
              className="border border-slate-900 bg-slate-900 px-4 py-2 text-white transition hover:bg-slate-800"
            >
              Camp Office
            </a>
          </nav>

          <a
            href="#contact"
            className="border border-slate-900 bg-slate-900 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white md:hidden"
          >
            Contact
          </a>
        </div>
      </header>

      <main id="top">
        {/* Architectural Hero with Lucknow Backdrop */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-[#0A0F1C] text-white">
          <Image
            src="/v5-lucknow.jpg"
            alt="Lucknow Civic Heritage"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-400">
                {politicianProfile.party} • Minister of State Rank
              </p>
              <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                {politicianProfile.name}
              </h1>
              <p className="mt-3 text-base font-medium text-amber-200/95 sm:text-lg">
                {politicianProfile.hindiDesignation}
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {politicianProfile.heroSummary}
              </p>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs text-slate-300">
                <span>
                  <strong className="text-white">Profession:</strong>{" "}
                  {politicianProfile.profession} ({politicianProfile.education})
                </span>
                <span>
                  <strong className="text-white">Public Life:</strong>{" "}
                  {politicianProfile.publicLifeYears} Years
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-slate-950 transition hover:bg-amber-50"
                >
                  Camp Office &amp; Contact
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#mandate"
                  className="inline-flex items-center gap-2 border border-white/30 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:border-white"
                >
                  Official Mandate
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="mx-auto max-w-sm border border-white/20 bg-white/5 p-2.5 backdrop-blur-xs lg:max-w-none">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-slate-900">
                  <Image
                    src="/one.jpg"
                    alt={`${politicianProfile.name} — ${politicianProfile.designation}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-1 pt-3 pb-1 text-xs text-slate-300">
                  <span className="font-semibold text-white">
                    {politicianProfile.hindiName}
                  </span>
                  <span>Lucknow, UP</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Executive Metrics */}
        <section className="border-b border-slate-200 bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
              {impactStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-l-2 border-slate-900 pl-4"
                >
                  <p className="font-serif text-3xl font-bold text-slate-950">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-700">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* National & State Leadership */}
        <section className="border-b border-slate-200 bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700">
                  Bharatiya Janata Party
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-slate-950">
                  Guided by National &amp; State Leadership
                </h2>
              </div>
              <span className="text-xs font-semibold text-emerald-700">
                Sabka Saath • Sabka Vikas • Sabka Vishwas
              </span>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  name: "Shri Narendra Modi Ji",
                  role: "Hon'ble Prime Minister of India",
                  src: "https://www.bjp.org/files/photo-gallery/narendra%20modi%20%2810%29.png",
                },
                {
                  name: "Shri Amit Shah Ji",
                  role: "Hon'ble Union Home Minister",
                  src: "https://www.bjp.org/files/photo-gallery/Shri%20Amit%20Shah%20%2830%29.png",
                },
                {
                  name: "Yogi Adityanath Ji",
                  role: "Hon'ble Chief Minister, Uttar Pradesh",
                  src: "https://up.bjp.org/filesup/SPG-image/Yogi%20ji%20FINAL%20PHOTO.png",
                },
              ].map((leader) => (
                <div
                  key={leader.name}
                  className="flex items-center gap-4 border border-slate-200 bg-[#FAFAFA] p-4"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-slate-200 bg-white">
                    <Image
                      src={leader.src}
                      alt={leader.name}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-base font-bold text-slate-950">
                      {leader.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {leader.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Editorial Spotlight with Summit Image */}
        <section id="mandate" className="border-b border-slate-200 py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                <Image
                  src="/v5-summit.jpg"
                  alt="Uttar Pradesh Trade & Governance Dialogue"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-2.5 text-xs text-slate-500">
                Statewide dialogue with market associations, MSMEs, and district
                administrations across Uttar Pradesh.
              </p>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700">
                Government &amp; Central Advisory Roles
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-950">
                Policy, Trade Welfare &amp; Public Accountability
              </h2>
              <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-sm text-slate-700">
                {governmentCommittees.map((item) => (
                  <li key={item} className="py-3.5 font-medium">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Organizational Legacy */}
        <section
          id="legacy"
          className="border-b border-slate-200 bg-white py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700">
                1987 – Present
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Organizational &amp; Public Service Legacy
              </h2>
            </div>

            <div className="mt-10 grid gap-px bg-slate-200 md:grid-cols-2">
              {milestones.map((item) => (
                <div key={item.year} className="bg-white p-7 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-amber-700">{item.year}</span>
                    <span className="text-slate-500">{item.role}</span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-xl font-bold text-slate-950">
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

        {/* Initiatives & Social Organizations */}
        <section
          id="initiatives"
          className="border-b border-slate-200 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700">
                  Key Focus Areas
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-950">
                  Board Initiatives
                </h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {initiatives.map((item) => (
                    <article
                      key={item.id}
                      className="border border-slate-200 bg-white p-6"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                        {item.category}
                      </p>
                      <h3 className="mt-2 font-serif text-lg font-bold text-slate-950">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                      <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-slate-700">
                        {item.impact}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700">
                  Community Leadership
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-950">
                  Social &amp; Trade Bodies
                </h2>
                <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200 bg-white px-5 text-sm">
                  {socialOrganizations.map((org) => (
                    <li
                      key={org.role}
                      className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                    >
                      <span className="font-medium text-slate-900">
                        {org.role}
                      </span>
                      <span className="shrink-0 text-xs font-semibold text-slate-500">
                        {org.period}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Press & Facebook Updates */}
        <section
          id="updates"
          className="border-b border-slate-200 bg-white py-16 sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <h2 className="border-b border-slate-200 pb-3 font-serif text-2xl font-bold text-slate-950">
                Press &amp; Board Highlights
              </h2>
              <div className="mt-4 divide-y divide-slate-200">
                {pressHighlights.map((item) => (
                  <article key={item.id} className="py-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                      {item.date} • {item.source}
                    </p>
                    <h3 className="mt-1.5 font-serif text-lg font-bold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">
                      {item.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h2 className="font-serif text-2xl font-bold text-slate-950">
                  Recent Facebook Updates
                </h2>
                <a
                  href={politicianProfile.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-slate-900 underline underline-offset-4"
                >
                  Facebook Page
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-4 divide-y divide-slate-200">
                {facebookPosts.map((post) => (
                  <article key={post.id} className="py-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                      {post.date} • {post.category}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {post.content}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Highlights Slider */}
        <NewsSlider />

        {/* Camp Office & Contact */}
        <section id="contact" className="bg-[#0A0F1C] py-16 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
              Camp Office &amp; Direct Contact
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              <div className="border border-white/15 bg-white/5 p-6">
                <MapPin className="h-5 w-5 text-amber-400" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Camp Office
                </p>
                <p className="mt-1.5 text-sm text-white">
                  {politicianProfile.officeAddress}
                </p>
              </div>
              <div className="border border-white/15 bg-white/5 p-6">
                <Phone className="h-5 w-5 text-amber-400" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Contact Numbers
                </p>
                <a
                  href={`tel:${politicianProfile.primaryPhone}`}
                  className="mt-1.5 block text-sm text-white hover:underline"
                >
                  {politicianProfile.helpline}
                </a>
              </div>
              <div className="border border-white/15 bg-white/5 p-6">
                <Mail className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Email
                </p>
                <a
                  href={`mailto:${politicianProfile.email}`}
                  className="mt-1.5 block text-sm text-white hover:underline"
                >
                  {politicianProfile.email}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Tricolour Hairline */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#FF9933]" />
        <div className="bg-white" />
        <div className="bg-[#138808]" />
      </div>
    </div>
  );
}
