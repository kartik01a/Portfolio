import { site } from "@/content/site";

export type ExperienceRole = {
  role: string;
  company: string;
  dates: string;
  summary: string;
  points: string[];
  projectSlugs: string[];
};

/** First month of professional work. The total on /about and /resume counts from here. */
const careerStart = { year: 2024, month: 1 };

/** Completed years only, so the total never runs ahead of the timeline. */
export function yearsOfExperience(now = new Date()) {
  const months = (now.getUTCFullYear() - careerStart.year) * 12 + now.getUTCMonth() + 1 - careerStart.month;
  return Math.floor(months / 12);
}

export const experience: ExperienceRole[] = [
  {
    role: "Founder and engineer",
    company: "TriageFox",
    dates: "Oct 2026 — Present",
    summary: "An independent, open-source AI SaaS that turns support chats into tickets. Designed, built, and run solo.",
    points: [
      "Launched the hosted product and the open-source, self-hosted version, with a Crisp Marketplace listing and an Atlassian app",
      "Connected two chat sources (Crisp and Chatwoot) to Jira, Trello, Linear, GitHub, Slack, and Discord",
      "Built the AI triage pipeline with duplicate detection, tested against 156 labelled conversations",
      "Isolated customer data with Postgres row-level security and encrypted credentials",
    ],
    projectSlugs: ["triagefox"],
  },
  {
    role: "Freelance full-stack software engineer",
    company: "Upwork and contract work",
    dates: "Jan 2025 — Present",
    summary: "Production SaaS, integrations, and AI-powered features for clients.",
    points: [
      `Top Rated on Upwork, with a ${site.upwork.rating} rating across ${site.upwork.jobs} jobs and ${site.upwork.hours} hours`,
      "Delivered Stripe payment integrations in Next.js and React/Redux fixes for international clients",
      "BrandRadar: dashboards, competitor benchmarking, and OpenAI workflows for an AI brand-visibility platform",
      "MonuDesk: QuickBooks accounting sync, a payment gateway, authentication, and order workflows",
      "Optimate: tendering, bid-comparison, and cost-benchmarking features, plus third-party integrations",
    ],
    projectSlugs: ["brandradar", "monudesk", "optimate"],
  },
  {
    role: "Associate software developer",
    company: "75way Technologies",
    dates: "Jan 2024 — Dec 2024",
    summary: "Financial, education, and ecommerce applications with the product team.",
    points: [
      "Built full-stack features for fintech, edtech, and ecommerce clients with React, JavaScript, and REST APIs",
      "Inception Financial: solar-savings calculation workflows and a Google Sheets data-sync integration",
      "Created shared UI components and API patterns reused across client projects",
    ],
    projectSlugs: ["inception-financial"],
  },
];

export const education = {
  school: "College of Engineering Roorkee",
  degree: "Bachelor of Technology in Computer Science and Engineering",
  dates: "Aug 2020 — Jun 2024",
};
