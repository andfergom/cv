# CV · Andrés Fernández

Mi currículum en formato web, hecho con React y Vite.

Web: https://andfergom.github.io/cv/

## Arrancarlo en local

```bash
npm install
npm run dev
```

Se abre en http://localhost:5173/cv/

## Actualizar el contenido

Todos los datos (experiencia, formación, idiomas...) están en `src/data/cv.js`, así que para cambiar algo solo hay que tocar ese archivo.

## Publicación

Cada push a `main` se publica en GitHub Pages con la action de `.github/workflows/deploy.yml`.
