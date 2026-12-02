# Inicializar una aplicación

[English](./initialization.md) · **Español**

## Obtener una copia

Si el repositorio muestra el botón **Use this template**, elige **Create a new repository**, crea tu
proyecto y clona el repositorio resultante. Este método copia los archivos y empieza con un commit
propio. La persona administradora del repositorio base puede mostrar esa opción activando
**Template repository** en **Settings → General**. [Guía de GitHub](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template) ·
[Cómo activar la plantilla](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository)

Si el botón aún no está disponible, crea un repositorio vacío en tu cuenta u organización y usa
estos comandos. Sustituye `TU-USUARIO` y `mi-app` por los valores de tu proyecto. El historial de la
plantilla se conserva en esta copia.

```bash
git clone https://github.com/RPG2005/simple-product-shop.git mi-app
cd mi-app
git remote set-url origin https://github.com/TU-USUARIO/mi-app.git
git remote -v
```

## Preparar el entorno local

1. Instala y activa la versión de Node declarada en `engines.node` de
   [package.json](../package.json). Compruébala con `node --version`.
2. Usa la versión de pnpm que indica `packageManager` en ese mismo archivo. Si tienes Corepack
   disponible, ejecuta `corepack enable pnpm` y comprueba la versión con `pnpm --version` desde la
   raíz del repositorio. También puedes usar uno de los
   [métodos de instalación de pnpm](https://pnpm.io/10.x/installation).
3. Ejecuta `pnpm install --frozen-lockfile`. Se instalarán las versiones fijadas en el lockfile y
   el script `prepare` configurará los hooks de Husky en la copia de Git.
4. Ejecuta `pnpm dev`, abre la dirección que aparece en la terminal y prueba el botón del contador.
   Detén el servidor con `Ctrl+C`.

## Personalizar la copia

1. Cambia `name` en [package.json](../package.json) y el título, idioma y favicon en
   [index.html](../index.html) según corresponda.
2. Sustituye la demo en [App.tsx](../src/App.tsx) y adapta los estilos y recursos que importe tu
   aplicación. Mantén [main.tsx](../src/main.tsx) como punto de entrada de React.
3. Sustituye [App.test.tsx](../src/App.test.tsx) por una prueba de una interacción de tu aplicación.
   Si extraes lógica de negocio, puedes probarla en un archivo `*.test.ts` junto a la función.
4. Actualiza el README de la copia con su propósito y sus requisitos. Usa las
   [convenciones del repositorio](../AGENTS.es.md) como referencia al organizar el código nuevo.
5. Ejecuta `pnpm quality`, `pnpm test:run` y `pnpm build`. Registra los cambios con un commit y
   publica la rama con `git push -u origin main` si trabajas desde `main`. Comprueba en
   **Actions → Quality** que también pasa en GitHub.

## Variables de entorno

La demo arranca sin variables de entorno. Cuando la aplicación requiera configuración pública,
añade un `.env.example` con los nombres y los valores de ejemplo. Cada desarrollador puede crear
su propio `.env.local` en la raíz y ajustar los valores. Por ejemplo:

```dotenv
VITE_API_BASE_URL=https://api.example.com
```

El frontend puede leer ese valor como `import.meta.env.VITE_API_BASE_URL`. Vite incluye en el
cliente las variables con prefijo `VITE_`, así que usa ese prefijo solo para valores públicos.
Guarda contraseñas y claves privadas en el backend. Git ignora `.env` y sus variantes, con una
excepción para `.env.example`. Reinicia el servidor de desarrollo si cambias un archivo de
entorno. [Variables de entorno y modos de Vite](https://vite.dev/guide/env-and-mode)

Vuelve al [README](../README.es.md) o consulta los [procedimientos de trabajo](./procedimientos.md).
