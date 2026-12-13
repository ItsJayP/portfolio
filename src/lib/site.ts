/**
 * Single source of truth for personal details, links and SEO defaults.
 * Edit here — every page, the sitemap, OG images and JSON-LD read from this file.
 */
export const site = {
  name: "Jaykumar Patel",
  shortName: "Jay Patel",
  role: "Full-Stack Software Engineer",
  // TODO: set to your real domain once connected in Vercel (used for canonical URLs, OG, sitemap).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaypatel.vercel.app",
  description:
    "Jay Patel is a full-stack software engineer (React, Next.js, Django REST Framework) graduating in Computer Science from the University of Saskatchewan in December 2026.",
  location: {
    city: "Saskatoon",
    region: "SK",
    country: "Canada",
    coords: "52.13°N 106.67°W",
    timeZone: "America/Regina",
  },
  // TODO: confirm availability wording.
  availability: "Open to full-time SWE roles from January 2027",
  availabilityShort: "Available Jan 2027",
  email: "jay.patel.py@gmail.com",
  socials: {
    github: "https://github.com/JPy-UwU",
    // TODO: replace with your LinkedIn profile URL.
    linkedin: "https://www.linkedin.com/in/",
  },
  education: {
    school: "University of Saskatchewan",
    degree: "B.Sc. Computer Science, Minor in Mathematics",
    graduation: "December 2026",
  },
} as const;

/** One long page: each nav item is a section on the home page, in scroll order. */
export const nav = [
  { href: "/#about", id: "about", label: "About" },
  { href: "/#work", id: "work", label: "Work" },
  { href: "/#contact", id: "contact", label: "Contact" },
] as const;
