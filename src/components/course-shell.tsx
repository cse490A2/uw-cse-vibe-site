import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

const navLink =
  "font-mono text-xs font-bold uppercase tracking-widest text-foreground transition-colors hover:text-primary";

// A link that opens in a new tab: the arrow is for the eye, the words for
// screen readers and agents.
export function NewTab({ arrow = true }: { arrow?: boolean }) {
  return (
    <>
      {arrow && <span aria-hidden="true"> ↗</span>}
      <span className="sr-only"> (opens in a new tab)</span>
    </>
  );
}

const navLinkActive =
  "font-mono text-xs font-bold uppercase tracking-widest text-primary underline underline-offset-4";

export function CourseHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hash = useRouterState({ select: (s) => s.location.hash });

  const onHome = pathname === "/";
  const isAbout = onHome && !hash;
  const isSchedule = onHome && hash === "syllabus";
  const isStaff = onHome && hash === "team";
  const isLectures = pathname === "/lectures";
  const isProjects = pathname.startsWith("/projects");
  const isWinners = pathname === "/winners";

  return (
    <header className="border-b-2 border-ink bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-start gap-4 px-6 py-3">
        <nav aria-label="Course navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link to="/" className={isAbout ? navLinkActive : navLink} aria-current={isAbout ? "page" : undefined}>About</Link>
          <Link to="/" hash="syllabus" className={isSchedule ? navLinkActive : navLink} aria-current={isSchedule ? "page" : undefined}>Schedule</Link>
          <Link to="/lectures" className={isLectures ? navLinkActive : navLink} aria-current={isLectures ? "page" : undefined}>Lectures</Link>
          <Link to="/projects" className={isProjects ? navLinkActive : navLink} aria-current={isProjects ? "page" : undefined}>Projects</Link>
          <Link to="/" hash="team" className={isStaff ? navLinkActive : navLink} aria-current={isStaff ? "page" : undefined}>Staff</Link>
          <a href="https://canvas.uw.edu/courses/1916846" target="_blank" rel="noreferrer" className={navLink}>Canvas<NewTab arrow={false} /></a>
          <a href="https://edstem.org/us/courses/107539/discussion" target="_blank" rel="noreferrer" className={navLink}>Ed<NewTab arrow={false} /></a>
          <Link
            to="/winners"
            aria-current={isWinners ? "page" : undefined}
            className="border-2 border-ink bg-gold px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-ink shadow-hard-sm transition-transform hover:-translate-y-0.5"
          >
            Final project winners
          </Link>
        </nav>
      </div>
    </header>
  );
}

const tas = [
  { name: "Vinamra Agarwal", email: "vinamra1@cs.washington.edu" },
  { name: "Ella Cao", email: "ellacao@cs.washington.edu" },
  { name: "Prabhgun Basi", email: "basip@cs.washington.edu" },
  { name: "Arian Shamaei", email: "ashama@uw.edu" },
  { name: "Aditya Kumar", email: "adikum26@cs.washington.edu" },
];

export function CourseFooter() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onHome = pathname === "/";

  return (
    <footer className="border-t-2 border-ink bg-paper">
      {onHome && (
        <section id="team" aria-labelledby="team-heading" className="mx-auto max-w-6xl px-6 py-16">
          <p className="inline-block border-2 border-ink bg-card px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-widest shadow-hard-sm">
            Staff
          </p>
          <h2 id="team-heading" className="mt-4 font-display text-3xl font-bold uppercase tracking-tighter sm:text-4xl">
            The team
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Post questions about the course and projects on{" "}
            <a
              href="https://edstem.org/us/courses/107539/discussion"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-primary underline underline-offset-4 hover:no-underline"
            >
              Ed
              <NewTab arrow={false} />
            </a>
            . To reach the whole staff at once, email the TA mailing list. Use the list below to
            contact the staff directly.
          </p>
          <div className="mt-8 border-2 border-ink bg-card shadow-hard">
            <div className="border-b-2 border-ink bg-secondary px-5 py-3">
              <span className="font-bold">cse490a2-ta — TA mailing list</span>
              <a
                href="mailto:cse490a2-ta@cs.washington.edu"
                className="mt-1 block font-mono text-sm text-primary underline underline-offset-4 hover:no-underline"
              >
                cse490a2-ta@cs.washington.edu
              </a>
              <a
                href="https://mailman.cs.washington.edu/mailman/listinfo/cse490a2-ta"
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block font-mono text-xs uppercase tracking-widest text-muted-foreground underline underline-offset-4 hover:no-underline"
              >
                List info
                <NewTab />
              </a>
            </div>
            <div className="border-b-2 border-ink px-5 py-3">
              <span className="font-bold">Steve Seitz — Professor</span>
              <a
                href="mailto:seitz@cs.washington.edu"
                className="mt-1 block font-mono text-sm text-primary underline underline-offset-4 hover:no-underline"
              >
                seitz@cs.washington.edu
              </a>
            </div>
            <ul className="divide-y-2 divide-ink">
              {tas.map((ta) => (
                <li key={ta.email} className="px-5 py-3">
                  <span className="font-bold">{ta.name} — TA</span>
                  <a
                    href={`mailto:${ta.email}`}
                    className="mt-1 block font-mono text-sm text-primary underline underline-offset-4 hover:no-underline"
                  >
                    {ta.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <div className="border-t-2 border-ink">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
          <span>University of Washington · CSE 490 A2</span>
          <span>Autumn 2026</span>
        </div>
      </div>
    </footer>
  );
}

export function CourseLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink selection:bg-primary selection:text-primary-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 border-2 border-ink bg-gold px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-ink shadow-hard-sm"
      >
        Skip to main content
      </a>
      <CourseHeader />
      {children}
      <CourseFooter />
    </div>
  );
}
