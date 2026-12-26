export const profile = {
  name: "Amzal Foumi",
  title:
    // "SWE Undergrad @ SLIIT | Full-Stack Engineer | Cloud Dev and AI Enthusiast | AIESECer | Royalist",
    "Engineering Intern @ London Stock Exchange Group (LSEG) | Software Engineering across FinTech, Cloud & Agentic AI | 2x AWS Certified",

  // Site-only headline (Hero/Footer). Kept separate from `title` so CV/PDF exports are unaffected.
  siteHeadline:
    "Engineering Intern @ London Stock Exchange Group (LSEG) | Software Engineering across FinTech, Cloud & Agentic AI | 2x AWS Certified",
  location: "Colombo, Western Province, Sri Lanka",
  email: "mohamedamzal6@gmail.com",
  phone: "+94 70 158 8018",
  portfolioUrl: "https://amzal-portfolio.vercel.app/",
  // Canonical base URL for SEO (metadata, sitemap, robots, JSON-LD). No trailing slash.
  // Single source of truth — change this one line when moving to a custom domain (amzalfoumi.com).
  siteUrl: "https://amzal-portfolio.vercel.app",
  githubUrl: "https://github.com/AmzalFoumi",
  linkedinUrl: "https://www.linkedin.com/in/amzalfoumi",
  techStacks: [
    {
      label: "Languages",
      items: ["Java", "C++", "Python", "TypeScript", "JavaScript", "Kotlin"],
    },
    {
      label: "Frameworks & Libraries",
      items: [
        "React",
        "Next.js",
        "Node.js",
        "Express.js",
        "Nest.js",
        "FastAPI",
      ],
    },
    {
      label: "AI & Agents",
      items: [
        "Prompt Engineering",
        "AI Agents",
        "MCP",
        "Gemini API",
        "Vercel AI SDK",
        "Retrieval Augmented Generation (RAG)",
      ],
    },
    {
      label: "Databases",
      items: ["PostgreSQL", "MySQL", "MongoDB"],
    },
    {
      label: "Platforms & Services",
      items: ["Supabase", "Payload CMS", "Clerk", "ThunderID"],
    },
    {
      label: "Cloud & DevOps",
      items: [
        "Amazon Web Services",
        "Azure",
        "Docker",
        "Kubernetes",
        "Terraform",
        "ArgoCD",
        "GitHub Actions",
        "Linux",
      ],
    },
    {
      label: "Architectures",
      // "Ports & Adapters" was removed here deliberately — do NOT re-add it
      // unless explicitly asked to.
      //
      // agentic-erp only implements the driving half of the pattern: services/
      // is the inbound port and the FastAPI and MCP adapters call through it,
      // with the boundary enforced by import-linter. There is no outbound port
      // — services/ imports SQLAlchemy and the ORM models directly, and the
      // import-linter `forbidden_modules` list covers web frameworks but not
      // sqlalchemy, so the coupling is a deliberate choice rather than an
      // oversight. Claiming the full pattern would overstate it.
      //
      // Re-add once a driven-side port exists (e.g. a repository protocol in
      // core/ that the persistence layer implements).
      items: [
        "Domain Driven Design (Modular Monoliths)",
        "MVC Architecture",
        "Microservices",
      ],
    },
  ],
  summary: [
    "I am an Engineering Intern at the London Stock Exchange Group (LSEG) and a final-year Software Engineering undergraduate at SLIIT, with a GPA of 3.97, ranking in the top 1% of my batch. I am also 2x AWS Certified. I focus on Software Engineering, Cloud, DevOps and Agentic AI, and I lead technical teams as a volunteer at AIESEC in Sri Lanka.",
  ],
  // Shown in the About section and on the ATS CV.
  honors: [
    "Top 10 Finalist from 700+ applicants - Ascentic AI Launch Pad 2026",
    "Most Outstanding Event of the Year - Benchmark 3.0",
    "Dean's List",
    "Best International Relations and Matching Leader - iGT",
  ],
};
