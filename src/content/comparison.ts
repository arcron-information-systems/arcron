import { ComparisonRow } from "@/src/components/ComparisonTable";

export const comparisonOptions = [
  "DIY with ChatGPT and Zapier",
  "Hire someone in-house",
  "Large agency",
];

export const comparisonRows: ComparisonRow[] = [
  {
    label: "Who does the work",
    values: [
      "You, at night",
      "One person, pulled onto everything else",
      "Sold by a partner, built by juniors",
    ],
    us: "Senior engineers, one accountable engagement lead",
  },
  {
    label: "Time to results",
    values: [
      "Months of tinkering, then it breaks",
      "2–3 months to hire and train",
      "6–12 weeks before work starts",
    ],
    us: "A working first build in weeks, with a demo every week",
  },
  {
    label: "Cost",
    values: ["Your time", "A full salary, every year", "High rates plus overhead"],
    us: "A fixed first project, then a monthly retainer",
  },
  {
    label: "Works with your systems",
    values: ["Rarely, and not securely", "Yes, slowly", "Yes"],
    us: "Your email, CRM, files and databases",
  },
  {
    label: "What you own",
    values: [
      "Fragile workflows nobody understands",
      "More headcount",
      "Docs and a renewal pitch",
    ],
    us: "Software and agents in your accounts, documented and monitored",
  },
];
