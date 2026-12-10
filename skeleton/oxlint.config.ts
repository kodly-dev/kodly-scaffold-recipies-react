import { defineConfig } from "oxlint";
import { generatedFiles } from "./scripts/generated-files.mjs";

// TypeScript 7 uses the native type checker; tsgolint shares that compiler.
const typeRules = {
  "typescript/no-explicit-any": "error",
  "typescript/no-unsafe-assignment": "error",
  "typescript/no-unsafe-argument": "error",
  "typescript/no-unsafe-call": "error",
  "typescript/no-unsafe-member-access": "error",
  "typescript/no-unsafe-return": "error",
  "typescript/no-floating-promises": "error",
  "typescript/no-misused-promises": "error",
  "typescript/no-non-null-assertion": "error",
  "typescript/switch-exhaustiveness-check": "error",
} as const;
const generated = generatedFiles();

export default defineConfig({
  plugins: ["typescript", "react", "jsx-a11y", "import"],
  jsPlugins: ["@shadcn/lint"],
  categories: { correctness: "error" },
  ignorePatterns: [
    "node_modules",
    "dist",
    "build",
    "coverage",
    ".tanstack",
    ".kodly*",
  ],
  env: { browser: true, node: true },
  rules: {
    ...typeRules,
    "jsx-a11y/prefer-tag-over-role": "off",
    "react/rules-of-hooks": "error",
    "react/exhaustive-deps": "error",
    "shadcn/no-restyle": ["error", { allow: ["layout"] }],
    "shadcn/no-raw-colors": "error",
    "shadcn/no-arbitrary-values": "error",
    "shadcn/no-inline-styles": "error",
    "shadcn/no-unknown-classes": "error",
    "shadcn/require-static-classes": "error",
  },
  overrides: [
    {
      files: ["src/components/ui/**"],
      rules: {
        "shadcn/no-restyle": "off",
        "shadcn/no-arbitrary-values": "off",
        "shadcn/require-static-classes": "off",
      },
    },
    // Only verified generator output gets type-rule exceptions. Handwritten SDK
    // wrappers remain checked; parsing and the full TypeScript build cover both.
    ...(generated.length
      ? [
          {
            files: generated,
            rules: {
              ...Object.fromEntries(
                Object.keys(typeRules).map((rule) => [rule, "off"] as const),
              ),
              "typescript/no-redundant-type-constituents": "off" as const,
              "typescript/no-base-to-string": "off" as const,
              "typescript/restrict-template-expressions": "off" as const,
              "typescript/no-misused-spread": "off" as const,
            },
          },
        ]
      : []),
  ],
});
