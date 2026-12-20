import { Link } from "@tanstack/react-router";
import { WINNERS, winnerPoster, type Winner } from "@/lib/winners";

function Tile({ w, hidden }: { w: Winner; hidden?: boolean }) {
  const poster = winnerPoster(w);
  return (
    // each tile carries its own side margins, so half the row is exactly one copy
    <li
      className={`mx-2 w-56 shrink-0 sm:w-64 ${hidden ? "motion-reduce:hidden" : ""}`}
      aria-hidden={hidden || undefined}
    >
      <Link
        to="/winners"
        hash={w.slug}
        tabIndex={hidden ? -1 : undefined}
        className="group block border-2 border-on-dark bg-ink transition-transform hover:-translate-y-1 focus-visible:-translate-y-1"
      >
        {poster ? (
          <img
            src={poster}
            alt=""
            loading="lazy"
            className="aspect-video w-full border-b-2 border-on-dark object-cover object-top"
          />
        ) : (
          // a video hosted elsewhere has no frame to show: its name stands in
          <span className="flex aspect-video w-full items-center justify-center border-b-2 border-on-dark bg-primary font-display text-3xl font-bold uppercase tracking-tighter text-gold">
            {w.project}
          </span>
        )}
        <span className="block px-3 py-2">
          <span className="block truncate font-display text-base font-bold uppercase tracking-tight group-hover:text-gold">
            {w.project}
          </span>
          <span className="block truncate font-mono text-xs text-on-dark/70">{w.student}</span>
        </span>
      </Link>
    </li>
  );
}

/** A sliding row of the winners' thumbnails; each opens its video on /winners. */
export function WinnersReel() {
  return (
    <div className="reel overflow-hidden border-t-2 border-on-dark/30 py-6 motion-reduce:overflow-x-auto">
      <ul aria-label="Featured final projects" className="reel-track flex w-max">
        {WINNERS.map((w) => (
          <Tile key={w.slug} w={w} />
        ))}
        {/* the second copy only fills the loop: hidden from readers, and not shown without motion */}
        {WINNERS.map((w) => (
          <Tile key={`again-${w.slug}`} w={w} hidden />
        ))}
      </ul>
    </div>
  );
}
