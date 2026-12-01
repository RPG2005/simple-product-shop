# Contributing

## Requirements

- Use pnpm for dependency and script execution.
- Use TypeScript strict mode and keep React components focused.
- Keep source identifiers in English and follow the conventions in `AGENTS.md`.

## Development

```bash
pnpm install
pnpm dev
```

## Validation

Run the complete local quality gate before submitting a change:

```bash
pnpm quality:fix
pnpm quality
pnpm test:run
pnpm build
```

Do not disable lint, format, style or type-check rules to hide errors. Keep commit subjects compatible
with Conventional Commits.
