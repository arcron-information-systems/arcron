export type AgentRunStep = {
  status: "done" | "review";
  action: string;
  detail: string;
};

function Marker({ status }: { status: AgentRunStep["status"] }) {
  if (status === "review") {
    return (
      <svg viewBox="0 0 16 16" className="h-[16px] w-[16px]" aria-hidden="true">
        <circle cx="8" cy="8" r="7" className="fill-band-raised stroke-band-accent" strokeWidth="1.5" />
        <circle cx="8" cy="8" r="3" className="fill-band-accent" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" className="h-[16px] w-[16px]" aria-hidden="true">
      <circle cx="8" cy="8" r="7" className="fill-band-raised stroke-band-line" strokeWidth="1.5" />
      <path
        d="M5 8.2 7 10.2 11 6"
        fill="none"
        className="stroke-band-ink"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const statusLabel = { done: "Done", review: "Needs review" } as const;

export default function AgentRunCard({
  agent,
  subject,
  steps,
  caption,
}: {
  agent: string;
  subject: string;
  steps: AgentRunStep[];
  caption: string;
}) {
  return (
    <figure className="m-0 flex w-full flex-col overflow-hidden rounded-lg border border-solid border-band-line bg-band-raised min-[861px]:max-w-[400px] min-[861px]:justify-self-end">
      <div className="flex items-center justify-between gap-space-4 border-0 border-b border-solid border-band-line px-space-6 py-space-4">
        <span className="font-mono text-eyebrow uppercase text-band-muted">
          {agent}
        </span>
        <span className="rounded-sm border border-solid border-band-line px-space-2 py-[2px] font-mono text-[12px] leading-[16px] text-band-muted">
          Example
        </span>
      </div>
      <div className="flex flex-col gap-space-4 p-space-6">
        <p className="text-[16px] font-medium leading-[24px] text-band-ink">
          {subject}
        </p>
        <ol className="relative m-0 flex list-none flex-col gap-space-4 p-0">
          <span
            aria-hidden="true"
            className="absolute bottom-[8px] left-[7.5px] top-[8px] w-px bg-band-line"
          />
          {steps.map((step) => (
            <li
              key={step.action}
              className="relative grid grid-cols-[16px_minmax(0,1fr)] gap-x-space-3"
            >
              <span className="pt-[2px]">
                <Marker status={step.status} />
              </span>
              <span className="flex flex-col">
                <span className="sr-only">{statusLabel[step.status]}: </span>
                <span
                  className={`text-[14px] leading-[20px] ${step.status === "review" ? "font-medium text-band-accent" : "text-band-ink"}`}
                >
                  {step.action}
                </span>
                <span className="font-mono text-[12px] leading-[18px] text-band-muted">
                  {step.detail}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="border-0 border-t border-solid border-band-line px-space-6 py-space-4 text-body-sm text-band-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
