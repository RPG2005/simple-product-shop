# AGENTS.es.md

[English](./AGENTS.md) · **Español**

## Proyecto

- **Nombre** simple-product-shop
- **Framework** React
- **Lenguaje** TypeScript
- **Herramienta de compilación** Vite
- **Gestor de paquetes** pnpm

## Formato del código

- Usa Prettier como referencia para el formato.
- Usa dos espacios para la sangría.
- Nunca uses tabulaciones para la sangría.
- Usa codificación UTF-8 y finales de línea LF.
- Usa comillas simples en TypeScript y JavaScript.
- Usa comillas dobles en JSX y HTML.
- Omite los puntos y coma en TypeScript y JavaScript.
- Procura que las líneas tengan como máximo 100 caracteres.

## Convenciones de nomenclatura

- Usa el inglés en todos los identificadores del código fuente.
- Usa kebab-case para directorios.
- Usa PascalCase para componentes y páginas de React.
- Usa camelCase para archivos de utilidades de TypeScript.
- Usa camelCase con el prefijo `use` para hooks de React.
- Usa camelCase para variables, funciones y parámetros.
- Usa UPPER_SNAKE_CASE para constantes globales.
- Usa PascalCase para clases, interfaces, tipos y enumeraciones.
- Evita el prefijo `I` en los nombres de interfaces.
- Usa prefijos descriptivos como `is`, `has`, `can` o `should` para las variables booleanas.
- Usa el prefijo `handle` para los manejadores de eventos.
- Usa el prefijo `on` para las propiedades que reciben callbacks de eventos.
- Usa kebab-case para las clases de CSS y las propiedades personalizadas.
- Nombra los archivos de pruebas con el nombre original seguido de `.test.ts` o `.test.tsx`.

## TypeScript

- Mantén activado el modo estricto.
- Evita el uso explícito de `any`.
- Usa `unknown` cuando el tipo sea desconocido.
- Evita las aserciones de tipo inseguras.
- Usa importaciones de solo tipos cuando corresponda.
- Prefiere `readonly` para los datos inmutables.
- Prefiere `const` frente a `let`.
- Nunca uses `var`.

## React

- Prefiere componentes funcionales.
- Mantén cada componente centrado en una sola responsabilidad.
- Extrae la lógica de negocio de los componentes de interfaz.
- Sigue las reglas de los hooks.
- Prefiere nombres descriptivos para componentes y propiedades.

## Pruebas

- Usa Vitest para las pruebas unitarias.
- Sigue el patrón Arrange, Act, Assert.
- Prueba la lógica de negocio de forma independiente de los componentes de interfaz.
- Añade o actualiza las pruebas cuando cambie el comportamiento existente.

## Controles de calidad

Antes de completar cualquier tarea de desarrollo, ejecuta estos comandos.

```bash
pnpm quality:fix
pnpm quality
```

Cuando los cambios afecten al comportamiento de la aplicación, ejecuta las pruebas pertinentes y
la compilación.

Corrige los errores manteniendo activas las reglas de calidad.

Limita las modificaciones a los archivos relacionados con la tarea.

## Git

- Usa Conventional Commits.
- Mantén los commits pequeños y centrados en un cambio.
- Mantén los hooks de Git activos al realizar commits.
- Excluye del historial de Git los archivos generados, las credenciales y los secretos.

## Configuración

- Respeta la configuración existente del proyecto.
- Justifica los cambios en las reglas de lint, formato o TypeScript.
- Instala solo las dependencias necesarias.
- Usa pnpm como gestor de paquetes.
