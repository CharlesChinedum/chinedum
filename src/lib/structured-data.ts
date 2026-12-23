import { LINKS, SITE } from "../data";

interface Page {
  siteUrl: string;
  url: string;
  title: string;
  description: string;
  imageUrl: string;
  portraitUrl: string;
  article?: { publishedAt: Date; keywords?: string };
}

const employer = {
  "@type": "Organization",
  name: "Keble",
  url: "https://www.keble.co/",
};

export function buildStructuredData(page: Page) {
  const personId = `${page.siteUrl}#person`;
  const websiteId = `${page.siteUrl}#website`;
  const isHome = page.url === page.siteUrl;

  const person = {
    "@type": "Person",
    "@id": personId,
    name: SITE.name,
    alternateName: ["Charles Chinedum Ugbor", "trulynedum"],
    url: page.siteUrl,
    image: page.portraitUrl,
    jobTitle: SITE.role,
    description: SITE.description,
    email: `mailto:${LINKS.email}`,
    worksFor: employer,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Nigeria, Nsukka",
    },
    address: { "@type": "PostalAddress", addressCountry: "NG" },
    knowsAbout: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Vue",
      "Astro",
      "Node.js",
      "Rust",
      "Solidity",
      "Frontend Engineering",
      "Fullstack Development",
    ],
    sameAs: [LINKS.github, LINKS.twitter, LINKS.linkedin],
  };

  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    url: page.siteUrl,
    name: SITE.name,
    description: SITE.description,
    publisher: { "@id": personId },
    inLanguage: "en",
  };

  const webPage = {
    "@type": isHome ? "ProfilePage" : "WebPage",
    "@id": `${page.url}#webpage`,
    url: page.url,
    name: page.title,
    description: page.description,
    isPartOf: { "@id": websiteId },
    ...(isHome && { mainEntity: { "@id": personId } }),
  };

  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: page.siteUrl,
      },
      { "@type": "ListItem", position: 2, name: page.title, item: page.url },
    ],
  };

  const blogPosting = page.article && {
    "@type": "BlogPosting",
    "@id": `${page.url}#article`,
    mainEntityOfPage: { "@id": `${page.url}#webpage` },
    headline: page.title,
    description: page.description,
    image: page.imageUrl,
    datePublished: page.article.publishedAt.toISOString(),
    keywords: page.article.keywords,
    author: { "@id": personId },
    publisher: { "@id": personId },
    inLanguage: "en",
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      website,
      webPage,
      ...(isHome ? [] : [breadcrumbs]),
      ...(blogPosting ? [blogPosting] : []),
    ],
  };
}
