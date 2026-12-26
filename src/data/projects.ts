import type { Project } from "@/types";

// Number of tags to show on project cards (homepage)
export const PROJECT_CARD_TAG_LIMIT = 4;

// CV visibility flags (per project): `showInAtsCv: false` hides a project from the
// generated ATS PDF (CvAtsDynamic.tsx). `showInStyledCv: false` is honored only
// once the styled CV becomes data-driven — CvStyledStatic.tsx is currently hardcoded
// and ignores it. Omitting a flag means the project is shown.
//
// `atsCvUrlPreference` / `styledCvUrlPreference` (per project): "live" | "repo" | "none",
// independently choosing which URL (if any) is shown next to the project on each CV.
// Defaults to "live" when omitted.

// [PLACEHOLDER] Replace all project entries with your real projects
export const projects: Project[] = [
  {
    slug: "agentic-erp",
    title: "AIsle",
    shortDescription:
      "A supermarket inventory ERP where the business logic is written once and served through two front doors: a FastAPI HTTP API for the Next.js manager UI, and an MCP server exposing the same operations as tools an AI agent can call. Top 10 finalist from 700+ applicants at the Ascentic AI Launch Pad 2026.",
    fullDescription:
      "AIsle is an inventory and purchasing system for small supermarkets, built around one idea: write the business logic once and reuse it everywhere. It has two front doors. A FastAPI HTTP API serves the Next.js manager UI, and an MCP server offers the same operations as tools an AI agent can call.\n\nThe separation is enforced by tools, not by good intentions. A service function is a plain Python function; FastAPI wraps it in a route and MCP wraps it in a tool, and neither framework owns the logic. Automated import-linter rules stop the service layer from importing web or agent code, and the TypeScript client is generated from the OpenAPI schema, with a check that catches drift from the backend.\n\nThe AI agent is a separate Python service built with Pydantic AI and Google models. It reaches the ERP only through the MCP server, like any other agent would. Replies stream live into a chat panel, and the agent stops and asks for approval before it changes any data.\n\nPeople and agents both have real identities. Sign-in runs on ThunderID, an open-source identity server started by Choreo Labs (formerly WSO2). When the agent acts for someone, it exchanges their token for a narrower one (OAuth 2.0 Token Exchange, RFC 8693), so it can never do more than that person is allowed to do. The MCP server checks that each token was issued for it and refuses requests without one.\n\nBeyond products and stock, the codebase covers stock batches with expiry dates, spoilage, suppliers, purchase orders, delivery checks and an approval queue for changes the agent proposes. More than 350 automated tests cover the services, both front doors and the agent.\n\nThe whole system also runs as 'AIsle in a box': one Docker Compose command starts the website, API, MCP server, agent and login server on a single machine. Built with Python, FastAPI, SQLAlchemy and Alembic over Postgres on Supabase, with Next.js 16, React 19, Tailwind CSS v4 and shadcn/ui on the frontend.\n\nAIsle was a Top 10 finalist from 700+ applicants at the Ascentic AI Launch Pad 2026, and I demonstrated it live at TRACE, Sri Lanka.",
    tags: [
      "Python",
      "FastAPI",
      "MCP",
      "AI Agents",
      "ThunderID",
      // "SQLAlchemy",
      // "Alembic",
      "PostgreSQL",
      "Supabase",
      "Next.js",
      "TypeScript",
      // "OpenAPI",
      "Tailwind CSS",
      "ShadCN",
    ],
    year: "2026",
    repoUrl: "https://github.com/AmzalFoumi/agentic-erp",
    featured: true,
    tagLimit: 7,
    atsCvUrlPreference: "repo",
    styledCvUrlPreference: "repo",
  },
  {
    slug: "aesth-ai",
    title: "Aesth-ai",
    shortDescription:
      "A proof-of-concept AI chatbot for an aesthetic-clinic site that answers product questions via dual retrieval — deterministic DB queries and semantic RAG search.",
    fullDescription:
      'Aesth-ai is a proof-of-concept AI chatbot built to validate a retrieval approach before porting it into a production codebase, running on Payload 3 and MongoDB over a beauty-product dataset.\n\nThe model chooses between two tools per question: a DB-filter tool for deterministic queries (e.g. "list face creams with a rating over 4") that grounds answers directly in database rows, and a RAG tool that embeds the query and runs nearest-neighbour search over a MongoDB Atlas vector store for semantic questions (e.g. "what can I use for dry skin?").\n\nI designed two seams to make the engine easy to evaluate and re-target: an A/B retrieval switch (db / rag / both) implemented purely through the tool registry with no orchestrator branching, and provider-agnostic chat/embedding models swappable via a one-line env change with no vendor SDK imported in business code. The model also self-selects a typed answer shape (plain, timeline, product-list, comparison), always degrading gracefully to plain text on failure.\n\nBuilt with Next.js 16 (App Router), Payload 3.85 with MongoDB, the Vercel AI SDK, Gemini Flash for chat, and gemini-embedding-001 for embeddings, with vectors stored in a dedicated collection behind a swappable VectorStore interface.',
    tags: [
      "Next.js",
      "Payload CMS",
      "MongoDB",
      "Vercel AI SDK",
      "RAG",
      "Vector Search",
      "Gemini API",
      "TypeScript",
    ],
    year: "2026",
    liveUrl: "https://aesth-ai-hazel.vercel.app",
    repoUrl: "https://github.com/AmzalFoumi/aesth-ai",
    featured: true,
    atsCvUrlPreference: "live",
    styledCvUrlPreference: "live",
  },

  {
    slug: "distributed-health",
    title: "Distributed Health",
    shortDescription:
      "A cloud-native healthcare platform with AI symptom checking, telemedicine, appointments, and prescription & reports management.",
    fullDescription:
      "Distributed Health is a cloud-native healthcare platform built with a microservices architecture.\n\nIt includes AI-powered preliminary symptom checking, doctors' appointments, telemedicine services, and prescription/report management.\n\nI orchestrated the containerized services with Kubernetes on AWS EKS (provisioned using Terraform) and implemented a GitOps CD pipeline using GitHub Actions and ArgoCD for automated deployments.\n\nKey technologies include Next.js with Tailwind CSS and ShadCN, Node.js, Nest.js, MongoDB, Agora API for telemedicine, and the Gemini API.",
    tags: [
      "Microservices",
      "Gemini API",
      "Nest.js",
      "Kubernetes",
      "Docker",
      "AWS EKS",
      "Terraform",
      "Agora API",
      "MongoDB",
      "Next.js",
      "Tailwind CSS",
      "ShadCN",
    ],
    year: "2026",
    repoUrl: "https://github.com/Distributed-Health-System",
    links: [
      {
        label: "System Design Writeup",
        // url: "https://medium.com/@mohamedamzal6/system-design-from-minikube-to-eks-with-terraform-e024a54f4a5a",
        url: "https://medium.com/aws-in-plain-english/system-design-from-minikube-to-eks-with-terraform-e024a54f4a5a",
      },
    ],
    featured: true,
    tagLimit: 7,
    atsCvUrlPreference: "repo",
    styledCvUrlPreference: "repo",
  },
  {
    slug: "asl-finance-hub",
    title: "ASL Finance Hub",
    shortDescription:
      "A financial intelligence dashboard for AIESEC Sri Lanka tracking KPIs, budgets, and audit scores across 11 Local Committees.",
    fullDescription:
      "ASL Finance Hub is a financial intelligence dashboard for AIESEC in Sri Lanka that tracks KPIs, budgets, audit scores, and monthly reviews across all 11 Local Committees.\n\nAs the team lead on the National Development Team, I directed the architecture and delivery — designing a role-based access control model (LC, MC, and EFB roles) enforced end-to-end with Supabase Row-Level Security.\n\nI built an automated financial data pipeline that syncs Google Sheets into Supabase through Google AppScript webhooks and Supabase Edge Functions, authenticating via a Google Service Account and consolidating data per entity and month.\n\nThe app is deployed as a Dockerized SPA behind Nginx on an Azure VM, with a GitHub Actions CI/CD pipeline that performs blue-green deployments with health-check rollback.\n\nBuilt with React 19 and TypeScript on TanStack Start, Supabase (PostgreSQL, Auth, Edge Functions), Radix UI with shadcn/ui, Recharts for visualizations, and TailwindCSS v4.",
    tags: [
      "ETL Pipeline",
      "React",
      "TypeScript",
      "TanStack Start",
      "Supabase",
      "PostgreSQL",
      "Google Sheets API",
      "Google AppScript",
      "Recharts",
      "Tailwind CSS",
      "ShadCN",
      "Docker",
      "Azure",
      "GitHub Actions",
    ],
    year: "2026",
    featured: false,
    tagLimit: 8,
    liveUrl: "https://finance.aiesec.lk",
    repoUrl: "https://github.com/AIESEC-LK/asl-finance-hub.git ",
    atsCvUrlPreference: "live",
    styledCvUrlPreference: "live",
  },

  {
    slug: "kidsfeed",
    title: "KidsFeed",
    shortDescription:
      "School meals program management with planning, distribution, attendance tracking, and FIFO inventory.",
    fullDescription:
      "KidsFeed is a platform for school meals program management with meal/menu planning, distribution and attendance tracking, and inventory management using FIFO batches ordered by expiry dates.\n\nA robust RBAC and user administration system combines Clerk with a custom backend module. The codebase follows a domain-driven, layered architecture to keep it clean and maintainable.\n\nBuilt with a back-to-basics stack: React with Tailwind CSS and ShadCN on the client, Express on the server, MongoDB for storage, and OpenFoodFacts API integration.",
    tags: [
      "React",
      "Tailwind CSS",
      "ShadCN",
      "Express",
      "Clerk",
      "MongoDB",
      "OpenFoodFacts API",
    ],
    year: "2026",
    liveUrl: "https://kidsfeed.vercel.app/",
    repoUrl: "https://github.com/lakindu62/kidsfeed",
    featured: false,
    // Cut from the styled CV to make room for Agentic ERP on one A4 page.
    showInStyledCv: false,
    showInAtsCv: false,
    atsCvUrlPreference: "repo",
    styledCvUrlPreference: "repo",
  },
  {
    slug: "itinerary-ai",
    title: "Itinerary.ai",
    shortDescription:
      "AI-powered travel planner for generating itineraries, sharing posts, and booking hotels/events.",
    fullDescription:
      "Itinerary.ai is a web app for tourists to generate custom travel itineraries using AI.\n\nUsers can share itineraries and travel media as rich social posts, and book hotels and events directly from the generated plans.\n\nBuilt with Next.js and Tailwind CSS on the frontend, and a Node.js/Nest.js backend with MongoDB, MinIO object storage, and Gemini API integration.",
    tags: [
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Nest.js",
      "MongoDB",
      "MinIO",
      "Gemini API",
    ],
    year: "2025",
    repoUrl: "https://github.com/lakindu62/itinerary_ai",
    featured: true,
    atsCvUrlPreference: "repo",
    styledCvUrlPreference: "repo",
  },
  {
    slug: "aiesec-lk",
    title: "aiesec.lk",
    shortDescription:
      "Revamped the national AIESEC Sri Lanka website for a smoother, more colorful, fully responsive experience.",
    fullDescription:
      "As part of the National Development Team of AIESEC in Sri Lanka, I contributed to revamping aiesec.lk.\n\nThe goal was a site that felt more vibrant, smoother to use, and easier to navigate, while remaining fast and fully responsive.\n\nWe delivered the new platform at a rapid pace using a modern stack centered on Next.js and TypeScript, and the hands-on experience with the team and tooling was invaluable.",
    tags: ["Next.js", "TypeScript", "React", "ReactBits"],
    year: "2025",
    liveUrl: "https://www.aiesec.lk/",
    featured: false,
    showInAtsCv: false,
    showInStyledCv: false,
    atsCvUrlPreference: "live",
    styledCvUrlPreference: "live",
  },
];
