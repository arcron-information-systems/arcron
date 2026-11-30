export type ComparisonRow = { label: string; values: string[]; us: string };

const us = "Arcron";

export default function ComparisonTable({
  caption,
  options,
  rows,
}: {
  caption: string;
  options: string[];
  rows: ComparisonRow[];
}) {
  const cell = "border-0 border-b border-solid border-line p-space-4 text-left align-top";
  const usCell =
    "bg-surface font-medium text-ink shadow-[inset_2px_0_0_var(--accent),inset_-1px_0_0_var(--line)]";
  const optionLabel = "font-mono text-[12px] uppercase leading-[16px] tracking-[0.08em]";

  return (
    <>
      {/* Phones: one block per question, so the Arcron answer is never off
          screen in a column you have to scroll sideways to find. */}
      <div
        role="group"
        aria-label={caption}
        className="flex flex-col gap-space-4 min-[761px]:hidden"
      >
        {rows.map((row) => (
          <section
            key={row.label}
            className="overflow-hidden rounded-lg border border-solid border-line bg-surface-raised"
          >
            <h3 className="border-0 border-b border-solid border-line bg-surface-sunken px-space-4 py-space-3 text-heading-sm text-ink">
              {row.label}
            </h3>
            <dl className="flex flex-col">
              {row.values.map((value, index) => (
                <div
                  key={options[index]}
                  className="flex flex-col gap-space-1 border-0 border-b border-solid border-line px-space-4 py-space-3"
                >
                  <dt className={`${optionLabel} text-ink-muted`}>{options[index]}</dt>
                  <dd className="text-body-sm text-ink-muted">{value}</dd>
                </div>
              ))}
              <div className="flex flex-col gap-space-1 bg-surface px-space-4 py-space-3 shadow-[inset_2px_0_0_var(--accent)]">
                <dt className={`${optionLabel} text-ink`}>{us}</dt>
                <dd className="text-body-sm font-medium text-ink">{row.us}</dd>
              </div>
            </dl>
          </section>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-lg border border-solid border-line bg-surface-raised min-[761px]:block">
        <table className="w-full min-w-[680px] text-body-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <td className={`${cell} bg-surface-sunken`} />
              {options.map((option) => (
                <th
                  key={option}
                  scope="col"
                  className={`${cell} bg-surface-sunken font-display text-[15px] font-semibold leading-[20px] text-ink`}
                >
                  {option}
                </th>
              ))}
              <th
                scope="col"
                className={`${cell} bg-action font-display text-[15px] font-semibold leading-[20px] text-on-action`}
              >
                {us}
              </th>
            </tr>
          </thead>
          <tbody className="[&>tr:last-child>*]:border-b-0">
            {rows.map((row) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  className={`${cell} w-[18%] font-medium text-ink-muted`}
                >
                  {row.label}
                </th>
                {row.values.map((value, index) => (
                  <td key={index} className={`${cell} text-ink-muted`}>
                    {value}
                  </td>
                ))}
                <td className={`${cell} ${usCell}`}>{row.us}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
