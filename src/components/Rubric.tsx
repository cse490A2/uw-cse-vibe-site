import { Check } from "lucide-react";

import type { Rubric as RubricData } from "@/lib/rubric";

/** A project's rubric: one card per criterion, its points beside its name,
 *  the graded sentence, then what a grader looks for. */
export function Rubric({ rubric }: { rubric: RubricData }) {
  return (
    <section aria-label="Rubric">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
        {rubric.rows.length} criteria · {rubric.total} points · each one is pass or fail
      </p>
      <ol className="mt-6 space-y-5">
        {rubric.rows.map((r) => (
          <li key={r.name} className="border-2 border-ink bg-card shadow-hard-sm">
            <div className="flex items-start justify-between gap-4 border-b-2 border-ink bg-secondary px-4 py-3">
              <h2 className="text-lg font-bold leading-snug">{r.name}</h2>
              <p className="shrink-0 border-2 border-ink bg-primary px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-primary-foreground">
                {r.points} <span aria-hidden="true">pts</span>
                <span className="sr-only">points</span>
              </p>
            </div>
            <div className="px-4 py-4">
              <p className="font-medium leading-relaxed">{r.lead}</p>
              {r.parts.length > 0 && (
                <ul className="mt-3 space-y-2">
                  {r.parts.map((p) => (
                    <li key={p} className="flex gap-2.5 leading-relaxed text-muted-foreground">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-6 flex items-center justify-between border-2 border-ink bg-ink px-4 py-3 font-mono text-sm font-bold uppercase tracking-widest text-background shadow-hard-sm">
        <span>Total</span>
        <span>{rubric.total} points</span>
      </p>
      {rubric.notes && <p className="mt-6 leading-relaxed text-muted-foreground">{rubric.notes}</p>}
    </section>
  );
}
