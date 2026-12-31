export const credentials = [
  {
    slug: "datacom",
    imageSize: [900, 578],
    title: "Software Development Job Simulation",
    issuer: "Datacom · Forage",
    category: "Software engineering",
    date: "October 2026",
    description: "Completed practical tasks in software review, root-cause analysis, and fixing bugs."
  },
  {
    slug: "infosys-network",
    originalPdf: true,
    imageSize: [884, 625],
    title: "Network Security Essentials",
    issuer: "Infosys Springboard",
    category: "Security",
    date: "September 2026",
    description: "Coursework in network security fundamentals. The certificate carries the QR code used by the issuer’s verifier.",
    verify: "https://verify.onwingspan.com/",
    verifyLabel: "Open Infosys verifier"
  },
  {
    slug: "infosys-pyspark",
    originalPdf: true,
    imageSize: [884, 625],
    title: "Mastering Big Data Analytics with PySpark",
    issuer: "Infosys Springboard",
    category: "Data engineering",
    date: "September 2026",
    description: "Coursework in data processing and analytics with PySpark. The certificate carries the QR code used by the issuer’s verifier.",
    verify: "https://verify.onwingspan.com/",
    verifyLabel: "Open Infosys verifier"
  },
  {
    slug: "ibm-ai",
    imageSize: [809, 625],
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    category: "Applied AI",
    date: "March 2026",
    description: "An IBM SkillsBuild digital credential in AI fundamentals.",
    verify: "https://www.credly.com/badges/9c23981d-80f2-492b-9f96-a79ef07b66bc",
    verifyLabel: "Verify on Credly"
  },
  {
    slug: "nptel-cloud",
    imageSize: [900, 325],
    title: "Cloud Computing",
    issuer: "NPTEL · IIT Kharagpur",
    category: "Cloud computing",
    date: "January–April 2025",
    description: "A 12-week NPTEL course on cloud computing.",
    verify: "https://nptel.ac.in/noc/E_Certificate/NPTEL25CS11S104220104004251850",
    verifyLabel: "Verify with NPTEL"
  }
] satisfies Array<{
  slug: string;
  title: string;
  issuer: string;
  category: string;
  date: string;
  description: string;
  imageSize: [number, number];
  originalPdf?: boolean;
  verify?: string;
  verifyLabel?: string;
}>;
