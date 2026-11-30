import { EngagementStep } from "@/src/components/EngagementSteps";
import { Faq } from "@/src/components/FaqList";
import { Point } from "@/src/components/PointList";
import { engagementSteps } from "./engagement";

export type Industry = {
  slug: string;
  title: string;
  body: string;
  meta: string;
  // The hero label for `meta`. Defaults to "Typical work"; set it when `meta`
  // lists something else, such as the kinds of firm.
  metaLabel?: string;
  // Search-result title, without the brand; the page appends " | Arcron".
  // Leads with the phrases people search for.
  metaTitle: string;
  // Kept under about 155 characters so search results show it whole.
  description: string;
  h1: string;
  sub: string;
  // Section headings that name the industry instead of a generic label.
  headings: {
    problems: string;
    builds: string;
    services: string;
    faq: string;
    work?: string;
  };
  problems: Point[];
  builds: Point[];
  serviceSlugs: string[];
  // What each service means for this industry, keyed by service slug. A
  // service without a note shows its general outcome line.
  serviceNotes?: Record<string, string>;
  steps?: EngagementStep[];
  workSlugs: string[];
  useCaseSlugs: string[];
  faqs: Faq[];
};

// Answers shared by the pages for larger IT and data teams. They restate the
// security points and project steps in `engagement.ts`; keep them in step.
const accessFaq: Faq = {
  question: "How do you handle access to our systems and data?",
  answer:
    "We sign an NDA before we see your systems or data, and we ask only for the access the work needs. Your data is never kept outside your accounts, never sold, and never used to train models.",
};

const firstProjectFaq: Faq = {
  question: "What does a first project look like?",
  answer:
    "A free 30-minute scoping call, then a technical assessment of about two weeks that ends with a written plan, the architecture and a fixed quote. The build is fixed scope and fixed price, with a demo every week.",
};

export const industries: Industry[] = [
  {
    // Placeholder slug until the Track 1 niches are chosen.
    slug: "operations",
    title: "Operations-heavy businesses",
    body: "Profitable firms of 5 to 100 people with no software team, where skilled staff lose hours every week to copy-and-paste work.",
    meta: "Construction · Property management · Insurance · Logistics",
    metaLabel: "Typical firms",
    metaTitle: "AI for construction, property management & insurance",
    description:
      "AI agents and custom software for construction, property management, insurance and logistics firms with no software team. A free consult to start.",
    h1: "AI and software for firms that run on email, PDFs and spreadsheets.",
    sub: "Construction and trades, property management, insurance agencies, equipment dealers, logistics and professional services. If skilled people spend hours a week moving data between systems, we can hand that work to an agent or build the system that removes it.",
    headings: {
      problems: "What we hear from owners and operations leads.",
      builds: "Where AI agents and software take over the manual work.",
      services: "Services for firms with no software team.",
      faq: "AI and software questions, answered.",
    },
    problems: [
      {
        title: "Everything runs through one or two people",
        body: "The office manager or ops lead is the bottleneck because every order, invoice and update passes through their inbox.",
      },
      {
        title: "The same data gets typed three times",
        body: "A job, policy or load gets entered in email, then the CRM, then accounting, by hand each time.",
      },
      {
        title: "Nobody has time to build the fix",
        body: "AI or better software would help, but there is nobody on staff to work out where it fits, build it, and keep it running.",
      },
    ],
    builds: [
      {
        title: "Intake that sorts itself",
        body: "Requests, applications and work orders read, categorized and routed the moment they arrive.",
      },
      {
        title: "Documents entered for you",
        body: "Invoices, lien waivers, certificates and statements pulled out of PDFs and entered in the right system.",
      },
      {
        title: "An app instead of the spreadsheet",
        body: "Jobs, customers and pricing in one system your team can update from the office or the field.",
      },
    ],
    serviceSlugs: ["ai-agents", "custom-applications"],
    steps: engagementSteps,
    workSlugs: [],
    useCaseSlugs: ["invoice-processing", "email-triage", "pdf-data-entry"],
    faqs: [
      {
        question:
          "What can AI do for a construction, property management or insurance firm?",
        answer:
          "The reading and retyping. An agent can sort a shared inbox, pull invoices, certificates and statements out of PDFs and enter them in the right system, and send routine follow-ups. A person still handles the cases that need judgment.",
      },
      {
        question: "Do we need a software team to work with Arcron?",
        answer:
          "No. We build, deploy and monitor what we deliver. Your team works with it through the tools they already use, such as email, a spreadsheet or your accounting system.",
      },
      {
        question: "Where do we start?",
        answer:
          "With a free 30-minute consult. Walk us through a typical week and the tasks that eat the most hours, and you'll leave with two or three options, each with a rough cost.",
      },
      {
        question: "What if an off-the-shelf tool would do the job?",
        answer:
          "Then we'll tell you. The consult covers your options, including off-the-shelf tools, and hiring us is only one of them.",
      },
      {
        question: "How do we know it worked?",
        answer:
          "We record how long the work takes today, then measure again once the build is live. If the first build doesn't do what we agreed it would at the start, we keep working at no cost until it does.",
      },
    ],
  },
  {
    slug: "energy-utilities",
    title: "Energy & utilities",
    body: "IT and data teams that know what needs to be built but can't get to it this quarter.",
    meta: "AMI · GIS · Wildfire mitigation",
    metaTitle: "Utility software development & AMI data analytics",
    description:
      "Utility software development and data engineering: AMI data analytics, GIS applications and wildfire mitigation software, built by senior engineers.",
    h1: "Software and data engineering for utilities.",
    sub: "AMI and sensor data, GIS applications, wildfire mitigation and AI on operational data. We add senior engineering capacity to utility IT and data teams, and hand off a platform your team can run.",
    headings: {
      problems: "What we hear from utility IT and data teams.",
      builds: "Utility software and data platforms we build.",
      services: "Services for utility teams.",
      faq: "Utility software questions, answered.",
      work: "Utility software we've built.",
    },
    problems: [
      {
        title: "Meter data nobody has time to use",
        body: "AMI produces more data than the team can model, so most of it sits unused outside of billing.",
      },
      {
        title: "Risk views split across teams",
        body: "Planning, field and operations each keep their own maps and spreadsheets, and they don't agree.",
      },
      {
        title: "Projects waiting on capacity",
        body: "The roadmap is clear, but the internal team is committed to keeping current systems running.",
      },
    ],
    builds: [
      {
        title: "AMI and sensor data platforms",
        body: "Pipelines and governed tables for meter and sensor data, joined to asset and GIS records.",
      },
      {
        title: "Geospatial applications",
        body: "Map-based tools for planning and field teams, combining GIS layers with operational data.",
      },
      {
        title: "Wildfire mitigation and risk forecasting",
        body: "Risk models and forecasts by location and day, delivered where mitigation teams already work.",
      },
    ],
    serviceSlugs: ["custom-applications", "data-platforms"],
    serviceNotes: {
      "custom-applications":
        "Geospatial applications and internal tools for planning and field teams, built and run in your own accounts.",
      "data-platforms":
        "Databricks lakehouse builds and meter or sensor data pipelines, for teams that need senior capacity.",
    },
    workSlugs: [],
    useCaseSlugs: [],
    faqs: [
      {
        question: "Have you built software for a utility?",
        answer:
          "Yes. Arcron started by building data platforms and applications for an electric utility, working with its AMI and GIS data. That utility is still a client.",
      },
      {
        question: "Can you work alongside our IT and data teams?",
        answer:
          "Yes. We add senior engineering capacity to the team you have and work in your accounts and repositories. Every build ends with written documentation and training, so your team can run it.",
      },
      accessFaq,
      {
        question: "Do you work with Databricks and AWS?",
        answer:
          "Yes. We build Databricks lakehouses and the pipelines that feed them, and we build and run applications on AWS.",
      },
      firstProjectFaq,
    ],
  },
  {
    slug: "financial-services",
    title: "Financial services",
    body: "Lenders and financial firms that need data platforms and internal tools built securely.",
    meta: "Data platforms · Claims · Multi-tenant apps",
    metaTitle: "Financial software development & data engineering",
    description:
      "Financial software development and data engineering for lenders and fintech: data platforms, claims systems and multi-tenant apps, built in your accounts.",
    h1: "Data platforms and internal tools for financial firms.",
    sub: "Lenders, fintech and construction finance firms. We build the data platforms, claims and collections systems and multi-tenant applications your team needs, inside your accounts and to your security standards.",
    headings: {
      problems: "What we hear from financial firms.",
      builds: "Financial software and data platforms we build.",
      services: "Services for financial firms.",
      faq: "Financial software questions, answered.",
      work: "Financial software we've built.",
    },
    problems: [
      {
        title: "Critical work in spreadsheets",
        body: "Deadlines, claims and reconciliations tracked in workbooks that one person understands.",
      },
      {
        title: "Data you can't easily trust",
        body: "Reports pulled from several systems that disagree, rebuilt by hand every month.",
      },
      {
        title: "Security reviews that stall vendors",
        body: "Most outside teams can't meet your access and data-handling requirements without months of back and forth.",
      },
    ],
    builds: [
      {
        title: "Claims and collections platforms",
        body: "Multi-tenant applications with deadline tracking, document generation and full audit trails.",
      },
      {
        title: "Financial data platforms",
        body: "Pipelines and governed tables that give finance and risk teams one version of the numbers.",
      },
      {
        title: "AI on financial documents",
        body: "Agents that read statements, contracts and notices, extract the data, and flag what needs review.",
      },
    ],
    serviceSlugs: ["custom-applications", "ai-agents", "data-platforms"],
    serviceNotes: {
      "custom-applications":
        "Claims and collections platforms and internal tools, with each client's data kept separate, built and run in your own accounts.",
      "ai-agents":
        "Agents that read statements, contracts and notices, enter the data, and send a person what needs review.",
      "data-platforms":
        "Data pipelines and reporting that give finance and risk teams one version of the numbers.",
    },
    workSlugs: [],
    useCaseSlugs: ["pdf-data-entry"],
    faqs: [
      {
        question: "Have you built software for financial firms?",
        answer:
          "Yes. We built a multi-tenant application for a construction finance firm, and that firm is still a client. It runs in the client's own cloud account and keeps each of their clients' data separate.",
      },
      accessFaq,
      {
        question: "Who owns the code and the data?",
        answer:
          "You do. Everything we build runs in your accounts, lives in your repositories, and is yours by contract. Your data stays in your accounts.",
      },
      {
        question: "Can AI agents work on financial documents?",
        answer:
          "Yes. An agent can read statements, contracts and notices, extract the data, and flag what needs review. Anything it isn't sure about goes to a person instead of being guessed.",
      },
      firstProjectFaq,
    ],
  },
];

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}

export const industryHref = (slug: string) => `/industries/${slug}`;
