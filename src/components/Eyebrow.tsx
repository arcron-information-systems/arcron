export default function Eyebrow({
  children,
  onBand = false,
}: {
  children: React.ReactNode;
  onBand?: boolean;
}) {
  const tone = onBand
    ? "text-band-muted before:text-band-accent"
    : "text-ink-muted before:text-accent";
  return (
    <span
      className={`inline-flex gap-[0.5em] font-mono text-eyebrow uppercase before:content-['//'] ${tone}`}
    >
      {children}
    </span>
  );
}
