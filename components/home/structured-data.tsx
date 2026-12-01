import { CLINIC, DOCTOR, SEO, SERVICES, SITE_URL } from "@/lib/constants/home";

export function StructuredData() {
  const { addressParts } = CLINIC;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: DOCTOR.name,
    description: SEO.description,
    url: SITE_URL,
    telephone: CLINIC.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: addressParts.street,
      addressLocality: addressParts.city,
      addressRegion: addressParts.region,
      postalCode: addressParts.postalCode,
      addressCountry: addressParts.country,
    },
    openingHours: CLINIC.openingHours,
    availableService: SERVICES.map((s) => ({ "@type": "MedicalProcedure", name: s.title, description: s.description })),
    knowsLanguage: DOCTOR.languages,
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
  );
}
