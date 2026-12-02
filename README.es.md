# Simple Product Shop

[English](./README.md) · **Español**

Plantilla base para iniciar aplicaciones frontend con **React, TypeScript y Vite**. Incluye
formato, lint, comprobación de tipos, pruebas y compilación automatizados. La pantalla inicial
es un contador que sirve de ejemplo para probar una interacción y verificar que el entorno funciona.

## Requisitos

- **Git** para clonar el repositorio y usar sus hooks.
- **Node.js 24.17.0** y **pnpm 10.18.3**. GitHub Actions toma las versiones de
  [package.json](./package.json). Comprueba las tuyas con `node --version` y `pnpm --version`.

## Inicio rápido

Si vas a crear una aplicación nueva, sigue primero la
[guía de inicialización](./doc/inicializacion.md). Si ya tienes una copia del repositorio, abre
una terminal en su raíz y ejecuta estos comandos.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Abre la URL que muestra Vite en la terminal, normalmente `http://localhost:5173`. En la pantalla
inicial, pulsa el botón del contador para comprobar que la aplicación responde.

## Comprobaciones antes de subir cambios

```bash
pnpm quality
pnpm test:run
pnpm build
```

`pnpm quality` comprueba formato, ESLint, Stylelint y tipos. `pnpm test:run` ejecuta la suite una vez.
`pnpm build` genera la versión de producción en `dist/`. Si necesitas aplicar correcciones
automáticas, ejecuta `pnpm quality:fix` y revisa el diff antes de volver a validar.

El workflow [Quality](.github/workflows/quality.yml) instala las dependencias con el lockfile y
ejecuta estas tres comprobaciones en GitHub Actions con cada push o pull request. Puedes consultar
el resultado en **Actions → Quality**.

## Estructura del proyecto

| Ruta                                                                                                                        | Contenido                                                       |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| [`index.html`](./index.html)                                                                                                | Documento base, título, idioma y favicon.                       |
| [`src/main.tsx`](./src/main.tsx)                                                                                            | Punto de entrada que monta React.                               |
| [`src/App.tsx`](./src/App.tsx) y [`src/App.test.tsx`](./src/App.test.tsx)                                                   | Demo del contador y prueba de interacción.                      |
| [`src/index.css`](./src/index.css), [`src/App.css`](./src/App.css) y [`src/assets/`](./src/assets/)                         | Estilos y recursos importados por la aplicación.                |
| [`public/`](./public/)                                                                                                      | Archivos estáticos que Vite copia a `dist/`.                    |
| [`vite.config.ts`](./vite.config.ts), [`vitest.config.ts`](./vitest.config.ts) y [`src/test/setup.ts`](./src/test/setup.ts) | Compilación, entorno de pruebas y limpieza del DOM entre casos. |
| [`.husky/`](./.husky/) y [`.github/workflows/quality.yml`](./.github/workflows/quality.yml)                                 | Hooks locales y validación en GitHub Actions.                   |

## Documentación

- [Inicializar una aplicación](./doc/inicializacion.md). Cómo copiar la plantilla, personalizar la demo y configurar el entorno.
- [Procedimientos de trabajo](./doc/procedimientos.md). Comandos, pruebas, commits, CI, compilación y resolución de problemas.
- [Convenciones del repositorio](./AGENTS.es.md) y [guía de contribución en inglés](./CONTRIBUTING.md).
- [Transferencia a Codex](./CODEX-HANDOFF-CODE-QUALITY.es.md). Registro histórico de la propuesta original de calidad de código.
