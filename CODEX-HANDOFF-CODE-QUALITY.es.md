# Transferencia a Codex — Calidad de código

[English](./CODEX-HANDOFF-CODE-QUALITY.md) · **Español**

> Registro histórico de la propuesta original de calidad de código. Para la configuración y las
> comprobaciones vigentes, consulta el [README](./README.es.md) y las
> [convenciones del repositorio](./AGENTS.es.md).

## Proyecto

- Workspace: MasterIA (el usuario lo denomina MaterIA en la solicitud).
- Proyecto: `calidad/simple-product-shop`.
- Ruta probable en Windows: `C:\docker\MasterIA\calidad\simple-product-shop` (verificar).
- Stack: Vite, React, TypeScript, pnpm. Tailwind y Vitest: comprobar instalación actual.

## Objetivo

Homogeneizar formato, nomenclatura, calidad y validaciones de HTML, CSS, TS, TSX, JS, JSON, YAML y Markdown. Aplicar las reglas tanto al código manual como al generado por IA.

## Instrucción para Codex

Inspecciona primero package.json, lockfile, configuración ESLint, TypeScript, Vite, Tailwind, Vitest, Git y VS Code. Conserva configuraciones existentes y cambios del usuario. No cambies de rama si hay trabajo pendiente ni hagas commits sin autorización. Propón un plan y aplica cambios compatibles con las versiones instaladas. No añadas dependencias duplicadas.

## Convenciones acordadas como propuesta

- UTF-8, LF, 2 espacios, sin tabuladores, salto final y sin espacios sobrantes (excepto Markdown cuando sean significativos).
- Prettier: printWidth 100, semi false, singleQuote true, jsxSingleQuote false, trailingComma all, arrowParens always, bracketSpacing true, endOfLine lf.
- Identificadores en inglés. Variables, funciones y parámetros camelCase; componentes, clases, interfaces, tipos y enums PascalCase; constantes globales UPPER_SNAKE_CASE; sin prefijo I en interfaces.
- Booleanos descriptivos is/has/can/should; manejadores handle; callbacks on; hooks use.
- Directorios kebab-case; componentes y páginas PascalCase.tsx; main.tsx e index.tsx excepciones; utilidades y hooks camelCase.ts; tipos product.types.ts; tests con sufijo .test.ts(x); CSS general kebab-case, CSS Modules ProductCard.module.css; imágenes y HTML kebab-case.
- CSS: clases, IDs, propiedades personalizadas y keyframes kebab-case. Respetar sintaxis de Tailwind y excepciones de terceros.
- Conventional Commits.

## Implementación

1. Crear o actualizar .editorconfig, .gitattributes, .prettierrc.json y .prettierignore. Excluir lockfiles, dependencias, dist, coverage y archivos generados. Preservar finales CRLF para .bat/.cmd si corresponde.
2. Ampliar ESLint Flat Config existente: preservar reglas Vite, React Hooks y Refresh. Instalar prettier, eslint-config-prettier y eslint-plugin-check-file si faltan. Configurar naming-convention, consistent-type-imports, no-explicit-any, no-unused-vars, no-var, prefer-const, eqeqeq, no-debugger, curly. Configurar nombres de archivos y carpetas, contemplando declaraciones .d.ts, tests y excepciones reales. Añadir comprobación de archivos no TS mediante una herramienta compatible si es necesario. Verificar los patrones con ejemplos válidos e inválidos; no asumir que ESLint renombra archivos.
3. Configurar stylelint y stylelint-config-standard; comprobar reglas y directivas específicas de la versión Tailwind. Si Tailwind 4 está instalado, incorporar prettier-plugin-tailwindcss con tailwindStylesheet apuntando al CSS principal real. Añadir HTMLHint si se requiere validación HTML adicional.
4. Revisar tsconfig.app.json: strict, noUnusedLocals, noUnusedParameters, noImplicitReturns, noFallthroughCasesInSwitch, noUncheckedIndexedAccess, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, allowUnreachableCode false, allowUnusedLabels false. Evaluar impacto y conservar opciones Vite. No relajar reglas para ocultar errores.
5. Configurar .vscode/settings.json y extensions.json: Prettier al guardar, ESLint y Stylelint fixes, 2 espacios, LF, regla visual 100, extensiones Prettier, ESLint, EditorConfig, Stylelint, Tailwind (si procede), Vitest (si procede). Comprobar soporte del formateador por lenguaje.
6. Añadir scripts conservando los existentes: format (prettier . --write), format:check (prettier . --check), lint (eslint . --max-warnings 0), lint:fix (eslint . --fix), lint:css y lint:css:fix (stylelint src/**/*.css), typecheck (tsc -b), quality (format:check + lint + lint:css + typecheck), quality:fix (lint:fix + lint:css:fix + format). Ajustar según archivos reales y plataforma.
7. Configurar Husky + lint-staged: pre-commit comprueba solo archivos staged, ESLint/Stylelint según extensión y Prettier. Commitlint con @commitlint/config-conventional y commit-msg. No ejecutar inicializaciones destructivas sobre hooks existentes.
8. Crear o ampliar AGENTS.md y CONTRIBUTING.md con convenciones anteriores, reglas de React, separación lógica/UI, tests AAA, pnpm, prohibición de cambios ajenos al objetivo y controles de calidad. No sobrescribir instrucciones existentes.
9. Crear workflow GitHub Actions de calidad con versiones Node y pnpm compatibles, instalación frozen-lockfile, pnpm quality, tests no interactivos y build. Verificar acciones vigentes.
10. Ejecutar validaciones: pnpm quality:fix (solo en alcance autorizado), pnpm quality, tests y build. Documentar resultados y errores pendientes. Revisar git diff.

## Ejemplo de referencia

```ts
export interface CartItem {
  readonly price: number
  readonly quantity: number
}

export function calculateSubtotal(items: readonly CartItem[]): number {
  return items.reduce((subtotal, { price, quantity }) => subtotal + price * quantity, 0)
}
```

Test de Vitest: artículos de 10 x 2 y 5.5 x 1 deben sumar 25.5; patrón Arrange, Act, Assert. No modificar la lógica existente solo por este ejemplo.

## Estado y límites

Esta es una transferencia de las propuestas de la conversación, no una configuración ya aplicada ni validada. No se ha inspeccionado el repositorio desde el chat. La versión exacta de dependencias, rama activa y reglas existentes deben confirmarse en Codex. La propuesta anterior de ESLint permitía algunas excepciones de nomenclatura amplias; revisar y probar antes de afirmar cumplimiento completo. No se han ejecutado tests.

## Resultado esperado

Configuraciones reproducibles y compatibles, documentación de convenciones, controles locales y CI, listado de archivos modificados, resultados reales de validación y problemas pendientes. Mantener el proyecto apto para reutilizar como plantilla Vite React TS en el futuro.
