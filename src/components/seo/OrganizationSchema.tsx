export function OrganizationSchema() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://albrachar.dev";

  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ALBRACHAR.DEV",
    url: siteUrl,
    logo: `${siteUrl}/brand/albrachar-app-icon-512.png`,
    description:
      "Software engineering, AI systems, enterprise ERP/CRM, and digital growth agency headquartered in Gujrat, Punjab, Pakistan.",
    email: "contact@albrachar.dev",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gujrat",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    founders: [
      {
        "@type": "Person",
        name: "Muhammad Ali Abid",
        jobTitle: "Founder & Chief Executive Officer (CEO)",
      },
      {
        "@type": "Person",
        name: "Affan Tahir",
        jobTitle: "Co-Founder",
      },
      {
        "@type": "Person",
        name: "Muhammad Abdullah",
        jobTitle: "Co-Founder",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
