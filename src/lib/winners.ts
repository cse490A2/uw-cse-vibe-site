// The featured final projects (Project 10), in the order the staff listed
// them. A demo video is either a file in public/winners (a compressed copy,
// with a poster frame beside it) or a player hosted elsewhere, shown in a frame.

export interface Winner {
  /** the card's anchor on /winners, and the base name of its files */
  slug: string;
  project: string;
  student: string;
  /** one line under the project name */
  tagline: string;
  /** set when the video is hosted elsewhere: the player to frame, and its own page */
  embed?: { src: string; page: string; host: string };
}

export const WINNERS: Winner[] = [
  { slug: "fida", project: "FIDA", student: "Udayan Sharma", tagline: "shop online and see the sofa in your living room" },
  { slug: "notestoplay", project: "Notestoplay", student: "Dylan Pant", tagline: "gamify your study session" },
  {
    slug: "director",
    project: "Director",
    student: "Kinza Anwar", tagline: "recreate a picture with the gear you already own",
    embed: {
      src: "https://www.canva.com/design/DAHd379yW0s/Gl5Vdd877pdvhzmPaLgnTw/watch?embed",
      page: "https://www.canva.com/design/DAHd379yW0s/Gl5Vdd877pdvhzmPaLgnTw/watch",
      host: "Canva",
    },
  },
  { slug: "plantgpt", project: "PlantGPT", student: "Daniel Mitroshkov Shaffer", tagline: "a garden planner that knows what grows in Seattle" },
  { slug: "solution-slopathon", project: "Solution Slopathon", student: "Justin Nguyen", tagline: "save UW from geese, stampedes, and a boss fight" },
  { slug: "ash-and-iron", project: "Ash & Iron", student: "John Kim", tagline: "defend your kingdom against an AI monster horde" },
  { slug: "chordlab", project: "ChordLab", student: "Lintaro Ishizuki", tagline: "create your own music" },
  { slug: "underlock", project: "Underlock", student: "William Dinh", tagline: "create the perfect puzzle" },
  { slug: "cutroom", project: "Cutroom", student: "Gavin Cai", tagline: "storyboard your film" },
];

// Files in public/ are served under the site's base path (a GitHub Pages
// subpath in production), so their URLs are built from it.
const base = (import.meta.env.BASE_URL || "/").replace(/\/?$/, "/");

export const winnerVideo = (w: Winner) => (w.embed ? undefined : `${base}winners/${w.slug}.mp4`);
export const winnerPoster = (w: Winner) => (w.embed ? undefined : `${base}winners/${w.slug}.jpg`);
