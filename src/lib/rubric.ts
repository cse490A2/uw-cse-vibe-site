// A handout may end with a Rubric section: a heading "Rubric" and one table
// of criterion, points and what passes. The site shows that section on its
// own page (/projects/PNN/rubric) and leaves it out of the handout page.

export interface RubricRow {
  name: string;
  points: number;
  /** the sentence the row is graded on */
  lead: string;
  /** what a grader looks for, one sentence each */
  parts: string[];
}

export interface Rubric {
  rows: RubricRow[];
  total: number;
  /** text of the section that is not the table (a note under it) */
  notes: string;
}

const HEADING = /^(?:#{1,6}\s+)?\**Rubric\**:?\s*$/m;

/** The handout without its Rubric section, and that section's Markdown. */
export function splitRubric(md: string): { body: string; rubric: string } {
  const m = HEADING.exec(md);
  if (!m) return { body: md, rubric: "" };
  const rest = md.slice(m.index + m[0].length);
  if (!/^\s*\|.*\|\s*$/m.test(rest)) return { body: md, rubric: "" };
  return { body: md.slice(0, m.index).trimEnd() + "\n", rubric: rest.trim() };
}

const plain = (s: string) =>
  s
    .replace(/\\(.)/g, "$1")
    .replace(/\*\*|__/g, "")
    .trim();

function sentences(text: string): string[] {
  return (text.match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)/g) ?? [text])
    .map((s) => s.trim())
    .filter(Boolean);
}

export function parseRubric(section: string): Rubric | undefined {
  const rows: RubricRow[] = [];
  const notes: string[] = [];
  let total = 0;
  let stated: number | undefined;
  for (const line of section.split("\n")) {
    if (!/^\s*\|.*\|\s*$/.test(line)) {
      if (line.trim()) notes.push(line.trim());
      continue;
    }
    const cells = line
      .trim()
      .replace(/^\||\|$/g, "")
      .split(/(?<!\\)\|/)
      .map(plain);
    if (cells.length < 2 || /^:?-{2,}/.test(cells[0] ?? "")) continue;
    const points = Number(cells[1]);
    if (!Number.isFinite(points) || cells[1] === "") continue; // the header row
    const name = cells[0] ?? "";
    if (/^total$/i.test(name)) {
      stated = points;
      continue;
    }
    const [lead = "", ...parts] = sentences(cells.slice(2).join(" "));
    rows.push({ name, points, lead, parts });
    total += points;
  }
  if (!rows.length) return undefined;
  return { rows, total: stated ?? total, notes: notes.join("\n\n") };
}
