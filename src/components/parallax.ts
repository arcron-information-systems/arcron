import { CSSProperties } from "react";

export function depthStyle(x: number, y: number): CSSProperties {
  return {
    transform: `translate(calc(var(--mx, 0) * ${x}px), calc(var(--my, 0) * ${y}px))`,
    transition: "transform 900ms cubic-bezier(0.2, 0.7, 0.2, 1)",
  };
}
