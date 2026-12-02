# AGENTS.md

**English** · [Español](./AGENTS.es.md)

## Project

- Name: simple-product-shop
- Framework: React
- Language: TypeScript
- Build tool: Vite
- Package manager: pnpm

## Code formatting

- Use Prettier as the source of truth for formatting.
- Use two spaces for indentation.
- Never use tabs for indentation.
- Use UTF-8 encoding and LF line endings.
- Use single quotes in TypeScript and JavaScript.
- Use double quotes in JSX and HTML.
- Do not use semicolons in TypeScript or JavaScript.
- Prefer a maximum line width of 100 characters.

## Naming conventions

- Use English for all source code identifiers.
- Directories: kebab-case.
- React components and pages: PascalCase.
- TypeScript utility files: camelCase.
- React hooks: camelCase with the use prefix.
- Variables, functions and parameters: camelCase.
- Global constants: UPPER_SNAKE_CASE.
- Classes, interfaces, types and enums: PascalCase.
- Do not prefix interface names with I.
- Boolean variables should use descriptive prefixes such as is, has, can or should.
- Event handlers should use the handle prefix.
- Event callback props should use the on prefix.
- CSS classes and custom properties: kebab-case.
- Test files must use the original filename followed by .test.ts or .test.tsx.

## TypeScript

- Keep strict mode enabled.
- Avoid explicit any.
- Use unknown when the type is not known.
- Avoid unsafe type assertions.
- Use type-only imports when appropriate.
- Prefer readonly for immutable data.
- Prefer const over let.
- Never use var.

## React

- Prefer functional components.
- Keep components focused on a single responsibility.
- Extract business logic from UI components.
- Follow the Rules of Hooks.
- Prefer descriptive component and property names.

## Testing

- Use Vitest for unit tests.
- Follow the Arrange, Act, Assert pattern.
- Test business logic independently from UI components.
- Add or update tests when modifying existing behavior.

## Quality gates

Before completing any development task, run:

```bash
pnpm quality:fix
pnpm quality
```

Run the relevant tests and build when changes affect application behavior.

Do not disable quality rules to hide errors.

Do not modify unrelated files.

## Git

- Use Conventional Commits.
- Keep commits small and focused.
- Do not bypass Git hooks.
- Do not commit generated files, credentials or secrets.

## Configuration

- Respect existing project configuration.
- Do not change linting, formatting or TypeScript rules without justification.
- Do not install unnecessary dependencies.
- Use pnpm instead of npm or yarn.
