export interface DirectoryTool {
  id: string;
  name: string;
  vertical: "Healthcare" | "Legal" | "Construction" | "Finance" | "E-Commerce";
  tagline: string;
  pricing: string;
  compliance: string;
  upvotes: number;
  featured?: boolean;
}

export interface NicheJob {
  id: string;
  title: string;
  company: string;
  type: "Fractional Exec" | "Full-Time Remote" | "Advisory";
  vertical: string;
  comp: string;
  location: string;
  posted: string;
  tags: string[];
}

export const AI_TOOLS: DirectoryTool[] = [
  {
    id: "medscribe-pro",
    name: "MedScribe Ambient",
    vertical: "Healthcare",
    tagline: "HIPAA-compliant ambient clinical charting that writes SOAP notes straight into Epic & Athena.",
    pricing: "$149/mo per clinician",
    compliance: "HIPAA + SOC2",
    upvotes: 342,
    featured: true,
  },
  {
    id: "lexguard-ai",
    name: "LexGuard Redline",
    vertical: "Legal",
    tagline: "Automated MSA & NDA redlining trained on your firm's playbook with zero data retention.",
    pricing: "$290/mo per seat",
    compliance: "ISO 27001",
    upvotes: 289,
    featured: true,
  },
  {
    id: "bidforge-ops",
    name: "BidForge Takeoff AI",
    vertical: "Construction",
    tagline: "Uploads blueprint PDFs and generates material takeoffs & roofing/HVAC bid sheets in 90 seconds.",
    pricing: "$199/mo",
    compliance: "SOC2 Type II",
    upvotes: 214,
  },
  {
    id: "ledgerpulse",
    name: "LedgerPulse FP&A",
    vertical: "Finance",
    tagline: "Autonomous month-end close reconciliation and live SaaS cohort forecasting for NetSuite & QuickBooks.",
    pricing: "$450/mo",
    compliance: "SOC2 Type II",
    upvotes: 196,
  },
  {
    id: "cartiq-d2c",
    name: "CartIQ Retention Agent",
    vertical: "E-Commerce",
    tagline: "AI SMS & email replenishment agent for Shopify Plus skincare & supplement brands.",
    pricing: "Free up to $10K GMV",
    compliance: "GDPR Ready",
    upvotes: 267,
  },
  {
    id: "carematch-senior",
    name: "CareMatch Dispatch",
    vertical: "Healthcare",
    tagline: "AI shift-matching and family check-in assistant built for private-duty senior caregiver agencies.",
    pricing: "$129/mo",
    compliance: "HIPAA Ready",
    upvotes: 178,
  },
];

export const NICHE_JOBS: NicheJob[] = [
  {
    id: "job-1",
    title: "Fractional CFO (B2B SaaS / $5M–$20M ARR)",
    company: "Northstar Cloud Systems",
    type: "Fractional Exec",
    vertical: "Finance",
    comp: "$7,500 / mo (10 hrs/wk)",
    location: "Remote (US/EU)",
    posted: "2 days ago",
    tags: ["Series A/B", "SaaS Metrics", "Board Reporting"],
  },
  {
    id: "job-2",
    title: "Fractional Head of AI Engineering",
    company: "MedFlow HealthTech",
    type: "Fractional Exec",
    vertical: "Healthcare",
    comp: "$9,000 / mo (12 hrs/wk)",
    location: "Remote (US)",
    posted: "Today",
    tags: ["HIPAA", "RAG Pipelines", "Next.js + Python"],
  },
  {
    id: "job-3",
    title: "Director of Senior Care Operations",
    company: "HarborLight Home Care",
    type: "Full-Time Remote",
    vertical: "Senior Care",
    comp: "$115K – $138K + Bonus",
    location: "Hybrid / Austin, TX",
    posted: "3 days ago",
    tags: ["Caregiver Ops", "Scheduling CRM", "Multi-Site"],
  },
  {
    id: "job-4",
    title: "Fractional VP of Growth (D2C Skincare)",
    company: "Solace Botanicals",
    type: "Advisory",
    vertical: "E-Commerce",
    comp: "$5,500 / mo + Equity",
    location: "Remote (Global)",
    posted: "1 day ago",
    tags: ["Shopify Plus", "Retention", "Paid Social"],
  },
];
