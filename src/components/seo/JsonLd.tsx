import { site } from "@/lib/site";

/**
 * Person + WebSite structured data (schema.org). Helps search engines connect
 * "Jay Patel" to this site, your GitHub/LinkedIn and your school.
 * `<` is escaped so content can never break out of the script tag.
 */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        alternateName: site.shortName,
        url: site.url,
        email: `mailto:${site.email}`,
        jobTitle: site.role,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.city,
          addressRegion: site.location.region,
          addressCountry: "CA",
        },
        alumniOf: { "@type": "CollegeOrUniversity", name: site.education.school },
        knowsAbout: ["React", "Next.js", "TypeScript", "Django REST Framework", "Python", "Full-stack web development"],
        sameAs: [site.socials.github, site.socials.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: `${site.shortName} — Portfolio`,
        publisher: { "@id": `${site.url}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
