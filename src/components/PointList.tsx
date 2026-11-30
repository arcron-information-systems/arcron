export type Point = { title: string; body: string };

const columnClass = {
  3: "min-[901px]:grid-cols-3",
  4: "min-[641px]:grid-cols-2 min-[1101px]:grid-cols-4",
};

export default function PointList({
  items,
  heading: Heading = "h3",
  columns = 3,
}: {
  items: Point[];
  heading?: "h3" | "h4";
  columns?: 3 | 4;
}) {
  return (
    <ul className={`grid grid-cols-1 gap-space-6 ${columnClass[columns]}`}>
      {items.map((item) => (
        <li
          key={item.title}
          className="flex flex-col gap-space-2 border-0 border-t border-solid border-line pt-space-4"
        >
          <Heading className="text-heading-sm">{item.title}</Heading>
          <p className="text-body-sm text-ink-muted">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}
