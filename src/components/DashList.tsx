export default function DashList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-space-2">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-space-4 text-body text-ink-muted before:absolute before:left-0 before:top-[12px] before:h-px before:w-[6px] before:bg-ink-muted before:content-['']"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
