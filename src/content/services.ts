import { EngagementStep } from "@/src/components/EngagementSteps";
import { Faq } from "@/src/components/FaqList";
import { Point } from "@/src/components/PointList";
import { agentSteps, projectSteps } from "./engagement";

export type Service = {
  slug: string;
  title: string;
  outcome: string;
  examples: string[];
  stack: string[];
  // Search-result title, without the brand; the page appends " | Arcron".
  // Leads with the phrases people search for.
  metaTitle: string;
  // Kept under about 155 characters so search results show it whole.
  description: string;
  // schema.org serviceType for the page's structured data.
  serviceType: string;
  eyebrow: string;
  h1: string;
  sub: string;
  problem: { title: string; intro: string };
  // Section headings that name the service instead of a generic label.
  headings: { stack: string; faq: string; work?: string };
  work: Point[];
  stackGroups: { label: string; items: string[] }[];
  steps: EngagementStep[];
  workSlugs: string[];
  useCaseSlugs: string[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "ai-agents",
    title: "AI agents & automation",
    outcome:
      "Hours of manual work handed to AI that runs in your own accounts.",
    examples: [
      "Inbox and intake triage",
      "Invoice and document processing",
      "Quotes, reports and follow-ups",
      "Integrations and connectors between your systems",
    ],
    stack: ["OpenAI", "Anthropic", "Microsoft 365", "Google Workspace"],
    metaTitle: "AI agent development & automation consulting",
    description:
      "AI agent development and business process automation for companies without a software team. A free consult, then a fixed-price first agent in 2–4 weeks.",
    serviceType: "AI agent development and business process automation",
    eyebrow: "AI agents & automation",
    h1: "AI agents that take the copy-and-paste work off your team.",
    sub: "We build AI agents that read your email, documents and spreadsheets, enter the data where it belongs, and hand a person only the cases that need judgment. They run in your own accounts, and we keep them running.",
    problem: {
      title: "Get your talent off repetitive work.",
      intro:
        "In most growing firms, one or two people are the bottleneck because every order, invoice or follow-up runs through them. An agent takes the repetitive part of that work, so they spend their time on the part that needs them.",
    },
    headings: {
      stack: "The models and systems our AI agents work with.",
      faq: "AI agent questions, answered.",
    },
    work: [
      {
        title: "Inbox and intake triage",
        body: "Reads every message in a shared inbox, sorts it by type and urgency, drafts the reply, and routes the rest to the right person.",
      },
      {
        title: "Invoice and document processing",
        body: "Pulls vendors, line items and totals out of PDFs and scans, enters them in accounting, and flags what doesn't match.",
      },
      {
        title: "Quote and report drafting",
        body: "Builds the first draft of a quote, proposal or weekly report from your templates and your own data.",
      },
      {
        title: "CRM and spreadsheet updates",
        body: "Keeps contacts, deals and job records current from email and forms, so nobody retypes them.",
      },
      {
        title: "Collections and follow-ups",
        body: "Sends reminders, status updates and collection notices on schedule, and escalates replies that need a person.",
      },
      {
        title: "Integrations and connectors",
        body: "Connects your email, CRM, accounting system and databases, so records move between them without anyone retyping them.",
      },
      {
        title: "A support assistant on your docs",
        body: "Answers staff or customer questions from your own policies, manuals and past tickets, with links to the source.",
      },
    ],
    stackGroups: [
      { label: "Models", items: ["OpenAI", "Anthropic", "Google Gemini"] },
      {
        label: "Where agents work",
        items: ["Microsoft 365", "Google Workspace", "Shared inboxes"],
      },
      {
        label: "Systems they update",
        items: [
          "Your CRM",
          "Your accounting system",
          "Spreadsheets",
          "Your databases",
        ],
      },
    ],
    steps: agentSteps,
    workSlugs: [],
    useCaseSlugs: ["invoice-processing", "email-triage", "pdf-data-entry"],
    faqs: [
      {
        question: "What is an AI agent, in practice?",
        answer:
          "Software that does a defined task the way a person would: it reads the email or document, decides what kind of case it is, takes the steps in your systems, and hands the exceptions to a person. It follows rules we agree on with you, and every action is logged.",
      },
      {
        question: "Do we need engineers on staff to use it?",
        answer:
          "No. We build, deploy and monitor the agent. Your team works with it through the tools they already use, such as email, a spreadsheet or your accounting system.",
      },
      {
        question: "Where does the agent run, and who owns it?",
        answer:
          "In your own cloud and software accounts. You own the code, the prompts and the documentation, and you can see everything it does.",
      },
      {
        question: "What happens when the agent isn't sure?",
        answer:
          "It stops and asks. We set confidence thresholds with you, and anything below them goes to a person for review instead of being guessed.",
      },
      {
        question: "How do we know it's working?",
        answer:
          "We measure the task before we build: hours per week, turnaround and error rate. After launch we report the same numbers, so the before-and-after is yours to check.",
      },
      {
        question: "How is an AI agent different from Zapier or a chatbot?",
        answer:
          "A rule-based automation in a tool like Zapier follows fixed steps, so it stalls when an email or PDF doesn't fit the pattern. A chatbot answers questions but doesn't do the work. An agent reads the message or document, decides what kind of case it is, takes the steps in your systems, and hands a person the cases it isn't sure about.",
      },
      {
        question: "How much does an AI agent cost?",
        answer:
          "Every step is quoted at a fixed price before it starts: the assessment, then the first agent. The free consult ends with two or three options, each with a rough cost, and the assessment fee is credited toward the build.",
      },
      {
        question: "How long does it take to build an AI agent?",
        answer:
          "We scope a first agent at two to four weeks, after an assessment of about one week.",
      },
      {
        question: "Do you work with companies outside Denver?",
        answer:
          "Yes. We're based in Denver, Colorado, and work with clients anywhere.",
      },
    ],
  },
  {
    slug: "custom-applications",
    title: "Custom applications & cloud",
    outcome:
      "The internal tool or customer platform your team keeps asking for, built and run in your own accounts.",
    examples: [
      "Dashboards, portals and geospatial apps",
      "Claims and collections platforms",
      "AWS architecture and migrations",
    ],
    stack: ["React", "Next.js", "PostgreSQL", "AWS"],
    metaTitle: "Custom software development & AWS consulting, Denver",
    description:
      "Custom software development and AWS consulting from Denver: internal tools, customer portals and geospatial apps, built by senior engineers at a fixed price.",
    serviceType: "Custom software development and AWS consulting",
    eyebrow: "Custom applications & cloud",
    h1: "The custom software your team keeps asking for.",
    sub: "We design, build and run custom applications on AWS: internal tools, customer portals, geospatial apps and multi-tenant platforms. Senior engineers on the build, a demo every week, and code in your accounts from day one.",
    problem: {
      title: "Off-the-shelf software got you this far.",
      intro:
        "The spreadsheet that runs the business, the portal customers keep asking for, the prototype that needs to survive real users. We build the software that fits how your business works, and run it securely.",
    },
    headings: {
      work: "Custom software we've built.",
      stack: "Built with React, Next.js, PostgreSQL and AWS.",
      faq: "Custom software questions, answered.",
    },
    work: [
      {
        title: "Internal tools and dashboards",
        body: "Replacements for the spreadsheets and email threads that run a process today, with the roles and audit trail it needs.",
      },
      {
        title: "Customer and partner portals",
        body: "Secure portals where customers submit, track and pay, connected to the systems your team already uses.",
      },
      {
        title: "Geospatial applications",
        body: "Map-based applications that combine GIS layers with operational data, for field and planning teams.",
      },
      {
        title: "Claims and collections platforms",
        body: "Multi-tenant platforms with complex relational data, document generation and workflow rules.",
      },
      {
        title: "AWS architecture and migrations",
        body: "Infrastructure as code, container platforms and migrations, with cost and security reviewed before launch.",
      },
      {
        title: "Prototypes hardened for production",
        body: "A working prototype reviewed, tested and rebuilt where needed, so it holds up with real users and real data.",
      },
    ],
    stackGroups: [
      { label: "Application", items: ["React", "Next.js", "TypeScript"] },
      { label: "Data", items: ["PostgreSQL"] },
      { label: "Cloud", items: ["AWS", "AWS ECS"] },
    ],
    steps: projectSteps,
    workSlugs: [],
    useCaseSlugs: [],
    faqs: [
      {
        question: "Who owns the code?",
        answer:
          "You do. It lives in your repositories and runs in your cloud accounts from the first week.",
      },
      {
        question: "Can you take over an existing application?",
        answer:
          "Yes. We start with a review of the code, infrastructure and open issues, then give you a written plan for what to keep, fix and rebuild.",
      },
      {
        question: "Do you support the application after launch?",
        answer:
          "If you want us to. You can keep a monthly retainer for monitoring, updates and new features, or take it in-house after a documented handoff.",
      },
      {
        question: "Can you take a prototype to production?",
        answer:
          "Yes. We review the prototype, test it, and rebuild the parts that won't hold up, so it works with real users and real data.",
      },
      {
        question: "How much does custom software cost?",
        answer:
          "It depends on scope, so we don't quote until we understand it. A technical assessment of about two weeks ends with a written plan and a fixed quote, and we build against that price.",
      },
      {
        question: "How long does a custom application take to build?",
        answer:
          "It depends on scope. The assessment ends with a written plan, and during the build you see working software in a demo every week.",
      },
      {
        question: "Do you work with companies outside Denver?",
        answer:
          "Yes. We're based in Denver, Colorado, and work with clients anywhere.",
      },
    ],
  },
  {
    slug: "data-platforms",
    title: "Data platforms & pipelines",
    outcome:
      "Data from every system in one place you can trust, built and run in your own accounts.",
    examples: [
      "Databricks lakehouse builds",
      "Pipelines from your systems, files and APIs",
      "Reporting and data migrations",
    ],
    stack: ["Databricks", "Python", "SQL", "AWS"],
    metaTitle: "Data engineering & Databricks consulting, Denver",
    description:
      "Data engineering and Databricks consulting from Denver: lakehouse builds, data pipelines, reporting and migrations, built by senior engineers.",
    serviceType: "Data engineering and Databricks consulting",
    eyebrow: "Data platforms & pipelines",
    h1: "Your data in one place, with numbers you can trust.",
    sub: "We build data platforms on Databricks and the pipelines that feed them, for meter and sensor data, financial data and the reporting behind your numbers. Senior engineers on the build, and everything runs in your own accounts.",
    problem: {
      title: "Reports that disagree, rebuilt by hand every month.",
      intro:
        "The numbers live in several systems and a stack of spreadsheets, and the team that could fix it is busy keeping current systems running. We build the platform and the pipelines, then hand them to your team documented.",
    },
    headings: {
      work: "Data platforms we've built.",
      stack: "Built on Databricks, Python, SQL and AWS.",
      faq: "Data engineering questions, answered.",
    },
    work: [
      {
        title: "Databricks lakehouse builds",
        body: "A governed lakehouse on Databricks, with tables your analysts and models can use directly.",
      },
      {
        title: "Data pipelines",
        body: "Data pulled from your operational systems, files and APIs into one place, with tests and alerts so failures are seen.",
      },
      {
        title: "Meter and sensor data",
        body: "AMI and sensor data joined to asset and GIS records, so it gets used outside of billing.",
      },
      {
        title: "Reporting",
        body: "The weekly numbers the business runs on, built once and refreshed on their own.",
      },
      {
        title: "Data migrations",
        body: "Data moved out of spreadsheets and older systems into the new platform, and checked against the source before the old one is retired.",
      },
      {
        title: "Forecasts and AI on your data",
        body: "Models and forecasts that run on the platform, delivered in the tools your teams already use.",
      },
    ],
    stackGroups: [
      { label: "Platform", items: ["Databricks", "AWS"] },
      { label: "Languages", items: ["Python", "SQL"] },
      {
        label: "Sources",
        items: [
          "Your operational systems",
          "Files and APIs",
          "Meter and sensor data",
        ],
      },
    ],
    steps: projectSteps,
    workSlugs: [],
    useCaseSlugs: [],
    faqs: [
      {
        question: "Do you do Databricks consulting?",
        answer:
          "Yes. We build Databricks lakehouses and the pipelines that feed them, for utilities and IT teams that need senior capacity.",
      },
      {
        question: "Can you work alongside our data team?",
        answer:
          "Yes. We add senior engineering capacity to the team you have and work in your accounts and repositories. Every build ends with written documentation and training, so your team can run it.",
      },
      {
        question: "Where does our data live?",
        answer:
          "In your accounts. Your data is never kept outside your accounts, never sold, and never used to train models.",
      },
      {
        question: "How much does a data platform cost?",
        answer:
          "It depends on scope, so we don't quote until we understand it. A technical assessment of about two weeks ends with a written plan and a fixed quote, and we build against that price.",
      },
      {
        question: "Do you work with companies outside Denver?",
        answer:
          "Yes. We're based in Denver, Colorado, and work with clients anywhere.",
      },
    ],
  },
  {
    slug: "websites-seo",
    title: "Websites & SEO",
    outcome:
      "A fast website that gets found, built so your team can update it.",
    examples: [
      "Fast websites your team can update",
      "Technical SEO and local search",
      "Analytics and monthly search reporting",
    ],
    stack: ["Next.js", "Search Console", "Google Analytics"],
    metaTitle: "Website development & technical SEO, Denver",
    description:
      "Website development and technical SEO from Denver: fast sites built to be found, local and B2B search, and a report from Search Console every month.",
    serviceType: "Website development and technical SEO",
    eyebrow: "Websites & SEO",
    h1: "A fast website that gets found, and that your team can update.",
    sub: "We build fast websites and do the technical SEO that gets them found, then report what changed in search every month. The same senior engineers build our agents and applications.",
    problem: {
      title: "None of it is a full-time job, so nobody owns it.",
      intro:
        "The website is slow and hard to update, it doesn't show up when customers search, and nobody is watching the numbers. We fix them as one engagement, and keep them running if you want.",
    },
    headings: {
      stack: "The web and search tools we use.",
      faq: "Website and SEO questions, answered.",
    },
    work: [
      {
        title: "Websites and rebuilds",
        body: "Fast, accessible sites on a modern stack, built so your team can change pages without calling us.",
      },
      {
        title: "Technical SEO",
        body: "Speed, structure, metadata and structured data fixed, so search engines can read and rank every page.",
      },
      {
        title: "Local and B2B search",
        body: "Search Console, your Google Business Profile, and pages planned around the searches your customers run.",
      },
      {
        title: "Analytics and reporting",
        body: "Search Console and Google Analytics set up to measure what matters, with a report every month on what changed.",
      },
      {
        title: "Fixes to the site you have",
        body: "A review of speed, structure and search data, then the slow pages and broken layouts fixed without a rebuild.",
      },
      {
        title: "Hosting and upkeep",
        body: "Hosting, updates and monitoring on a monthly retainer, if you'd rather not run the site yourself.",
      },
    ],
    stackGroups: [
      { label: "Web", items: ["Next.js", "React", "AWS"] },
      {
        label: "Search",
        items: ["Google Search Console", "Google Business Profile"],
      },
      { label: "Analytics", items: ["Google Analytics"] },
    ],
    steps: projectSteps,
    workSlugs: [],
    useCaseSlugs: [],
    faqs: [
      {
        question: "Do you promise first-page rankings?",
        answer:
          "No. Nobody can honestly promise a ranking. We fix what stops search engines from reading and trusting your site, build pages for the searches your customers run, and report the results from Search Console every month.",
      },
      {
        question: "How long does SEO take to show results?",
        answer:
          "Usually months, not weeks. Technical fixes tend to show up in search data first, and rankings for competitive searches take longer. We report what changed in Search Console every month, so you can see the trend.",
      },
      {
        question: "Can you work on our existing site?",
        answer:
          "Yes. We start with a review of speed, structure and search data, then give you a written plan for what to fix and what to rebuild.",
      },
      {
        question:
          "Is this the same team that builds your agents and applications?",
        answer:
          "Yes. The same senior engineers, a named engagement lead, and a demo every week.",
      },
      {
        question: "Do you work with companies outside Denver?",
        answer:
          "Yes. We're based in Denver, Colorado, and work with clients anywhere.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export const serviceHref = (slug: string) => `/services/${slug}`;
