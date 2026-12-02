# Procedimientos de trabajo

[English](./procedures.md) · **Español**

## Validar un cambio

Ejecuta los comandos desde la raíz del proyecto. Si necesitas aplicar correcciones automáticas, usa
`pnpm quality:fix` y revisa `git diff` antes de validar.

```bash
pnpm quality
pnpm test:run
pnpm build
```

| Comando                               | Uso                                                                                 |
| ------------------------------------- | ----------------------------------------------------------------------------------- |
| `pnpm dev`                            | Arrancar Vite en modo desarrollo. La terminal indica la URL.                        |
| `pnpm format:check` / `pnpm format`   | Comprobar el formato o aplicar Prettier a los archivos que cubre su configuración.  |
| `pnpm lint` / `pnpm lint:fix`         | Ejecutar ESLint o aplicar las correcciones automáticas disponibles.                 |
| `pnpm lint:css` / `pnpm lint:css:fix` | Comprobar el CSS en `src/` con Stylelint o aplicar sus correcciones.                |
| `pnpm typecheck`                      | Comprobar los tipos de la aplicación y las configuraciones de Vite y Vitest.        |
| `pnpm quality` / `pnpm quality:fix`   | Ejecutar las comprobaciones estáticas o aplicar las correcciones de lint y formato. |
| `pnpm test`                           | Trabajar en modo watch en la terminal local.                                        |
| `pnpm test:run`                       | Ejecutar toda la suite una vez.                                                     |
| `pnpm build`                          | Comprobar tipos y generar los archivos de producción en `dist/`.                    |
| `pnpm preview`                        | Servir localmente la compilación existente en `dist/`.                              |

## Escribir y ejecutar pruebas

- Coloca las pruebas junto al código con el sufijo `.test.ts` o `.test.tsx`. La prueba del
  contador muestra cómo renderizar un componente, localizar un botón por su nombre accesible y
  comprobar el resultado de una interacción. [App.test.tsx](../src/App.test.tsx)
- Para ejecutar un archivo concreto, usa `pnpm test:run src/App.test.tsx`.
- Vitest usa `jsdom` para las pruebas de componentes. El archivo de soporte carga los matchers de
  Testing Library y limpia el DOM entre pruebas. [Configuración de Vitest](../vitest.config.ts) ·
  [Setup de pruebas](../src/test/setup.ts)

## Registrar y publicar cambios

1. Revisa los archivos modificados con `git status` y `git diff`. Añade al área de preparación
   los archivos del cambio. Revisa lo que se incluirá con `git diff --staged`.
2. Usa un mensaje de Conventional Commits. Por ejemplo, `git commit -m "docs: explica la inicializacion"`.
3. Sube la rama y abre un pull request cuando el proyecto use revisión de cambios.

El hook `pre-commit` aplica lint y formato a los archivos preparados según su extensión y después
ejecuta la comprobación de tipos y la suite de pruebas. El hook `commit-msg` comprueba el mensaje
con Commitlint. Si un hook falla, corrige el error y vuelve a intentar el commit.
[pre-commit](../.husky/pre-commit) · [commit-msg](../.husky/commit-msg) ·
[Configuración de lint-staged](../lint-staged.config.mjs)

## Gestionar dependencias

Usa `pnpm add nombre-del-paquete` para una dependencia de la aplicación y
`pnpm add -D nombre-del-paquete` para herramientas de desarrollo. Para quitar una dependencia,
usa `pnpm remove nombre-del-paquete`. Revisa y versiona juntos los cambios en
[package.json](../package.json) y [pnpm-lock.yaml](../pnpm-lock.yaml).

Si actualizas Node o pnpm, modifica `engines.node` o `packageManager` según corresponda y
actualiza los requisitos del [README](../README.es.md). Al cambiar de versión mayor de Node,
alinea también `@types/node`. Comprueba la instalación con el lockfile y ejecuta la validación completa.

## Consultar GitHub Actions

En cada push o pull request, el workflow **Quality** instala las dependencias con
`pnpm install --frozen-lockfile` y ejecuta calidad, pruebas y compilación en Linux. En GitHub,
abre **Actions → Quality**, selecciona la ejecución del commit que quieres verificar y despliega
el paso que te interese para consultar su registro.
[Workflow](../.github/workflows/quality.yml) · [Historial de ejecuciones](https://docs.github.com/en/actions/how-tos/monitor-workflows/view-workflow-run-history)

## Probar la compilación de producción

```bash
pnpm build
pnpm preview
```

Abre la URL que indique la terminal, normalmente `http://localhost:4173`. Para publicar la
aplicación en un alojamiento estático, configura ese servicio para servir el contenido de
`dist/`. Si la publicas bajo un subdirectorio, ajusta `base` en
[vite.config.ts](../vite.config.ts) y recompila. Revisa las URL de recursos estáticos que se
formen en JSX, como las referencias al archivo `icons.svg` de la demo, y usa
`import.meta.env.BASE_URL` para incluir el subdirectorio. `pnpm preview` sirve para comprobar la
compilación localmente. [Despliegue de sitios estáticos con Vite](https://vite.dev/guide/static-deploy)

## Resolver problemas habituales

| Síntoma                                     | Qué comprobar                                                                                                                                                        |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| La terminal no reconoce `pnpm`              | Comprueba `node --version` y sigue la [preparación del entorno](./inicializacion.md#preparar-el-entorno-local). Abre una terminal nueva si acabas de instalar pnpm.  |
| Falla la instalación con lockfile congelado | Comprueba la versión de pnpm. Si has cambiado dependencias de forma intencionada, ejecuta `pnpm install` y revisa y guarda juntos `package.json` y `pnpm-lock.yaml`. |
| El puerto habitual está ocupado             | Abre la URL que muestra la terminal o inicia Vite con otro puerto, por ejemplo `pnpm dev --port 5174`.                                                               |
| Los hooks no se ejecutan                    | Comprueba que trabajas en una copia de Git. Ejecuta `pnpm run prepare` y revisa que `git config --get core.hooksPath` devuelva `.husky/_`.                           |
| El workflow falla después de un push        | Abre el primer paso fallido. Reproduce su comando localmente con las versiones declaradas en `package.json` y corrige el error antes de subir otro commit.           |

Vuelve al [README](../README.es.md).
