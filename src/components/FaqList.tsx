export type Faq = { question: string; answer: string };

export default function FaqList({ items }: { items: Faq[] }) {
  return (
    <dl className="flex max-w-[860px] flex-col border-0 border-t border-solid border-line">
      {items.map((item) => (
        <div
          key={item.question}
          className="grid grid-cols-1 gap-space-2 border-0 border-b border-solid border-line py-space-6 min-[761px]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] min-[761px]:gap-space-8"
        >
          <dt className="font-display text-heading-sm text-ink">{item.question}</dt>
          <dd className="text-body text-ink-muted">{item.answer}</dd>
        </div>
      ))}
    </dl>
  );
}
