import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

// The same rule set the old .eslintrc.json used ("next/core-web-vitals"), in
// the flat format ESLint 9 and Next 16 expect. Run it with `npm run lint`;
// `next build` no longer lints.
const eslintConfig = defineConfig([
  ...nextVitals,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
