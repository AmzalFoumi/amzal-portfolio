import type { EducationEntry } from "@/types";

export const education: EducationEntry[] = [
  {
    institution: "SLIIT",
    degree: "BSc Hons",
    field: "Information Technology specializing in Software Engineering",
    startYear: "Oct 2023",
    endYear: "Nov 2027",
    grade: "CGPA 3.97",
    activities: "AIESEC in SLIIT",
    // Shown on the ATS CV and in the site's Education section.
    achievements: [
      "Merit scholarship recipient, ranked in the top 1% of the batch",
      "Consecutive Dean's List awards",
      "Final-year research (in progress): real-time translation between Sri Lankan Sign Language and spoken Sinhala, using computer vision and machine learning.",
    ],
  },
  // {
  //   institution: "CIMA",
  //   degree: "",
  //   field: "Accounting and Business Management",
  //   startYear: "Mar 2022",
  //   endYear: "Present",
  //   grade: "CIMA Dip MA",
  //   description: "Completed CIMA Operational Level Case study.",
  // },
  {
    institution: "Royal College Colombo",
    degree: "GCE A/L",
    field: "Physical Sciences",
    startYear: "Mar 2008",
    endYear: "Feb 2022",
    description: "Group of 2021",
  },
];
