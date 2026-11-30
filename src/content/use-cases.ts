import { Faq } from "@/src/components/FaqList";
import { WorkflowStep } from "@/src/components/WorkflowDemo";

export type UseCase = {
  slug: string;
  title: string;
  body: string;
  description: string;
  h1: string;
  sub: string;
  intro: string;
  before: WorkflowStep[];
  after: WorkflowStep[];
  note: string;
  connects: string[];
  person: string[];
  faqs: Faq[];
};

export const useCases: UseCase[] = [
  {
    slug: "invoice-processing",
    title: "AI invoice processing",
    body: "Vendor invoices read, entered in accounting and matched to the PO, with only the exceptions left for a person.",
    description:
      "An AI agent that reads vendor invoices from email, enters them in accounting and matches them to purchase orders. Your team reviews only the exceptions.",
    h1: "AI invoice processing that leaves your team only the exceptions.",
    sub: "An agent picks up every invoice from email, reads the PDF, enters it in accounting and matches it to the purchase order. A person sees only the invoices that need judgment.",
    intro:
      "Today a person handles every step. With an agent, a person sees only the invoices that need judgment.",
    before: [
      { role: "person", action: "Opens the invoice email" },
      { role: "person", action: "Reads the PDF" },
      { role: "person", action: "Retypes it into accounting" },
      { role: "person", action: "Matches it to the PO" },
      { role: "person", action: "Chases what doesn't match" },
    ],
    after: [
      { role: "agent", action: "Picks up the invoice email" },
      { role: "agent", action: "Extracts vendor, lines, totals" },
      { role: "agent", action: "Enters it in accounting" },
      { role: "agent", action: "Matches it to the PO" },
      { role: "person", action: "Reviews only the exceptions" },
    ],
    note: "Five manual steps per invoice become one review step for the ones that need judgment.",
    connects: [
      "The inbox or folder where invoices arrive",
      "Your accounting system",
      "Purchase orders, wherever they are kept today",
      "A review queue in email or a spreadsheet",
    ],
    person: [
      "Invoices that don't match a purchase order",
      "New vendors, until you approve them",
      "Anything below the confidence threshold we agree on",
    ],
    faqs: [
      {
        question: "What if the invoice is a scan or a photo?",
        answer:
          "The agent reads scans and photos as well as digital PDFs. If a page is unreadable, it goes to a person instead of being guessed.",
      },
      {
        question: "Does it post payments?",
        answer:
          "Only if you want it to. We suggest starting with the agent entering and matching invoices, and a person approving payment.",
      },
    ],
  },
  {
    slug: "email-triage",
    title: "AI email triage",
    body: "A shared inbox read, sorted and routed as messages arrive, with draft replies ready for review.",
    description:
      "An AI agent that reads your shared inbox, sorts every message by type and urgency, drafts replies and routes the rest to the right person.",
    h1: "AI email triage for the shared inbox someone sorts by hand.",
    sub: "Orders, quotes, questions and complaints all land in one inbox. An agent reads each one as it arrives, sorts it, drafts the reply, and sends it to the right person.",
    intro:
      "Today one person reads every message to decide where it goes. With an agent, they review drafts and handle what needs them.",
    before: [
      { role: "person", action: "Reads every new message" },
      { role: "person", action: "Decides what kind it is" },
      { role: "person", action: "Forwards it to a colleague" },
      { role: "person", action: "Writes the routine replies" },
      { role: "person", action: "Logs it in the CRM" },
    ],
    after: [
      { role: "agent", action: "Reads every new message" },
      { role: "agent", action: "Sorts by type and urgency" },
      { role: "agent", action: "Routes it to the right person" },
      { role: "agent", action: "Drafts the routine reply" },
      { role: "person", action: "Approves drafts, handles the rest" },
    ],
    note: "The inbox gets sorted the moment mail arrives, not when someone has a free hour.",
    connects: [
      "Shared inboxes in Microsoft 365 or Google Workspace",
      "Your CRM or job system",
      "Your templates and past replies",
    ],
    person: [
      "Complaints and anything sensitive",
      "Messages that don't fit an agreed category",
      "Every draft reply, until you choose to let routine ones send",
    ],
    faqs: [
      {
        question: "Will it send emails without anyone checking?",
        answer:
          "Not unless you decide it should. Agents start by drafting, and a person approves. Routine replies can be switched to send automatically once you trust them.",
      },
      {
        question: "Can it read attachments?",
        answer:
          "Yes. It reads PDFs and documents attached to a message and uses them when sorting and drafting.",
      },
    ],
  },
  {
    slug: "pdf-data-entry",
    title: "Automated data entry from PDFs",
    body: "Forms, statements and applications read from PDFs and entered in the right system, field by field.",
    description:
      "Automate data entry from PDFs with an AI agent that reads forms, statements and applications and enters the data in your CRM, spreadsheet or database.",
    h1: "Automate data entry from PDFs and forms.",
    sub: "Applications, statements, certificates and forms arrive as PDFs and get keyed in one field at a time. An agent reads them, enters the data where it belongs, and flags anything it isn't sure about.",
    intro:
      "Today someone keys in every field. With an agent, they check the few documents it flags.",
    before: [
      { role: "person", action: "Downloads the PDF" },
      { role: "person", action: "Finds each field on the page" },
      { role: "person", action: "Types it into the system" },
      { role: "person", action: "Double-checks the numbers" },
      { role: "person", action: "Files the document" },
    ],
    after: [
      { role: "agent", action: "Picks up the new PDF" },
      { role: "agent", action: "Extracts every field" },
      { role: "agent", action: "Enters it in the system" },
      { role: "agent", action: "Files and links the document" },
      { role: "person", action: "Checks only flagged fields" },
    ],
    note: "Field-by-field typing becomes a short review of the documents the agent flags.",
    connects: [
      "Email, upload forms or shared folders where PDFs arrive",
      "Your CRM, spreadsheet or database",
      "Your document storage",
    ],
    person: [
      "Fields the agent can't read with confidence",
      "Documents that don't match an expected type",
      "Values outside the ranges you set",
    ],
    faqs: [
      {
        question: "Which document types can it handle?",
        answer:
          "Any document your team reads today: forms, statements, certificates, applications and contracts. We start with the two or three types that take the most hours.",
      },
      {
        question: "What about handwriting?",
        answer:
          "Clear handwriting usually reads well. Anything the agent isn't confident about is flagged for a person.",
      },
    ],
  },
];

export function getUseCase(slug: string) {
  return useCases.find((useCase) => useCase.slug === slug);
}

export const hrefForUseCase = (slug: string) => `/use-cases/${slug}`;
