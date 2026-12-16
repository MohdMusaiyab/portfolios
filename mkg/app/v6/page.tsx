import Image from "next/image";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import {
  facebookPosts,
  governmentCommittees,
  initiatives,
  milestones,
  politicianProfile,
  socialOrganizations,
} from "@/data/profile";

export const metadata = {
  title: "मनीष कुमार गुप्ता | Maneesh Kumar Gupta — Kesari Edition (v6)",
  description:
    "Official Kesari Heritage portfolio of Shri Maneesh Kumar Gupta — Advocate & Vice-Chairman (Minister of State rank), UP Traders Welfare Board.",
};

const VALUES = [
  {
    title: "राष्ट्र प्रथम",
    en: "Nation First",
    text: "The nation comes before the party, and the party before oneself.",
  },
  {
    title: "अंत्योदय",
    en: "Antyodaya",
    text: "Progress is measured by the last person it reaches. Served as Co-Convener of the BJP UP Antyodaya Prakosth (2009–2014).",
  },
  {
    title: "व्यापारी कल्याण",
    en: "Traders' Welfare",
    text: "Vice-Chairman (Minister of State rank) of the Uttar Pradesh Vyapari Kalyan Board since 2019.",
  },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Mukta:wght@400;500;700&family=Tiro+Devanagari+Hindi&display=swap');
.ks { --bhagwa:#b84704; --kesari:#e8730c; --ink:#3b1d0a; background:#fff; color:var(--ink); font-family:'Mukta',system-ui,sans-serif; }
.ks-hindi { font-family:'Tiro Devanagari Hindi',serif; }
.ks-field { background:var(--bhagwa); color:#fff; overflow:hidden; }
.ks-name { font-size:clamp(2.75rem,7vw,5.25rem); line-height:1.18; }
.ks-arch { position:relative; aspect-ratio:3/4; border-radius:999px 999px 0 0; border:10px solid #fff; border-bottom:0; background:var(--kesari); overflow:hidden; box-shadow:0 0 0 3px var(--kesari); }
.ks-btn { display:inline-flex; align-items:center; justify-content:center; gap:.5rem; padding:.8rem 1.5rem; font-weight:700; border:2px solid #fff; border-radius:3px; transition:opacity .2s; }
.ks-btn:hover { opacity:.9; }
.ks-solid { background:#fff; color:var(--bhagwa); }
.ks a:focus-visible { outline:3px solid #ffd08a; outline-offset:3px; }
.ks-col { border-top:4px solid var(--kesari); }
`;

function Rays() {
  return (
    <svg
      viewBox="-100 -100 200 200"
      className="absolute h-full w-full"
      style={{ transform: "scale(1.9)" }}
      aria-hidden="true"
    >
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          d="M0 0 L-6 -100 L6 -100 Z"
          fill="#e8730c"
          opacity="0.45"
          transform={`rotate(${i * 15})`}
        />
      ))}
    </svg>
  );
}

export default function V6Page() {
  return (
    <div className="ks min-h-screen w-full">
      <style>{CSS}</style>

      {/* Row of bhagwa pennants */}
      <div className="flex h-6 overflow-hidden" aria-hidden="true">
        {Array.from({ length: 60 }, (_, i) => (
          <span
            key={i}
            className="h-6 w-8 flex-shrink-0"
            style={{
              background: i % 2 ? "#e8730c" : "#b84704",
              clipPath: "polygon(0 0,100% 0,50% 100%)",
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="ks-field mt-2">
        <div className="mx-auto grid max-w-6xl items-end gap-10 px-6 pt-10 lg:grid-cols-2">
          <div className="self-center pb-12 lg:pb-20">
            <p className="ks-hindi text-2xl">राष्ट्र प्रथम</p>
            <h1 className="ks-hindi ks-name mt-2">
              मनीष कुमार
              <br />
              गुप्ता
            </h1>
            <p className="mt-2 text-2xl font-bold md:text-3xl">
              {politicianProfile.name}
            </p>
            <p className="mt-3 max-w-md text-lg leading-snug text-orange-50">
              {politicianProfile.profession} ({politicianProfile.education}), BJP
              Karyakarta &amp; Vice-Chairman (Minister of State rank), Uttar
              Pradesh Vyapari Kalyan Board
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:${politicianProfile.email}`}
                className="ks-btn ks-solid"
              >
                <Mail size={18} /> Share your concern
              </a>
              <a
                href={`tel:+91${politicianProfile.primaryPhone}`}
                className="ks-btn"
              >
                <Phone size={18} /> Call the office
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <Rays />
            <div className="ks-arch">
              <Image
                src="/one.jpg"
                alt={politicianProfile.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 384px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Core Values */}
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-3">
        {VALUES.map((v) => (
          <div key={v.en} className="ks-col pt-4">
            <h2 className="ks-hindi text-3xl" style={{ color: "#b84704" }}>
              {v.title}
            </h2>
            <p className="font-bold">{v.en}</p>
            <p className="mt-2 leading-relaxed">{v.text}</p>
          </div>
        ))}
      </section>

      {/* Motto Banner */}
      <p className="ks-hindi ks-field px-6 py-4 text-center text-xl md:text-2xl">
        सबका साथ, सबका विकास, सबका विश्वास, सबका प्रयास
      </p>

      {/* Government Committees & Historic Milestone */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              className="ks-hindi text-3xl font-bold"
              style={{ color: "#b84704" }}
            >
              शासन एवं सलाहकार दायित्व
            </h2>
            <p className="text-sm font-bold uppercase tracking-wider text-amber-800">
              Government &amp; Central Advisory Committees
            </p>
            <ul className="mt-5 divide-y divide-orange-200 border-y border-orange-200">
              {governmentCommittees.map((item) => (
                <li key={item} className="py-3.5 text-base font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-2 border-[#e8730c] bg-orange-50/50 p-7 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#b84704]">
              Historic Distinction
            </p>
            <h3 className="ks-hindi mt-2 text-2xl font-bold text-[#3b1d0a]">
              श्रद्धेय अटल बिहारी वाजपेयी जी द्वारा शपथ ग्रहण
            </h3>
            <p className="mt-3 text-sm leading-relaxed">
              As President of Sri J.N.P.G. College (KKC) Students&apos; Union,
              Lucknow (1996–1998), Shri Maneesh Kumar Gupta was administered the
              oath of office by then Prime Minister{" "}
              <strong>Shri Atal Bihari Vajpayee Ji</strong>—the only student
              union oath-taking in India administered by a sitting Prime
              Minister.
            </p>
          </div>
        </div>
      </section>

      {/* Organizational Journey */}
      <section className="border-y border-orange-200 bg-orange-50/40 py-14">
        <div className="mx-auto max-w-6xl px-6">
          <h2
            className="ks-hindi text-3xl font-bold"
            style={{ color: "#b84704" }}
          >
            संगठनात्मक एवं सार्वजनिक जीवन (1987 – वर्तमान)
          </h2>
          <p className="text-sm font-bold uppercase tracking-wider text-amber-800">
            50+ Years of Public &amp; Organizational Service
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="border-l-4 border-[#b84704] bg-white p-6 shadow-xs"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#e8730c]">
                  {m.year}
                </p>
                <h3 className="mt-1 text-lg font-bold">{m.title}</h3>
                <p className="text-xs font-semibold text-amber-900">{m.role}</p>
                <p className="mt-2 text-sm leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Initiatives & Social Organizations */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2
              className="ks-hindi text-2xl font-bold"
              style={{ color: "#b84704" }}
            >
              प्रमुख पहल एवं कार्य
            </h2>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
              Board Initiatives
            </p>
            <div className="mt-5 space-y-4">
              {initiatives.map((item) => (
                <div
                  key={item.id}
                  className="border border-orange-200 bg-white p-5"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-[#b84704]">
                    <span>{item.category}</span>
                    <span>{item.status}</span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold">{item.title}</h3>
                  <p className="mt-1 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2
              className="ks-hindi text-2xl font-bold"
              style={{ color: "#b84704" }}
            >
              सामाजिक एवं व्यापारिक संगठन
            </h2>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
              Social &amp; Trade Organizations
            </p>
            <ul className="mt-5 divide-y divide-orange-200 border-y border-orange-200">
              {socialOrganizations.map((org) => (
                <li
                  key={org.role}
                  className="flex flex-col justify-between gap-1 py-3.5 text-sm sm:flex-row sm:items-center"
                >
                  <span className="font-medium">{org.role}</span>
                  <span className="shrink-0 text-xs font-bold text-[#b84704]">
                    {org.period}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <div className="flex items-center justify-between">
                <h3
                  className="ks-hindi text-2xl font-bold"
                  style={{ color: "#b84704" }}
                >
                  ताज़ा अपडेट (Facebook)
                </h3>
                <a
                  href={politicianProfile.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#b84704] underline"
                >
                  Facebook Page <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="mt-4 space-y-3">
                {facebookPosts.map((post) => (
                  <div
                    key={post.id}
                    className="border border-orange-200 bg-orange-50/40 p-4 text-sm"
                  >
                    <p className="text-xs font-bold text-[#e8730c]">
                      {post.date} • {post.category}
                    </p>
                    <p className="mt-1 leading-relaxed">{post.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Camp Office Footer */}
      <footer className="ks-field py-12">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 sm:grid-cols-3">
          <div>
            <MapPin className="h-5 w-5" aria-hidden="true" />
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-orange-200">
              Camp Office
            </p>
            <p className="mt-1 text-sm">{politicianProfile.officeAddress}</p>
          </div>
          <div>
            <Phone className="h-5 w-5" aria-hidden="true" />
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-orange-200">
              Contact Numbers
            </p>
            <a
              href={`tel:+91${politicianProfile.primaryPhone}`}
              className="mt-1 block text-sm hover:underline"
            >
              {politicianProfile.helpline}
            </a>
          </div>
          <div>
            <Mail className="h-5 w-5" aria-hidden="true" />
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-orange-200">
              Email
            </p>
            <a
              href={`mailto:${politicianProfile.email}`}
              className="mt-1 block text-sm hover:underline"
            >
              {politicianProfile.email}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
