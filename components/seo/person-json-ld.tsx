import { certifications } from "@/content/certifications";
import { siteConfig } from "@/lib/site-config";

// Static content only, sourced from siteConfig -- no user or API input
// ever reaches this dangerouslySetInnerHTML.
export function PersonJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.author,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    jobTitle: "Senior DevOps & Cloud Engineer",
    email: siteConfig.email,
    hasCredential: certifications.items.map((item) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certification",
      name: `${item.issuer} Certified: ${item.name} (${item.code})`,
      url: item.url,
      recognizedBy: { "@type": "Organization", name: item.issuer },
    })),
    address: {
      "@type": "PostalAddress",
      ...siteConfig.location,
    },
    sameAs: [
      siteConfig.socials.github,
      siteConfig.socials.linkedin,
      siteConfig.socials.x,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
