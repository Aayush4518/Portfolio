const personStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aayush Singh",
  url: "https://aayushdevfolio.vercel.app",
  jobTitle: "Software Developer",
  description:
    "Software developer building modern web applications and cloud-powered systems.",
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Web Development",
    "Frontend Development",
    "Backend Development",
    "REST APIs",
    "OAuth Authentication",
    "Redis",
    "Database Management",
    "Cloud Computing",
    "Distributed Systems",
    "System Design",
    "Docker",
    "Kubernetes",
    "Software Testing",
    "Playwright",
    "End-to-End Testing",
    "Prisma",
    "Object-Relational Mapping (ORM)",

  ],
  sameAs: [
    "https://github.com/Aayush4518",
    "https://linkedin.com/in/aayush-singh-766a77290/",
  ],
};

export default function JsonLd() {
  const serializedData = JSON.stringify(personStructuredData).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializedData }}
    />
  );
}
