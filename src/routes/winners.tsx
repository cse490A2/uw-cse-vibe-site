import { createFileRoute, Link } from "@tanstack/react-router";
import type { SyntheticEvent } from "react";
import { CourseLayout, NewTab } from "@/components/course-shell";
import { WINNERS, winnerPoster, winnerVideo, type Winner } from "@/lib/winners";

export const Route = createFileRoute("/winners")({
  head: () => ({
    meta: [
      { title: "Final Project Winners | UW CSE 490 A2 Vibe Coding" },
      {
        name: "description",
        content:
          "The featured final projects from UW CSE 490 A2 Vibe Coding, Autumn 2026, each with its demo video.",
      },
      { property: "og:title", content: "Final Project Winners | UW CSE 490 A2 Vibe Coding" },
      {
        property: "og:description",
        content: "Watch the demo videos of the featured final projects from Vibe Coding.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Winners,
});

// One video at a time: starting one pauses the others on the page.
function pauseOthers(e: SyntheticEvent<HTMLVideoElement>) {
  for (const v of document.querySelectorAll("video")) {
    if (v !== e.currentTarget) v.pause();
  }
}

function WinnerCard({ w }: { w: Winner }) {
  const video = winnerVideo(w);
  return (
    <li
      id={w.slug}
      className="scroll-mt-6 border-2 border-ink bg-card shadow-hard target:shadow-[6px_6px_0_0_var(--gold)]"
    >
      <div className="aspect-video border-b-2 border-ink bg-ink">
        {w.embed ? (
          <iframe
            src={w.embed.src}
            title={`${w.project} demo video, by ${w.student}`}
            loading="lazy"
            allow="fullscreen"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <video
            src={video}
            poster={winnerPoster(w)}
            controls
            playsInline
            preload="none"
            onPlay={pauseOthers}
            aria-label={`${w.project} demo video, by ${w.student}`}
            className="h-full w-full object-contain"
          />
        )}
      </div>
      <div className="p-5">
        <h2 className="font-display text-2xl font-bold uppercase tracking-tight">{w.project}</h2>
        <p className="mt-1 font-mono text-sm text-muted-foreground">{w.student}</p>
        <p className="mt-3 text-base font-medium leading-snug">{w.tagline}</p>
        {w.embed && (
          <a
            href={w.embed.page}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block font-mono text-xs font-bold uppercase tracking-widest text-primary underline underline-offset-4 hover:no-underline"
          >
            Watch on {w.embed.host}
            <NewTab />
          </a>
        )}
      </div>
    </li>
  );
}

function Winners() {
  return (
    <CourseLayout>
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <section
          aria-labelledby="winners-heading"
          className="border-b-2 border-ink bg-ink text-on-dark"
        >
          <div className="mx-auto max-w-6xl px-6 py-12">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-bold uppercase tracking-widest"
            >
              <Link to="/" className="text-gold hover:underline">
                Vibe Coding
              </Link>
              <span aria-hidden="true" className="text-on-dark/60">
                /
              </span>
              <span aria-current="page">Winners</span>
            </nav>
            <p className="mt-6 inline-block border-2 border-on-dark bg-gold px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-ink">
              Final project · Autumn 2026
            </p>
            <h1
              id="winners-heading"
              className="mt-6 font-display text-5xl font-bold uppercase tracking-tighter sm:text-7xl"
            >
              The <span className="text-gold">Winners</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed">
              The featured final projects from this quarter. Press play on any of them to watch its
              demo.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-6 py-12">
          <ul className="grid gap-8 md:grid-cols-2">
            {WINNERS.map((w) => (
              <WinnerCard key={w.slug} w={w} />
            ))}
          </ul>
        </div>
      </main>
    </CourseLayout>
  );
}
