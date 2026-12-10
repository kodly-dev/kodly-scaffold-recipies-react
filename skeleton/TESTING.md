# Project checks

Install the declared package manager and run `pnpm install` once to create the lockfile.
Commit that lockfile; subsequent local and CI installs use `pnpm install --frozen-lockfile`.

`pnpm check` runs the build/type check, type-aware Oxlint, shadcn design rules, Stylelint, Prettier, duplicate detection and Vitest tests.
Each step is also a package script and fails with its original exit code. All tool
versions, rules and tests are owned by this repository and run without Kodly.

- `pnpm lint` checks TypeScript 7 types, unsafe `any`, promises, React Hooks, accessibility and shadcn design conventions.
- `pnpm lint:styles` checks CSS and requires tokens for colours outside theme token definitions.
- `pnpm format:check` checks formatting; `pnpm format` applies it explicitly.
- `pnpm check:duplicates` checks handwritten source at a 0.5% threshold with 50-token blocks.
- `pnpm test` runs unit and component tests in `tests/` and `src/` once; it fails if no tests exist. Use `pnpm test:watch` while developing.
- `pnpm check` runs every gate. A failure stops the command with a nonzero exit code.

The SDK generator invokes the installed formatter. `scripts/generated-files.mjs`
identifies generated transport by both its filename and Hey API banner. Only those
files receive the transport-specific lint allowances and duplication exclusion;
handwritten wrappers remain checked. Compilation and formatting still cover generated code.
Use the existing OpenAPI configuration when the backend changes.

Browser/API acceptance suites can be added with project-local dependencies and
configuration when needed. Save their test cases in source so they also run in CI;
do not import test tools from a Kodly scratch directory.

The app and type-aware linter use TypeScript 7. The pinned Hey API generator still
uses the older JavaScript compiler API internally. `.pnpmfile.cjs` gives only that
package a private TypeScript 6.0.3 dependency; it never changes the app compiler.
Remove this scoped hook once Hey API supports the TypeScript 7 compiler API.
