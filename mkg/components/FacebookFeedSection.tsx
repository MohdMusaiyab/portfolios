import { ExternalLink } from "lucide-react";
import { facebookPosts, politicianProfile } from "@/data/profile";

export default function FacebookFeedSection() {
  return (
    <section
      id="facebook-updates"
      className="border-b border-stone-300/80 bg-[#F9F7F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 border-b border-stone-300 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A4A17]">
              Field &amp; Social Updates
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Recent Facebook Updates
            </h2>
          </div>

          <a
            href={politicianProfile.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start border border-stone-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-stone-900 transition hover:bg-stone-900 hover:text-white sm:self-auto"
          >
            Facebook Page
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {facebookPosts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between border border-stone-300 bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-500">
                  <span className="text-[#9A4A17]">{post.category}</span>
                  <span>{post.date}</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-stone-700">
                  {post.content}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-stone-200 pt-4 text-xs text-stone-500">
                <span>
                  {post.likes} likes • {post.comments} comments
                </span>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold uppercase tracking-wider text-stone-900 underline underline-offset-4 hover:text-[#9A4A17]"
                >
                  Read Post
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
