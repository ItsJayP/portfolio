export type Role = {
  org: string;
  title: string;
  period: string;
  location?: string;
  points: string[];
};

export const experience: Role[] = [
  {
    org: "CanAI Garage",
    title: "Full-Stack Developer Intern · CSPIP",
    period: "Sep 2025 — Aug 2026",
    location: "Government of Canada AI innovation hub",
    points: [
      "Built and shipped production features across React (Vite & Next.js) front ends and Django REST Framework APIs.",
      // TODO: replace with 1–2 concrete, quantified outcomes (users served, latency cut, features shipped, test coverage).
      "Worked inside a government delivery environment: code review, security-conscious design and accessibility requirements.",
    ],
  },
  {
    org: "The Home Depot",
    title: "Sales Associate",
    // TODO: confirm end date.
    period: "Nov 2022 — 2025",
    location: "Saskatoon, SK",
    points: [
      "Matched customers to the right product from a catalogue of dozens of options — translating vague needs into concrete specs.",
      "Kept a working knowledge of live inventory to answer questions fast or find the next-best alternative.",
    ],
  },
];

// TODO: prune or extend — only list what you'd be happy to be quizzed on in an interview.
export const stack: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "Next.js", "Vite", "TypeScript", "Tailwind CSS", "GSAP"] },
  { group: "Backend", items: ["Django REST Framework", "Python", "Node.js", "REST API design", "Prisma"] },
  { group: "Data", items: ["MySQL", "MongoDB", "SQL"] },
  { group: "Ship", items: ["Git", "Docker", "Vercel", "Stripe", "Auth (Clerk)"] },
  { group: "Also fluent", items: ["Java", "JavaScript", "HTML & CSS", "OpenAI API"] },
];
