export type WorkflowStep = { role: "person" | "agent"; action: string };

// Steps are labelled in words. The brand rules out icons for AI (no robot,
// brain or sparkle), so neither role gets one.
const roleLabel = { person: "Person", agent: "Agent" } as const;

function Arrow() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="absolute -bottom-[22px] left-space-6 h-[20px] w-[20px] rotate-90 text-line-strong min-[761px]:-right-[26px] min-[761px]:bottom-auto min-[761px]:left-auto min-[761px]:top-1/2 min-[761px]:-translate-y-1/2 min-[761px]:rotate-0"
    >
      <path
        d="M3 10h13M11.5 5.5 16 10l-4.5 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Track({ label, steps }: { label: string; steps: WorkflowStep[] }) {
  const byHand = steps.filter((step) => step.role === "person").length;
  return (
    <div className="flex flex-col gap-space-4">
      <p className="flex flex-wrap items-baseline gap-x-space-3 gap-y-space-1">
        <span className="font-mono text-eyebrow uppercase text-ink">{label}</span>
        <span className="font-mono text-[12px] leading-[16px] text-ink-muted">
          {byHand} of {steps.length} steps by hand
        </span>
      </p>
      <ol
        aria-label={label}
        className="m-0 grid list-none grid-cols-1 gap-space-6 p-0 min-[761px]:grid-cols-5 min-[761px]:gap-space-8"
      >
        {steps.map((step, index) => {
          const agent = step.role === "agent";
          return (
            <li
              key={index}
              className={`relative grid min-w-0 grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-space-3 rounded-md border border-solid px-space-4 py-space-3 [grid-template-areas:'num_action_role'] min-[761px]:grid-cols-[28px_minmax(0,1fr)] min-[761px]:content-start min-[761px]:p-space-4 min-[761px]:[grid-template-areas:'num_role'_'action_action'] ${
                agent ? "border-action bg-surface-raised" : "border-dashed border-line-strong"
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-[28px] w-[28px] items-center justify-center rounded-sm font-mono text-[12px] leading-[16px] [grid-area:num] ${
                  agent
                    ? "bg-accent text-on-accent"
                    : "border border-solid border-line-strong text-ink-muted"
                }`}
              >
                {index + 1}
              </span>
              <span
                className={`justify-self-end font-mono text-[12px] uppercase leading-[16px] tracking-[0.08em] [grid-area:role] ${
                  agent ? "text-accent" : "text-ink-muted"
                }`}
              >
                {roleLabel[step.role]}
              </span>
              <strong className="text-[14px] font-medium leading-[20px] text-ink [grid-area:action]">
                {step.action}
              </strong>
              {index < steps.length - 1 && <Arrow />}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function WorkflowDemo({
  before,
  after,
  note,
}: {
  before: WorkflowStep[];
  after: WorkflowStep[];
  note: string;
}) {
  return (
    <div className="flex flex-col gap-space-12">
      <Track label="Before" steps={before} />
      <Track label="After" steps={after} />
      <p className="max-w-[60ch] border-0 border-l-2 border-solid border-accent pl-space-4 text-body text-ink">
        {note}
      </p>
    </div>
  );
}
