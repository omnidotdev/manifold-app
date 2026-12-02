import type { KnipConfig } from "knip";

/**
 * Knip configuration.
 * @see https://knip.dev/overview/configuration
 *
 * NOTE: Many lib files are intentionally unused in the template.
 * They serve as reference patterns for Omni products to adopt.
 */
const knipConfig: KnipConfig = {
  entry: [
    "src/routes/**/*.{ts,tsx}",
    "src/router.tsx",
    "src/lib/graphql/graphqlFetch.ts",
  ],
  project: ["src/**/*.{ts,tsx,css}"],
  // based on https://knip.dev/reference/plugins/graphql-codegen
  "graphql-codegen": {
    config: ["package.json", "src/lib/graphql/codegen.config.ts"],
  },
  // used for proper management of Thornberry components, see https://knip.dev/reference/configuration#ignoreexportsusedinfile
  ignoreExportsUsedInFile: true,
  ignore: [
    "**/*.gen.*",
    "**/generated/**",
    "src/test/**",
    "src/__tests__/**",
    "**/*.test.{ts,tsx}",
    // Reference patterns - unused in template but available for adoption
    "src/components/ui/dialog.tsx",
    "src/components/ui/label.tsx",
    "src/components/ui/select.tsx",
    "src/components/ui/switch.tsx",
    "src/components/ui/textarea.tsx",
    "src/lib/providers/**",
    "src/lib/warden/**",
    "src/lib/context/workspace.context.tsx",
    "src/lib/manifold/**",
    "src/lib/util/**",
    "src/components/namespace/**",
    "src/lib/config/env.config.ts",
    "src/server/functions/authorization.ts",
    "src/server/functions/entitlements.ts",
  ],
  ignoreDependencies: [
    // used by src/lib/graphql/queryCost.test.ts (test files are ignored above)
    "@escape.tech/graphql-armor-cost-limit",
    "dotenv",
    "@faker-js/faker",
    "@happy-dom/global-registrator",
    "@testing-library/jest-dom",
    "@testing-library/dom",
    "@testing-library/react",
    "happy-dom",
  ],
  tags: ["-knipignore"],
};

export default knipConfig;
