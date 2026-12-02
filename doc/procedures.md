# Development procedures

**English** · [Español](./procedimientos.md)

## Validate a change

Run the commands from the repository root. To apply automatic fixes, run `pnpm quality:fix` and
review `git diff` before running the checks.

```bash
pnpm quality
pnpm test:run
pnpm build
```

| Command                               | Purpose                                                                       |
| ------------------------------------- | ----------------------------------------------------------------------------- |
| `pnpm dev`                            | Start Vite in development mode. The terminal prints the URL.                  |
| `pnpm format:check` / `pnpm format`   | Check formatting or apply Prettier to the files covered by its configuration. |
| `pnpm lint` / `pnpm lint:fix`         | Run ESLint or apply its available fixes.                                      |
| `pnpm lint:css` / `pnpm lint:css:fix` | Check CSS in `src/` with Stylelint or apply its fixes.                        |
| `pnpm typecheck`                      | Check types in the application and in the Vite and Vitest configs.            |
| `pnpm quality` / `pnpm quality:fix`   | Run static checks or apply lint and formatting fixes.                         |
| `pnpm test`                           | Run tests in watch mode in a local terminal.                                  |
| `pnpm test:run`                       | Run the full test suite once.                                                 |
| `pnpm build`                          | Check types and generate production files in `dist/`.                         |
| `pnpm preview`                        | Serve the existing build in `dist/` locally.                                  |

## Write and run tests

- Place tests beside the code they cover and use the `.test.ts` or `.test.tsx` suffix. The counter
  test shows how to render a component, find a button by its accessible name, and check the
  result of the interaction. [App.test.tsx](../src/App.test.tsx)
- To run a particular file, use `pnpm test:run src/App.test.tsx`.
- Vitest uses `jsdom` for component tests. The setup file loads Testing Library matchers and
  clears the DOM between tests. [Vitest configuration](../vitest.config.ts) ·
  [Test setup](../src/test/setup.ts)

## Commit and publish changes

1. Review changes with `git status` and `git diff`. Stage the files for your change and use
   `git diff --staged` to check what the commit will contain.
2. Use a Conventional Commits message, for example `git commit -m "docs: explain project setup"`.
3. Push your branch and open a pull request if the project uses code review.

The `pre-commit` hook lints and formats staged files based on their extension, then checks types
and runs the test suite. The `commit-msg` hook validates the message with Commitlint. If a hook
fails, fix the error and retry the commit. [pre-commit](../.husky/pre-commit) ·
[commit-msg](../.husky/commit-msg) · [lint-staged configuration](../lint-staged.config.mjs)

## Manage dependencies

Use `pnpm add package-name` for an application dependency and `pnpm add -D package-name` for a
development tool. To remove a dependency, run `pnpm remove package-name`. Review and commit changes
to [package.json](../package.json) and [pnpm-lock.yaml](../pnpm-lock.yaml) together.

When updating Node or pnpm, change `engines.node` or `packageManager` as appropriate and update
the requirements in the [README](../README.md). When changing the Node major version, also align
`@types/node`. Verify installation with the lockfile and run the full set of checks.

## Check GitHub Actions

On every push or pull request, the **Quality** workflow installs dependencies using
`pnpm install --frozen-lockfile` and runs quality checks, tests, and the build on Linux. Open
**Actions → Quality** on GitHub, select the run for your commit, and expand a step to read its log.
[Workflow](../.github/workflows/quality.yml) ·
[Workflow run history](https://docs.github.com/en/actions/how-tos/monitor-workflows/view-workflow-run-history)

## Preview the production build

```bash
pnpm build
pnpm preview
```

Open the URL printed in the terminal, usually `http://localhost:4173`. To deploy the application
to a static host, configure it to serve the contents of `dist/`. If you deploy under a subpath,
set `base` in [vite.config.ts](../vite.config.ts) and rebuild. Check static asset URLs constructed
in JSX, such as the demo's references to `icons.svg`, and use `import.meta.env.BASE_URL` to include
the subpath. Use `pnpm preview` to check the build locally.
[Vite static deployment guide](https://vite.dev/guide/static-deploy)

## Troubleshoot common problems

| Symptom                                   | What to check                                                                                                                                                       |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The terminal cannot find `pnpm`           | Check `node --version` and follow the [local setup instructions](./initialization.md#set-up-the-local-environment). Open a new terminal if you just installed pnpm. |
| Installation fails with a frozen lockfile | Check the pnpm version. If you changed dependencies intentionally, run `pnpm install`, then review and commit `package.json` and `pnpm-lock.yaml` together.         |
| The default port is busy                  | Open the URL printed in the terminal or start Vite on a different port with `pnpm dev --port 5174`.                                                                 |
| Hooks do not run                          | Check that you are in a Git checkout. Run `pnpm run prepare` and check that `git config --get core.hooksPath` returns `.husky/_`.                                   |
| The workflow fails after a push           | Open the first failing step. Reproduce its command locally with the versions specified in `package.json` and fix the error before pushing another commit.           |

Return to the [README](../README.md).
