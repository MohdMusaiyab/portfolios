import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import {
  facebookPosts,
  governmentCommittees,
  initiatives,
  milestones,
  politicianProfile,
  pressHighlights,
} from "@/data/profile";

export const metadata = {
  title:
    "Official Profile | Maneesh Kumar Gupta — Vice-Chairman, UP Traders Welfare Board",
  description:
    "Official profile of Shri Maneesh Kumar Gupta, Vice-Chairman, Uttar Pradesh Traders Welfare Board (Minister of State Rank), Government of Uttar Pradesh.",
};

export default function OfficialPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Institutional Bar */}
      <div className="bg-[#0B1F3A] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs sm:px-6">
          <span className="font-medium tracking-wide text-slate-200">
            Government of Uttar Pradesh • Uttar Pradesh Traders Welfare Board
          </span>
          <div className="flex items-center gap-4 text-slate-300">
            <a
              href={`tel:${politicianProfile.helpline.replace(/\s+/g, "")}`}
              className="hover:text-white"
            >
              {politicianProfile.helpline}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div>
            <p className="text-xl font-bold tracking-tight text-[#0B1F3A] sm:text-2xl">
              {politicianProfile.name}
            </p>
            <p className="text-xs font-medium text-slate-600 sm:text-sm">
              {politicianProfile.designation} (Minister of State Rank)
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-6 text-xs font-semibold uppercase tracking-wider text-slate-700"
            aria-label="Official Navigation"
          >
            <a href="#profile" className="hover:text-[#0B1F3A]">
              Profile
            </a>
            <a href="#mandate" className="hover:text-[#0B1F3A]">
              Mandate
            </a>
            <a href="#programs" className="hover:text-[#0B1F3A]">
              Programs
            </a>
            <a href="#notices" className="hover:text-[#0B1F3A]">
              Press
            </a>
            <a href="#contact" className="hover:text-[#0B1F3A]">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Official Profile Banner */}
        <section
          id="profile"
          className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16"
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <div className="border border-slate-300 bg-white p-2.5 shadow-xs">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-slate-100">
                  <Image
                    src="/one.jpg"
                    alt={`${politicianProfile.name} — ${politicianProfile.designation}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0B1F3A]">
                Official Biographical Profile
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {politicianProfile.name}
              </h1>
              <p className="mt-1.5 text-base font-semibold text-slate-700">
                {politicianProfile.hindiDesignation}
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {politicianProfile.heroSummary}
              </p>

              {/* Structured Official Details Table */}
              <div className="mt-8 overflow-hidden border border-slate-300 bg-white">
                <dl className="divide-y divide-slate-200 text-sm">
                  <div className="grid grid-cols-1 px-4 py-3 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-semibold text-slate-700">Designation</dt>
                    <dd className="mt-1 text-slate-900 sm:col-span-2 sm:mt-0">
                      {politicianProfile.designation} (Minister of State Rank)
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 px-4 py-3 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-semibold text-slate-700">
                      Political Affiliation
                    </dt>
                    <dd className="mt-1 text-slate-900 sm:col-span-2 sm:mt-0">
                      {politicianProfile.party}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 px-4 py-3 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-semibold text-slate-700">Profession &amp; Education</dt>
                    <dd className="mt-1 text-slate-900 sm:col-span-2 sm:mt-0">
                      {politicianProfile.profession} • {politicianProfile.education}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 px-4 py-3 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-semibold text-slate-700">Father&apos;s Name</dt>
                    <dd className="mt-1 text-slate-900 sm:col-span-2 sm:mt-0">
                      {politicianProfile.fatherName}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 px-4 py-3 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-semibold text-slate-700">Camp Office</dt>
                    <dd className="mt-1 text-slate-900 sm:col-span-2 sm:mt-0">
                      {politicianProfile.officeAddress}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 px-4 py-3 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-semibold text-slate-700">
                      Official Contact
                    </dt>
                    <dd className="mt-1 text-slate-900 sm:col-span-2 sm:mt-0">
                      {politicianProfile.helpline} • {politicianProfile.email}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Official Mandate & Roles */}
        <section id="mandate" className="border-b border-slate-200 py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="border-b border-slate-200 pb-3 text-xl font-bold text-[#0B1F3A] sm:text-2xl">
              Government &amp; Central Advisory Committees
            </h2>
            <ul className="mt-5 divide-y divide-slate-200 border border-slate-200 bg-slate-50/50 text-sm text-slate-800">
              {governmentCommittees.map((committee) => (
                <li key={committee} className="px-5 py-3.5 font-medium">
                  {committee}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 border-b border-slate-200 pb-3 text-xl font-bold text-[#0B1F3A] sm:text-2xl">
              Public Office &amp; Responsibilities
            </h2>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {milestones.map((item, idx) => (
                <div
                  key={item.year}
                  className="border border-slate-200 bg-slate-50/60 p-6"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                    0{idx + 1} • {item.year}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-slate-600">
                    {item.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Programs & Initiatives Table */}
        <section
          id="programs"
          className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="border-b border-slate-300 pb-3 text-xl font-bold text-[#0B1F3A] sm:text-2xl">
              Key Programs &amp; Board Initiatives
            </h2>

            {/* Mobile Card View */}
            <div className="mt-6 space-y-4 sm:hidden">
              {initiatives.map((item) => (
                <div
                  key={item.id}
                  className="border border-slate-300 bg-white p-4 text-sm"
                >
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
                    <span>{item.category}</span>
                    <span className="text-[#0B1F3A]">{item.status}</span>
                  </div>
                  <h3 className="mt-1.5 font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">{item.location}</p>
                  <p className="mt-2 border-t border-slate-100 pt-2 text-xs font-medium text-slate-700">
                    {item.impact}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="mt-6 hidden overflow-x-auto border border-slate-300 bg-white sm:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-slate-300 bg-slate-100 text-xs font-bold uppercase tracking-wider text-slate-700">
                  <tr>
                    <th className="px-5 py-3.5">Initiative</th>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5">Jurisdiction</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Outcome</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {initiatives.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-5 py-4 font-semibold text-slate-900">
                        {item.title}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {item.category}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {item.location}
                      </td>
                      <td className="px-5 py-4 font-medium text-slate-800">
                        {item.status}
                      </td>
                      <td className="px-5 py-4 text-slate-600">{item.impact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Press & Social Updates */}
        <section id="notices" className="border-b border-slate-200 py-14 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <h2 className="border-b border-slate-200 pb-3 text-xl font-bold text-[#0B1F3A]">
                Press &amp; Official Releases
              </h2>
              <div className="mt-4 divide-y divide-slate-200">
                {pressHighlights.map((item) => (
                  <article key={item.id} className="py-4">
                    <p className="text-xs font-semibold text-slate-500">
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

            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h2 className="text-xl font-bold text-[#0B1F3A]">
                  Recent Facebook Updates
                </h2>
                <a
                  href={politicianProfile.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F3A] underline underline-offset-4"
                >
                  Facebook Page
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-4 divide-y divide-slate-200">
                {facebookPosts.map((post) => (
                  <article key={post.id} className="py-4">
                    <p className="text-xs font-semibold text-slate-500">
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

        {/* Official Contact */}
        <section id="contact" className="bg-slate-50 py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="border-b border-slate-300 pb-3 text-xl font-bold text-[#0B1F3A]">
              Office &amp; Correspondence
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              <div className="border border-slate-300 bg-white p-5">
                <MapPin className="h-5 w-5 text-[#0B1F3A]" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Office Location
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {politicianProfile.officeAddress}
                </p>
              </div>
              <div className="border border-slate-300 bg-white p-5">
                <Phone className="h-5 w-5 text-[#0B1F3A]" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Telephone
                </p>
                <a
                  href={`tel:${politicianProfile.helpline.replace(/\s+/g, "")}`}
                  className="mt-1 block text-sm font-semibold text-slate-900 hover:underline"
                >
                  {politicianProfile.helpline}
                </a>
              </div>
              <div className="border border-slate-300 bg-white p-5">
                <Mail className="h-5 w-5 text-[#0B1F3A]" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Email
                </p>
                <a
                  href={`mailto:${politicianProfile.email}`}
                  className="mt-1 block text-sm font-semibold text-slate-900 hover:underline"
                >
                  {politicianProfile.email}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0B1F3A] py-6 text-xs text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <span>
            {politicianProfile.name} • {politicianProfile.designation}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={politicianProfile.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              X ({politicianProfile.twitterHandle})
            </a>
            <a
              href={politicianProfile.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Facebook
            </a>
            <a
              href={politicianProfile.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
