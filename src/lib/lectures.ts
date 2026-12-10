// Posted lectures, in order. The lectures page, the home page schedule, and
// the "This week" card all read from here, so a slides link changes in one place.

export interface Lecture {
  id: string; // "L01"
  title: string;
  summary: string;
  slides: string;
}

export const LECTURES: Lecture[] = [
  {
    id: "L01",
    title: "Intro + Prompt to App",
    summary:
      "Introduce the class, build your first end-to-end app, and examine how to steer and verify AI-assisted code.",
    slides:
      "https://docs.google.com/presentation/d/16ZMX6pdsYZ4Lg6H6id4uk08q6Jz5oo-FVB5WdPdLT7M/edit",
  },
  {
    id: "L02",
    title: "Coding on a Budget",
    summary:
      "Model choice as a hiring decision: capability, task fit, and total cost. The prompt-run-refine loop, practiced by hand.",
    slides:
      "https://docs.google.com/presentation/d/1iqTGRGrUnFfsmgqyFlBxS3rGX_II0UFEgVDaK0CHSVs/edit?slide=id.L02Bs00#slide=id.L02Bs00",
  },
  {
    id: "L03",
    title: "The Agent Harness",
    summary:
      "What turns a model into a coding agent: the loop, the tools, and the guardrails that make up the harness around it.",
    slides:
      "https://docs.google.com/presentation/d/1R2ktSuYlbWvSdiywPtwbfkMC26c0Ryu2lmHPlaTiYf0/edit?slide=id.F03s00#slide=id.F03s00",
  },
  {
    id: "L04",
    title: "Agent Steering",
    summary:
      "How to steer a coding agent: specs and checks it can run, plan mode, interrupting and rewinding, AGENTS.md, and skills.",
    slides:
      "https://docs.google.com/presentation/d/1q5D2FhbnWFfdcClw-giTbza4x0KNwpHFhFg1qgPWM-Y/edit?slide=id.F04s00#slide=id.F04s00",
  },
  {
    id: "L05",
    title: "MCP and Security",
    summary:
      "How MCP turns any app, from Blender to a robot, into a tool your agent can call, and how to keep it safe: permissions, hooks, the lethal trifecta, and sandboxes.",
    slides:
      "https://docs.google.com/presentation/d/1reJnpabQDyxkcu91-zWb1pDlSFMQ5shTBj_5BiKy2F0/edit?slide=id.F07s01#slide=id.F07s01",
  },
  {
    id: "L06",
    title: "Fixing Code You Did Not Write",
    summary:
      "Fixing a real bug in a large open-source codebase you have never read: trace it with git history, write a failing test first, get a second opinion, search for the same bug elsewhere, and ship it as a pull request.",
    slides:
      "https://docs.google.com/presentation/d/1BsiSUmECVIklUwcklWO-0Ly0o488_SlU7fX6vStuPLo/edit?slide=id.F05s01#slide=id.F05s01",
  },
  {
    id: "L07",
    title: "Multi-Agent Orchestration",
    summary:
      "When a team of agents beats one: spawning for speed, cost, reliability, focus, and security; supervisor, fan-out, and swarm patterns; and when the extra coordination is not worth it.",
    slides:
      "https://docs.google.com/presentation/d/1479Nxjzq84u_sWKx-Ip_NR3kgnYAHseNRgEw7YeGS5o/edit?slide=id.F06s01#slide=id.F06s01",
  },
  {
    id: "L08",
    title: "Decision Models and Routing",
    summary:
      "Decision models that score a fixed set of options instead of writing text, and how to use one to route: let a cheap model answer first, check its reply, and escalate to a stronger model only when the check fails.",
    slides:
      "https://docs.google.com/presentation/d/1m1NY0CURKyNlRfePIflkeXrpmjXu0Q3UOooiV0kP1Xg/edit?slide=id.F08s01#slide=id.F08s01",
  },
  {
    id: "L09",
    title: "Evals and Hill Climbing",
    summary:
      "How to know whether an agent is any good: an eval is fixed tasks, a grader, and a number. Where the tasks come from, which grader fits which question, and how to hill climb the score one change at a time while keeping tests the loop never sees.",
    slides:
      "https://docs.google.com/presentation/d/1YX5PmcAC--B9xRNyDqFh04Ntc2J-eNbmp6tbJlnzx8Y/edit?slide=id.F09s01#slide=id.F09s01",
  },
  {
    id: "L10",
    title: "What Comes Next",
    summary:
      "Most of what this course covered is less than a year old, so what will building software look like in December 2027? The class places its own bets, compares them with forecasters' predictions on task length, cost, and how much engineering AI takes over, and weighs which futures are exciting and which are worrying.",
    slides:
      "https://docs.google.com/presentation/d/1UJWtVDnzNjOTBcMT7c4yP2zWgoMNl9MkV3C_2trEyOM/edit?slide=id.F10s01#slide=id.F10s01",
  },
];

export function lecture(id: string): Lecture | undefined {
  return LECTURES.find((l) => l.id === id);
}
