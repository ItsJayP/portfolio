/**
 * Project metadata. The long-form case study for each slug lives in
 * src/content/work/<slug>.mdx — add a project by adding an entry here + an MDX file.
 */
export type Project = {
  slug: string;
  title: string;
  /** One line, used on cards and in meta descriptions. */
  summary: string;
  year: string;
  role: string;
  category: string;
  stack: string[];
  links: { live?: string; repo?: string };
  /** Screenshot in /public. `null` renders the typographic cover (for NDA / internal work). */
  cover: { src: string; alt: string } | null;
};

export const projects: Project[] = [
  {
    slug: "canai-garage",
    title: "CanAI Garage",
    summary:
      "Full-stack engineering and data work at a Government of Canada AI hub — React on Django REST APIs, Power BI analytics and Power Automate workflows.",
    year: "2025–26",
    role: "Full-Stack Developer Intern",
    category: "Internship · Government AI",
    stack: ["React", "Next.js", "Vite", "TypeScript", "Django REST Framework", "Python", "Power BI", "Power Automate"],
    links: {},
    cover: null,
  },
  {
    slug: "learning-hub",
    title: "Learning Hub",
    summary:
      "A course platform with video lessons, payments, progress tracking and AI-generated quizzes — one Next.js app, one relational model.",
    year: "2023",
    role: "Solo — design, full-stack, deployment",
    category: "EdTech · Full-stack",
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "Stripe", "Mux", "OpenAI", "Clerk"],
    links: {
      live: "https://next-learning-hub.vercel.app/",
      repo: "https://github.com/JPy-UwU/LearningHub",
    },
    cover: {
      src: "/work/learninghub.png",
      alt: "Learning Hub landing page: headline 'Start Learning With Unique Courses' above a row of testimonial cards.",
    },
  },
  {
    slug: "genius",
    title: "Genius",
    summary:
      "A subscription SaaS bundling five generative-AI tools behind auth, usage limits and Stripe billing.",
    year: "2023",
    role: "Solo — full-stack",
    category: "SaaS · Generative AI",
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "Stripe", "OpenAI", "Replicate", "Clerk"],
    links: {
      live: "https://genius-one-pearl.vercel.app/",
      repo: "https://github.com/JPy-UwU/genius",
    },
    cover: {
      src: "/work/genius.png",
      alt: "Genius landing page on a dark background: headline 'The Best AI Tool for Photo Generation' with a gradient call-to-action button.",
    },
  },
  {
    slug: "teevibe",
    title: "TeeVibe",
    summary:
      "A 3D t-shirt customizer in the browser: pick a colour, upload a logo or generate one with AI, and see it on a live 3D model.",
    year: "2023",
    role: "Solo — front-end",
    category: "Interactive 3D · AI",
    stack: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    links: {
      live: "https://tee-vibe.vercel.app/",
      repo: "https://github.com/JPy-UwU/TeeVibe",
    },
    cover: {
      src: "/work/teevibe.png",
      alt: "TeeVibe landing page: the headline 'Let's do it.' beside a 3D-rendered yellow t-shirt printed with the TeeVibe logo.",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
