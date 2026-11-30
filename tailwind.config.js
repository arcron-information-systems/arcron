/** @type {import('tailwindcss').Config} */

const colorTokens = [
  "brand-charcoal",
  "brand-deep",
  "brand-slate",
  "brand-clay",
  "surface",
  "surface-raised",
  "surface-sunken",
  "ink",
  "ink-muted",
  "line",
  "line-strong",
  "action",
  "action-hover",
  "on-action",
  "accent",
  "on-accent",
  "band",
  "band-raised",
  "band-ink",
  "band-muted",
  "band-line",
  "band-accent",
  "on-band-accent",
  "focus",
];

const spaceTokens = [1, 2, 3, 4, 6, 8, 12, 16, 24, 32];

// Values mirror docs/rebrand/arcron-design-system/tokens.json. Sizes are px
// because legacy globals.css sets html font-size to 1.2rem.
const typeStyles = {
  "display-xl": ["60px", { lineHeight: "64px", fontWeight: "700", letterSpacing: "-0.02em" }],
  "display-lg": ["44px", { lineHeight: "50px", fontWeight: "700", letterSpacing: "-0.015em" }],
  "heading-lg": ["32px", { lineHeight: "40px", fontWeight: "600", letterSpacing: "-0.01em" }],
  "heading-md": ["22px", { lineHeight: "30px", fontWeight: "600" }],
  "heading-sm": ["17px", { lineHeight: "24px", fontWeight: "600" }],
  "body-lg": ["19px", { lineHeight: "30px", fontWeight: "400" }],
  body: ["16px", { lineHeight: "26px", fontWeight: "400" }],
  "body-sm": ["14px", { lineHeight: "22px", fontWeight: "400" }],
  label: ["15px", { lineHeight: "20px", fontWeight: "500" }],
  eyebrow: ["12px", { lineHeight: "16px", fontWeight: "500", letterSpacing: "0.08em" }],
  data: ["14px", { lineHeight: "20px", fontWeight: "400" }],
  metric: ["36px", { lineHeight: "40px", fontWeight: "500", letterSpacing: "-0.02em" }],
};

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "!./app/proposals/**/*",
  ],
  darkMode: "media",
  theme: {
    extend: {
      colors: Object.fromEntries(
        colorTokens.map((name) => [name, `var(--${name})`]),
      ),
      // Named `space-N` (e.g. `p-space-4`) so the default numeric scale used by
      // legacy sections keeps its current size.
      spacing: {
        ...Object.fromEntries(
          spaceTokens.map((n) => [`space-${n}`, `var(--space-${n})`]),
        ),
        header: "var(--header-height)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
      },
      boxShadow: {
        header: "var(--shadow-header)",
        raised: "var(--shadow-raised)",
      },
      maxWidth: {
        container: "var(--container)",
        measure: "var(--measure)",
      },
      fontFamily: {
        display: "var(--font-display)",
        sans: "var(--font-sans)",
        mono: "var(--font-mono)",
      },
      fontSize: typeStyles,
    },
  },
  corePlugins: {
    // Keep existing CSS behavior stable; enable later if desired.
    preflight: false,
  },
  plugins: [],
};
