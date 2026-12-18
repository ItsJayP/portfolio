export type Role = {
  org: string;
  title: string;
  period: string;
  location?: string;
  points: string[];
};

export const experience: Role[] = [
  {
    org: "CanAI Garage - Government of Canada AI innovation hub",
    title: "Full-Stack Developer Intern",
    period: "Sep 2025 — Aug 2026",
    location: "Saskatoon, SK",
    points: [
      "Built and shipped production features across React (Vite & Next.js) front ends and Django REST Framework APIs.",
      // TODO: name what the dashboards tracked and who used them, if you're cleared to share it.
      "Turned raw data into Power BI dashboards and reports, doing the data analysis behind them so teams could act on the numbers.",
      // TODO: add the process you automated and the time it saved (e.g. "cut a weekly manual report from 2 hours to 0").
      "Automated repetitive workflows with Power Automate, connecting the tools teams already used.",
      "Worked inside a government delivery environment: code review, security-conscious design and accessibility requirements.",
    ],
  },
  {
    org: "The Home Depot",
    title: "Sales Associate",
    period: "Nov 2022 — Current",
    location: "Saskatoon, SK",
    points: [
      "Matched customers to the right product from a catalogue of dozens of options — translating vague needs into concrete specs.",
      "Kept a working knowledge of live inventory to answer questions fast or find the next-best alternative.",
    ],
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "Next.js", "Vite", "TypeScript", "Tailwind CSS", "GSAP"] },
  { group: "Backend", items: ["Django REST Framework", "Python", "Node.js", "REST API design", "Prisma"] },
  { group: "Data", items: ["SQL", "MySQL", "MongoDB", "Power BI", "Data analytics"] },
  { group: "Automation", items: ["Power Automate"] },
  { group: "Ship", items: ["Git", "Docker", "Vercel", "Stripe", "Auth"] },
  { group: "Also fluent", items: ["Java", "JavaScript", "HTML & CSS", "OpenAI API"] },
];
