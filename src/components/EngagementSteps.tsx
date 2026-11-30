export type EngagementStep = { title: string; body: string; meta: string };

export default function EngagementSteps({
  steps,
}: {
  steps: EngagementStep[];
}) {
  return (
    <ol className="grid grid-cols-1 border-0 border-t border-solid border-line-strong min-[761px]:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="flex min-w-0 flex-col gap-space-2 pr-space-6 pt-space-6"
        >
          <span
            aria-hidden="true"
            className="font-mono text-[12px] leading-[16px] text-accent"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-heading-sm">{step.title}</h3>
          <p className="text-body-sm text-ink-muted">{step.body}</p>
          <span className="font-mono text-[13px] leading-[20px] text-ink">
            {step.meta}
          </span>
        </li>
      ))}
    </ol>
  );
}
