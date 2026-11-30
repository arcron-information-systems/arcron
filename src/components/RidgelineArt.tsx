import { depthStyle } from "./parallax";
import { seededRandom } from "./seeded-random";

const width = 720;
const height = 560;
const rows = 24;
const step = 10;
const overscan = 140;
const accentRow = 15;

const gridSize = 16;
const next = seededRandom(7);
const grid = Array.from({ length: gridSize * gridSize }, next);

function smooth(t: number) {
  return t * t * (3 - 2 * t);
}

function noise(x: number, y: number) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const tx = smooth(x - x0);
  const ty = smooth(y - y0);
  const at = (gx: number, gy: number) =>
    grid[(((gy % gridSize) + gridSize) % gridSize) * gridSize + (((gx % gridSize) + gridSize) % gridSize)];
  const top = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * tx;
  const bottom = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * tx;
  return top + (bottom - top) * ty;
}

function elevation(x: number, row: number) {
  const u = Math.min(1, Math.max(0, x / width));
  const v = row / rows;
  const terrain =
    noise(u * 3, v * 2.2) * 0.6 +
    noise(u * 7, v * 4) * 0.28 +
    noise(u * 16, v * 8) * 0.12;
  const rise = smooth(Math.min(1, Math.max(0, (u - 0.05) / 0.7)));
  return Math.pow(terrain, 2.2) * rise * 260;
}

const ridges = Array.from({ length: rows }, (_, row) => {
  const baseline = 150 + row * 17;
  const points: string[] = [];
  for (let x = -overscan; x <= width + overscan; x += step) {
    points.push(`${x},${(baseline - elevation(x, row)).toFixed(1)}`);
  }
  const line = `M${points.join("L")}`;
  const depth = row / (rows - 1);
  return {
    line,
    fill: `${line}L${width + overscan},${height + overscan}L${-overscan},${height + overscan}Z`,
    opacity: 0.18 + depth * 0.42,
    style: depthStyle(10 + depth * 90, 6 + depth * 34),
  };
});

export default function RidgelineArt({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMaxYMax slice"
      className={className}
    >
      {ridges.map((ridge, row) => (
        <g key={row} style={ridge.style}>
          <path d={ridge.fill} className="fill-band" />
          <path
            d={ridge.line}
            fill="none"
            strokeWidth={row === accentRow ? 1.5 : 1}
            vectorEffect="non-scaling-stroke"
            strokeOpacity={row === accentRow ? 0.9 : ridge.opacity}
            className={row === accentRow ? "stroke-band-accent" : "stroke-band-muted"}
          />
        </g>
      ))}
    </svg>
  );
}
