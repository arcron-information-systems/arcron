import Link from "next/link";
import { security } from "./engagement";

export type Insight = {
  slug: string;
  title: string;
  // Kept under 160 characters so search results show it whole.
  description: string;
  published: string;
  // Set when an article is revised after it is published.
  updated?: string;
  topic: string;
  serviceSlug: string;
  useCaseSlug?: string;
  body: React.ReactNode;
};

export const insights: Insight[] = [
  {
    slug: "tasks-to-hand-to-ai",
    title: "5 tasks a 15-person company can hand to AI this quarter",
    description:
      "Five manual tasks most small firms can hand to an AI agent now: inbox triage, invoice entry, PDF data entry, follow-ups and first drafts of quotes and reports.",
    published: "2026-11-05",
    topic: "AI for operations",
    serviceSlug: "ai-agents",
    useCaseSlug: "invoice-processing",
    body: (
      <>
        <p>
          The short answer: start with work that is repetitive, follows rules
          you could write down, and happens every day. In most firms of 10 to
          50 people, that is the shared inbox, invoice entry, data entry from
          PDFs, routine follow-ups and first drafts of quotes and reports.
        </p>
        <p>
          These tasks have three things in common. A person does them the same
          way every time, the inputs arrive as text or documents, and a mistake
          is easy to catch in review. That makes them safe places for an agent
          to start.
        </p>

        <h2>1. Sorting the shared inbox</h2>
        <p>
          One person reads every message in info@ or orders@ to decide where it
          goes. An agent can read each message as it arrives, label it by type
          and urgency, route it to the right person and draft the routine
          replies for approval. See{" "}
          <Link href="/use-cases/email-triage">AI email triage</Link>.
        </p>

        <h2>2. Entering vendor invoices</h2>
        <p>
          Invoices arrive as PDFs and get retyped into accounting, then matched
          to a purchase order. An agent can do the reading, entering and
          matching, and leave a person only the invoices that don&apos;t match.
          See <Link href="/use-cases/invoice-processing">AI invoice processing</Link>.
        </p>

        <h2>3. Data entry from forms and statements</h2>
        <p>
          Applications, certificates and statements get keyed in one field at a
          time. An agent can extract the fields, enter them in your CRM or
          spreadsheet and flag the values it isn&apos;t sure about. See{" "}
          <Link href="/use-cases/pdf-data-entry">automated data entry from PDFs</Link>.
        </p>

        <h2>4. Follow-ups that slip</h2>
        <p>
          Payment reminders, renewal notices and status updates go out only when
          someone remembers. An agent can send them on schedule from your own
          templates and route replies that need a person.
        </p>

        <h2>5. First drafts of quotes and reports</h2>
        <p>
          A quote or weekly report is often the same structure filled with new
          numbers. An agent can build the first draft from your templates and
          data, so a person edits instead of starting from a blank page.
        </p>

        <h2>How to pick the first one</h2>
        <p>
          Pick the task that takes the most hours per week and has the clearest
          rules. Measure it before anything is built: hours per week, turnaround
          time and how often mistakes happen. Those numbers tell you whether the
          agent worked.
        </p>
        <p>
          If you want help ranking your own list, a{" "}
          <Link href="/contact">free consult</Link> is 30 minutes. You leave with
          two or three automations ranked by hours saved.
        </p>
      </>
    ),
  },
  {
    slug: "is-ai-safe-with-client-data",
    title: "Is it safe to let AI touch our client data?",
    description:
      "What to ask before an AI agent works with client data: where it runs, what it can access, whether data trains models, and what happens when it is unsure.",
    published: "2026-11-05",
    topic: "Security",
    serviceSlug: "ai-agents",
    body: (
      <>
        <p>
          It can be, if the agent is built the right way. The questions that
          matter are where the agent runs, what it can access, whether your data
          is used to train models, and what happens when it isn&apos;t sure.
          Ask all four before anyone connects an agent to client data.
        </p>

        <h2>Where does the agent run?</h2>
        <p>
          Ideally in your own accounts: your cloud, your Microsoft 365 or Google
          Workspace tenant, your accounting system. Then your existing access
          controls, logs and retention policies apply to it, and you can turn
          it off at any time.
        </p>

        <h2>What can it access?</h2>
        <p>
          Only what the task needs. An invoice agent needs the invoice inbox and
          the accounting system, not the whole file share. Least-privilege
          access limits what a mistake or a compromised credential can reach.
        </p>

        <h2>Is our data used to train models?</h2>
        <p>
          It shouldn&apos;t be. Business API agreements from the major model
          providers let you keep data out of training. Confirm the setting is
          in place and get it in writing from whoever builds the agent.
        </p>

        <h2>What happens when the agent is unsure?</h2>
        <p>
          A well-built agent stops and asks. Confidence thresholds send unclear
          cases to a person, and every action is logged so you can see what the
          agent did and why.
        </p>

        <h2>What we do by default</h2>
        {/* The same four security points as every other page, from
            `security` in engagement.ts. */}
        <ul>
          {security.map((point) => (
            <li key={point.title}>{point.body}</li>
          ))}
        </ul>
        <p>
          The agents we build run in your own accounts, send unclear cases to
          a person, and log every action.
        </p>
        <p>
          More on how we build agents is on the{" "}
          <Link href="/services/ai-agents">AI agents</Link> page.
        </p>
      </>
    ),
  },
];

export function getInsight(slug: string) {
  return insights.find((insight) => insight.slug === slug);
}

export const insightHref = (slug: string) => `/insights/${slug}`;

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
