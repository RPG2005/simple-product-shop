# Codex handoff for code quality

**English** · [Español](./CODEX-HANDOFF-CODE-QUALITY.es.md)

> Historical record of the original code quality proposal. For current setup and checks, see the
> [README](./README.md) and [repository conventions](./AGENTS.md).

## Project

- **Workspace** `MasterIA`, referred to as `MaterIA` in the original request.
- **Project** `calidad/simple-product-shop`.
- **Likely Windows path** `C:\docker\MasterIA\calidad\simple-product-shop`. Verify it first.
- **Stack** Vite, React, TypeScript, and pnpm. Check whether Tailwind and Vitest are installed.

## Objective

Standardize formatting, naming, and validation across HTML, CSS, TS, TSX, JS, JSON, YAML, and
Markdown. Apply the same rules to handwritten and AI-generated code.

## Instructions for Codex

Start by inspecting `package.json`, the lockfile, and the ESLint, TypeScript, Vite, Tailwind,
Vitest, Git, and VS Code configurations. Preserve the existing configuration and the user's
changes. Avoid switching branches while work is pending and obtain authorization before making
commits. Propose a plan and apply changes compatible with the installed versions. Avoid duplicate
dependencies.

## Proposed conventions

- Use UTF-8, LF line endings, two spaces, a final newline, and no tabs or trailing whitespace.
  Preserve significant trailing whitespace in Markdown.
- Set Prettier to `printWidth: 100`, `semi: false`, `singleQuote: true`, `jsxSingleQuote: false`,
  `trailingComma: all`, `arrowParens: always`, `bracketSpacing: true`, and `endOfLine: lf`.
- Use English identifiers. Use camelCase for variables, functions, and parameters, PascalCase for
  components, classes, interfaces, types, and enums, and UPPER_SNAKE_CASE for global constants.
  Avoid the `I` prefix on interfaces.
- Use descriptive prefixes such as `is`, `has`, `can`, and `should` for booleans. Prefix event
  handlers with `handle`, callbacks with `on`, and hooks with `use`.
- Use kebab-case for directories. Name component and page files in PascalCase, with `main.tsx`
  and `index.tsx` as exceptions. Use camelCase for utilities and hooks, names such as
  `product.types.ts` for types, and the `.test.ts` or `.test.tsx` suffix for tests. Use
  kebab-case for general CSS files, images, and HTML. Name CSS Modules like `ProductCard.module.css`.
- Use kebab-case for CSS classes, IDs, custom properties, and keyframes. Respect Tailwind syntax
  and third-party naming exceptions.
- Use Conventional Commits.

## Implementation plan

1. Create or update `.editorconfig`, `.gitattributes`, `.prettierrc.json`, and `.prettierignore`.
   Exclude lockfiles, dependencies, `dist`, `coverage`, and generated files from formatting.
   Preserve CRLF line endings for `.bat` and `.cmd` files where appropriate.
2. Extend the existing ESLint flat configuration and keep the Vite, React Hooks, and React
   Refresh rules. Install Prettier, `eslint-config-prettier`, and `eslint-plugin-check-file`
   if missing. Configure naming, type-only imports, and rules such as `no-explicit-any`,
   `no-unused-vars`, `no-var`, `prefer-const`, `eqeqeq`, `no-debugger`, and `curly`. Check file
   and directory names, accounting for `.d.ts`, test files, and legitimate exceptions. Add
   checks for non-TypeScript files with a compatible tool if needed. Verify naming patterns
   with valid and invalid examples. Rename files yourself when ESLint reports a naming issue.
3. Configure Stylelint and `stylelint-config-standard`. Check the rules and directives for the
   installed Tailwind version. If Tailwind 4 is installed, configure `prettier-plugin-tailwindcss`
   and point `tailwindStylesheet` to the actual main stylesheet. Add HTMLHint if the project
   needs further HTML validation.
4. Review `tsconfig.app.json` for `strict`, `noUnusedLocals`, `noUnusedParameters`,
   `noImplicitReturns`, `noFallthroughCasesInSwitch`, `noUncheckedIndexedAccess`,
   `exactOptionalPropertyTypes`, `forceConsistentCasingInFileNames`, and both
   `allowUnreachableCode` and `allowUnusedLabels` set to `false`. Assess the impact and preserve
   the Vite options. Address errors while keeping the agreed rules.
5. Configure `.vscode/settings.json` and `.vscode/extensions.json` for Prettier on save, ESLint
   and Stylelint fixes, two spaces, LF, and a ruler at column 100. Recommend the Prettier, ESLint,
   EditorConfig, Stylelint, and applicable Tailwind and Vitest extensions. Check formatter
   support for each language.
6. Preserve existing scripts and add `format` (`prettier . --write`), `format:check`
   (`prettier . --check`), `lint` (`eslint . --max-warnings 0`), `lint:fix` (`eslint . --fix`),
   `lint:css` and `lint:css:fix` for `src/**/*.css`, and `typecheck` (`tsc -b`). Run format,
   ESLint, Stylelint, and type checks through `quality`. Run ESLint fixes, Stylelint fixes, and
   formatting through `quality:fix`. Adapt the commands to the actual files and platform.
7. Set up Husky and lint-staged to run ESLint, Stylelint, or Prettier on staged files according
   to their extension. Validate commit messages with `@commitlint/config-conventional` in
   `commit-msg`. Preserve existing hooks during setup.
8. Add or extend `AGENTS.md` and `CONTRIBUTING.md` with the conventions, React guidance, separation
   of business logic and UI, Arrange, Act, Assert tests, pnpm, focused changes, and quality checks.
   Preserve existing instructions.
9. Add a GitHub Actions quality workflow with compatible versions of Node and pnpm, a frozen
   lockfile install, `pnpm quality`, non-interactive tests, and a build. Verify the action versions.
10. Run `pnpm quality:fix` within the authorized scope, followed by `pnpm quality`, tests, and a
    build. Review the Git diff and record results and any outstanding errors.

## Reference example

```ts
export interface CartItem {
  readonly price: number
  readonly quantity: number
}

export function calculateSubtotal(items: readonly CartItem[]): number {
  return items.reduce((subtotal, { price, quantity }) => subtotal + price * quantity, 0)
}
```

A Vitest test using Arrange, Act, Assert should verify that two items priced at 10 and one priced
at 5.5 produce a subtotal of 25.5. Keep existing application logic unless the requested work calls
for a change.

## Status when this document was written

The original handoff recorded proposals from the conversation before implementation or validation.
The chat had not inspected the repository or run tests. It asked Codex to confirm the installed
dependency versions, active branch, and effective rules. An earlier ESLint proposal allowed some
broad naming exceptions that would need review and testing before claiming full enforcement.

## Expected outcome

Reproducible, compatible configuration, documented conventions, local and CI checks, a list of
changed files, actual validation results, and any remaining issues. Keep the project reusable as a
Vite, React, and TypeScript template.
