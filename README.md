# Portafolio de Jose Angel Mate Carias

Aplicación estática bilingüe en React, TypeScript y Vite. Los textos ES/EN están en `src/copy.ts` y el catálogo de proyectos y contribuciones está en `src/projects.ts`. El sitio usa CSS local y tipografías del sistema.

## Vista local

Desde `Portafolio/Web/`, con Node.js 20.19+ en la línea 20 o Node.js 22.12+:

```sh
npm install
npm run dev -- --host 127.0.0.1
```

Abre la dirección local que imprime Vite. Usa `npm ci` si ya existe el archivo de bloqueo. En PowerShell, `npm.cmd` permite ejecutar los mismos comandos cuando la política de ejecución restringe `npm.ps1`.

## Comprobaciones y compilación

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run preview -- --host 127.0.0.1
```

La compilación genera `dist/`. Abre `/portfolio/` en la dirección local que imprime Vite. Esa ruta base coincide con la dirección prevista para el repositorio independiente `Angry548/portfolio`. Las secciones usan anclas y prescinden de reescrituras del servidor.

## Publicación posterior

Bajo aprobación, usa esta carpeta como raíz del repositorio independiente, habilita GitHub Actions como fuente de Pages y ejecuta manualmente el [workflow](.github/workflows/deploy.yml) desde `main`. El workflow comprueba el código, compila el sitio y despliega solo `dist/`. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Vite](https://vite.dev/guide/static-deploy.html#github-pages)

## CV público

La compilación usa la foto optimizada en `src/images/profile.webp`. El original `public/images/profile.png` se conserva localmente y se excluye de Git y de `dist/`.

Después de recibir autorización, coloca las copias saneadas en `src/public-cv/cv-es.pdf` y `src/public-cv/cv-en.pdf` y vuelve a compilar. El sitio detecta cada edición por separado. El botón de inicio lleva a la sección de CV incluso cuando las descargas están pendientes. Revisa texto y metadatos del archivo antes de incorporarlo.
