import { EngagementStep } from "@/src/components/EngagementSteps";
import { Point } from "@/src/components/PointList";

export const engagementSteps: EngagementStep[] = [
  {
    title: "Free consult",
    body: "Walk us through a typical week and the tasks that eat the most hours, plus any software or automation ideas you've been sitting on. You'll leave with two or three options, each with a rough cost.",
    meta: "30 minutes · free",
  },
  {
    title: "Assessment",
    body: "We meet the people closest to the work to learn their systems, map the workflows, estimate the time saved, and quote the first build. The fee is credited toward the build.",
    meta: "About 1 week · fixed fee",
  },
  {
    title: "First build",
    body: "One agent or application in production, with a measured before-and-after. Handed off with written documentation and training for your team.",
    meta: "Fixed scope · fixed price",
  },
  {
    title: "Ongoing support",
    body: "Monitoring, updates, and new features or automations as your team asks for them, with a report every month on what ran and the hours saved.",
    meta: "Monthly retainer",
  },
];

export const agentSteps: EngagementStep[] = [
  {
    title: "Free consult",
    body: "Walk us through a typical week. You'll leave with two or three automations ranked by hours saved.",
    meta: "30 minutes · free",
  },
  {
    title: "Assessment",
    body: "We map the workflows, estimate time saved, and quote the first agent. The fee is credited toward the build.",
    meta: "About 1 week · fixed fee",
  },
  {
    title: "First agent",
    body: "One workflow in production, with a measured before-and-after. Handed off with written documentation and training for your team.",
    meta: "2–4 weeks · fixed price",
  },
  {
    title: "AI operations",
    body: "Monitoring, model updates, and new automations as your team asks for them, with a report every month on what ran and the hours saved.",
    meta: "Monthly retainer",
  },
];

export const projectSteps: EngagementStep[] = [
  {
    title: "Scoping call",
    body: "Walk us through the project, the systems around it, and what the team has already tried.",
    meta: "30 minutes · free",
  },
  {
    title: "Technical assessment",
    body: "We review the systems, data and constraints, then return a written plan with architecture, scope and a fixed quote.",
    meta: "About 2 weeks · fixed fee",
  },
  {
    title: "Build",
    body: "Delivery against the agreed scope, with a demo every week and code in your repositories from day one.",
    meta: "Fixed scope · fixed price",
  },
  {
    title: "Handoff and support",
    body: "Written documentation and training for your team, with ongoing support if you want it.",
    meta: "Optional retainer",
  },
];

// The four standards every project follows. Worded the same wherever they
// appear, including the leadership bio on the About page.
export const standards: Point[] = [
  {
    title: "Measured baselines, measured results",
    body: "We record how long the work takes today, then measure again once the build is live. The result is a number you can check.",
  },
  {
    title: "Clear, frequent communication",
    body: "Every step is priced before it starts. You get a demo of working software every week, one named lead for your questions, and a report every month once it's running.",
  },
  {
    title: "Senior engineers on every build",
    body: "The engineers who scope the work are the ones who build it, and it isn't done until it's tested against the result we agreed at the start.",
  },
  {
    title: "Full ownership, documented handoffs",
    body: "Everything we build runs in your accounts, lives in your repositories, and is yours by contract. Every build ends with written documentation and training for your team, so you can run it without us.",
  },
];

export const guarantee =
  "If the first build doesn't do what we agreed it would at the start, we keep working at no cost until it does.";

// Access and data handling, the same four wherever they appear. Ownership of
// accounts, code and IP lives in the "Full ownership" standard above.
export const security: Point[] = [
  {
    title: "NDA as standard",
    body: "We sign an NDA before we see your systems or data.",
  },
  {
    title: "Least-privilege access",
    body: "We ask only for the access the work needs, and nothing more.",
  },
  {
    title: "Your data stays yours",
    body: "Your data is never kept outside your accounts, never sold, and never used to train models.",
  },
  {
    title: "Insured",
    body: "Arcron carries business liability insurance, and we share certificates of insurance on request.",
  },
];
