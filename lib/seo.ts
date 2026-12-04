export const siteUrl = "https://malangafabrice.vercel.app/";
export const personId = `${siteUrl}#fabrice-malanga`;

const personSchema = {
  "@type": "Person",
  "@id": personId,
  name: "Fabrice Malanga",
  url: siteUrl,
  jobTitle: "Développeur web et mobile indépendant",
  homeLocation: {
    "@type": "Place",
    name: "Kinshasa, République démocratique du Congo",
  },
  brand: {
    "@type": "Brand",
    name: "Lamarcreative",
  },
  email: "malangafabrice@gmail.com",
  sameAs: [
    "https://github.com/Beerus243",
    "https://www.linkedin.com/in/fabrice-malanga-80a6ba282/",
  ],
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "Flutter",
    "Dart",
    "NestJS",
    "Node.js",
    "Firebase",
    "MySQL",
    "SQL",
    "API REST",
    "Docker",
    "UI/UX design",
    "Développement web",
    "Développement mobile",
  ],
};

const websiteSchema = {
  "@type": "WebSite",
  "@id": `${siteUrl}#website`,
  url: siteUrl,
  name: "Fabrice Malanga — Lamarcreative",
  inLanguage: "fr-CD",
  publisher: { "@id": personId },
};

const profilePageSchema = {
  "@type": "ProfilePage",
  "@id": `${siteUrl}#profile`,
  url: siteUrl,
  name: "Fabrice Malanga — Développeur web et mobile à Kinshasa",
  inLanguage: "fr-CD",
  mainEntity: { "@id": personId },
};

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [websiteSchema, personSchema, profilePageSchema],
};

export const kinshasaPageStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    personSchema,
    {
      "@type": "WebPage",
      "@id": `${siteUrl}developpeur-web-kinshasa#webpage`,
      url: `${siteUrl}developpeur-web-kinshasa`,
      name: "Développeur web et mobile à Kinshasa — Fabrice Malanga",
      inLanguage: "fr-CD",
      about: { "@id": personId },
      mainEntity: { "@id": personId },
    },
  ],
};
