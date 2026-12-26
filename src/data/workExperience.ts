import type { WorkExperienceGroup } from "@/types";

// Shares the ExperienceRole shape with voluntary.ts, so each role here also
// accepts the CV visibility flags: `showInAtsCv` (honored by the ATS PDF) and
// `showInStyledCv` (annotation-only until the styled CV becomes data-driven).
//
// `description` may hold several points separated by a blank line (\n\n), the
// same convention as `fullDescription` in projects.ts.
export const workExperience: WorkExperienceGroup[] = [
  {
    organisation: "London Stock Exchange Group (LSEG)",
    location: "Malabe, Sri Lanka",
    engagementType: "Full-time Internship",
    workMode: "Hybrid",
    roles: [
      {
        role: "Engineering Intern",
        startYear: "Nov 2026",
        endYear: "Present",
        description:
          "Working on testing and on financial and exchange systems for Millennium Exchange, LSEG's trading platform, using Java, C++ and Python.\n\nContributing to an internal agentic development framework: using it, refining it, and comparing how its variations perform with coding harnesses such as GitHub Copilot.",
        tags: [
          "Java",
          "C++",
          "Python",
          "Testing",
          "Capital Markets",
          "Agentic AI",
        ],
      },
    ],
  },
];
