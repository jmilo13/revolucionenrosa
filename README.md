# Revolución en Rosa

Landing mobile-first sobre derechos LGBTIQ+ en Colombia.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:5173/`

## Build

```bash
npm run build
npm run preview
```

## Deploy en GitHub Pages

1. Sube el repo a GitHub con nombre `revolucionenrosa`
2. En **Settings → Pages → Build and deployment**, elige **GitHub Actions**
3. Haz push a la rama `main`

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) publica automáticamente en cada push.

**URL esperada:** raíz del dominio (`https://tudominio.com/`). En GitHub Pages configura un dominio personalizado en Settings → Pages, o usa un repo `usuario.github.io`.

## Estructura

- `src/content/` — derechos en TypeScript tipado
- `src/pages/` — Home y detalle de cada derecho
- `public/` — favicons (`favicon_io`) y assets estáticos
