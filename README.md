# Simple Product Shop

**English** · [Español](./README.es.md)

Starter template for frontend applications built with **React, TypeScript, and Vite**. It includes
automated formatting, linting, type checking, tests, and production builds. The starter screen is a
counter that lets you test an interaction and check that your local setup works.

## Requirements

- **Git** to clone the repository and run its hooks.
- **Node.js 24.17.0** and **pnpm 10.18.3**. GitHub Actions reads both versions from
  [package.json](./package.json). Check yours with `node --version` and `pnpm --version`.

## Quick start

If you are starting a new application, follow the [initialization guide](./doc/initialization.md)
first. If you already have a copy of the repository, open a terminal in its root and run these
commands.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL Vite prints in the terminal, usually `http://localhost:5173`. Click the counter button
on the starter screen to check that the application responds.

## Checks before pushing changes

```bash
pnpm quality
pnpm test:run
pnpm build
```

`pnpm quality` checks formatting, ESLint, Stylelint, and types. `pnpm test:run` runs the test suite
once. `pnpm build` writes the production build to `dist/`. To apply automatic fixes, run
`pnpm quality:fix` and review the diff before repeating the checks.

The [Quality workflow](./.github/workflows/quality.yml) installs dependencies from the lockfile and
runs all three checks on every push or pull request. Open **Actions → Quality** to see the result.

## Project structure

| Path                                                                                                                           | Contents                                                |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| [`index.html`](./index.html)                                                                                                   | Base HTML document, title, language, and favicon.       |
| [`src/main.tsx`](./src/main.tsx)                                                                                               | Application entry point that mounts React.              |
| [`src/App.tsx`](./src/App.tsx) and [`src/App.test.tsx`](./src/App.test.tsx)                                                    | Counter demo and interaction test.                      |
| [`src/index.css`](./src/index.css), [`src/App.css`](./src/App.css), and [`src/assets/`](./src/assets/)                         | Styles and assets imported by the application.          |
| [`public/`](./public/)                                                                                                         | Static files that Vite copies to `dist/`.               |
| [`vite.config.ts`](./vite.config.ts), [`vitest.config.ts`](./vitest.config.ts), and [`src/test/setup.ts`](./src/test/setup.ts) | Build, test environment, and DOM cleanup between tests. |
| [`.husky/`](./.husky/) and [`.github/workflows/quality.yml`](./.github/workflows/quality.yml)                                  | Local Git hooks and GitHub Actions checks.              |

## Documentation

- [Initialize an application](./doc/initialization.md). Copy the template, customize the demo, and set up your environment.
- [Development procedures](./doc/procedures.md). Commands, testing, commits, CI, builds, and troubleshooting.
- [Repository conventions](./AGENTS.md) and [contribution guide](./CONTRIBUTING.md).
- [Code quality handoff](./CODEX-HANDOFF-CODE-QUALITY.md). Historical record of the original proposal.
