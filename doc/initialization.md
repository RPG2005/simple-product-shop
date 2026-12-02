# Initialize an application

**English** · [Español](./inicializacion.md)

## Get a copy

If GitHub shows **Use this template**, select **Create a new repository**, create your project,
and clone the resulting repository. This copies the files into a repository with its own initial
commit. A repository administrator can enable the button by selecting **Template repository**
under **Settings → General**. [GitHub guide](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template) ·
[Enable the template setting](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository)

If the button is unavailable, create an empty repository in your account or organization and run
these commands. Replace `YOUR-USERNAME` and `my-app` with your own values. This copy keeps the
template's commit history.

```bash
git clone https://github.com/RPG2005/simple-product-shop.git my-app
cd my-app
git remote set-url origin https://github.com/YOUR-USERNAME/my-app.git
git remote -v
```

## Set up the local environment

1. Install and activate the Node version from `engines.node` in [package.json](../package.json).
   Verify it with `node --version`.
2. Use the pnpm version listed under `packageManager` in the same file. If Corepack is available,
   run `corepack enable pnpm` and check `pnpm --version` from the repository root. You can also use
   one of the [pnpm installation methods](https://pnpm.io/10.x/installation).
3. Run `pnpm install --frozen-lockfile`. This installs the versions recorded in the lockfile.
   The `prepare` script sets up the Husky hooks in your Git checkout.
4. Run `pnpm dev`, open the address shown in the terminal, and try the counter button. Stop the
   server with `Ctrl+C`.

## Customize your copy

1. Change `name` in [package.json](../package.json). Update the title, language, and favicon in
   [index.html](../index.html) as appropriate.
2. Replace the demo in [App.tsx](../src/App.tsx) and update the styles and assets your app
   imports. Keep [main.tsx](../src/main.tsx) as the React entry point.
3. Replace [App.test.tsx](../src/App.test.tsx) with a test for an interaction in your app. If you
   extract business logic, you can test it in a `*.test.ts` file next to the function.
4. Update your copy's README to explain its purpose and requirements. Follow the
   [repository conventions](../AGENTS.md) when organizing new code.
5. Run `pnpm quality`, `pnpm test:run`, and `pnpm build`. Commit your changes and publish the
   branch with `git push -u origin main` if you are working on `main`. Verify the result in
   **Actions → Quality** on GitHub.

## Environment variables

The demo starts without environment variables. When your app needs public configuration, add an
`.env.example` with variable names and sample values. Each developer can create an `.env.local`
file in the repository root with their own values. For example:

```dotenv
VITE_API_BASE_URL=https://api.example.com
```

The frontend reads the value through `import.meta.env.VITE_API_BASE_URL`. Vite exposes variables
with the `VITE_` prefix to the client, so reserve that prefix for public values. Store passwords and
private keys in the backend. Git ignores `.env` and its variants, with an exception for
`.env.example`. Restart the development server after editing an environment file.
[Vite environment variables and modes](https://vite.dev/guide/env-and-mode)

Return to the [README](../README.md) or see the [development procedures](./procedures.md).
