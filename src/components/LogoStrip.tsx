export type ClientLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
  displayHeight?: number;
};

const label = "font-mono text-[12px] uppercase leading-[16px] tracking-[0.08em] text-ink-muted";

// Logos ship as single-color alpha masks so marks with white, black or brand
// fills all render in one token color on light and dark surfaces.
export function ClientMark({ logo }: { logo: ClientLogo }) {
  const height = logo.displayHeight ?? 28;
  const mask = `url(${logo.src}) center / contain no-repeat`;
  return (
    <span
      role="img"
      aria-label={logo.name}
      className="block shrink-0 bg-ink-muted"
      style={{
        height,
        width: Math.round((logo.width / logo.height) * height),
        mask,
        WebkitMask: mask,
      }}
    />
  );
}

export function LogoMarquee({
  title = "Trusted by",
  logos,
}: {
  title?: string;
  logos: ClientLogo[];
}) {
  // Each track is at least as wide as the strip and slides left by its own
  // width, so the copy behind it always fills the space it leaves. With
  // reduced motion the first track wraps in place and the copy is hidden.
  const track =
    "m-0 flex min-w-full shrink-0 list-none items-center justify-around gap-space-16 p-0 pr-space-16 animate-[marquee_40s_linear_infinite] group-hover:[animation-play-state:paused]";
  return (
    <div className="flex flex-col items-center gap-space-6">
      <span className={label}>{title}</span>
      <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]">
        <div className="group flex">
          <ul
            className={`${track} motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-space-12 motion-reduce:gap-y-space-6 motion-reduce:pr-0`}
          >
            {logos.map((logo) => (
              <li key={logo.name}>
                <ClientMark logo={logo} />
              </li>
            ))}
          </ul>
          <ul aria-hidden="true" className={`${track} motion-reduce:hidden`}>
            {logos.map((logo) => (
              <li key={logo.name}>
                <ClientMark logo={logo} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
