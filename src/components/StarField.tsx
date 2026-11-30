import { depthStyle } from "./parallax";
import { seededRandom } from "./seeded-random";

const width = 1200;
const height = 640;
const twinkleSeconds = 4;
const next = seededRandom(23);

const layers = [
  { count: 70, radius: [0.5, 0.9], opacity: [0.2, 0.45], shift: [14, 8] },
  { count: 45, radius: [0.8, 1.2], opacity: [0.3, 0.6], shift: [30, 16] },
  { count: 20, radius: [1.1, 1.6], opacity: [0.45, 0.8], shift: [52, 26] },
].map((layer, index) => ({
  parallax: depthStyle(layer.shift[0], layer.shift[1]),
  twinkle: {
    animation: `twinkle ${twinkleSeconds}s ease-in-out ${(-twinkleSeconds * index) / 3}s infinite`,
  },
  stars: Array.from({ length: layer.count }, () => {
    const between = ([min, max]: number[]) => min + next() * (max - min);
    return {
      cx: (next() * width).toFixed(1),
      cy: (next() * height).toFixed(1),
      r: between(layer.radius).toFixed(2),
      opacity: between(layer.opacity).toFixed(2),
    };
  }),
}));

// Each layer is its own HTML box so the zoom, twinkle and parallax run as
// composited transforms and opacity instead of repainting the SVG every frame.
export default function StarField({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`origin-center will-change-transform ${className}`}
      style={{ animation: "zoom 16s ease-in-out infinite alternate" }}
    >
      {layers.map((layer, index) => (
        <div
          key={index}
          className="absolute inset-0 will-change-transform"
          style={layer.parallax}
        >
          <div className="absolute inset-0 will-change-[opacity]" style={layer.twinkle}>
            <svg
              viewBox={`0 0 ${width} ${height}`}
              preserveAspectRatio="xMidYMid slice"
              className="h-full w-full fill-band-ink"
            >
              {layer.stars.map((star, i) => (
                <circle
                  key={i}
                  cx={star.cx}
                  cy={star.cy}
                  r={star.r}
                  fillOpacity={star.opacity}
                />
              ))}
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
}
