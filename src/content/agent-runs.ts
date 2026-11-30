import { AgentRunStep } from "@/src/components/AgentRunCard";

export type AgentRun = {
  agent: string;
  subject: string;
  steps: AgentRunStep[];
  caption: string;
};

export const invoiceRun: AgentRun = {
  agent: "Invoice agent",
  subject: "Invoice from Northline Supply",
  steps: [
    { status: "done", action: "Picked up from the AP inbox", detail: "northline-inv-20418.pdf" },
    { status: "done", action: "Extracted vendor, lines and totals", detail: "12 line items" },
    { status: "done", action: "Entered in QuickBooks", detail: "Saved as a draft bill" },
    { status: "done", action: "Matched to the purchase order", detail: "11 of 12 lines match PO-2290" },
    { status: "review", action: "Sent one line for review", detail: "Unit price differs from the PO" },
  ],
  caption: "A person checks one line instead of retyping the whole invoice.",
};
