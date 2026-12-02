# Simple Product Shop

Sample React and TypeScript shop built with Vite.

## Development

Use Node.js 24.17.0 and pnpm 10.18.3. CI reads both versions from [package.json](./package.json).

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## Validation

```bash
pnpm quality
pnpm test:run
pnpm build
```

Use `pnpm quality:fix` to apply ESLint, Stylelint and Prettier fixes before running the quality gate.

Project conventions and contribution requirements are documented in [AGENTS.md](./AGENTS.md) and
[CONTRIBUTING.md](./CONTRIBUTING.md).
