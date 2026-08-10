# NOHO Denim

Sitio oficial de NOHO preparado para publicar con GitHub y Vercel.

## Publicación

1. Sube todo el contenido de esta carpeta a la raíz del repositorio de GitHub.
2. No subas la carpeta `node_modules` ni `.next`.
   Elimina también `postcss.config.mjs` si existe en una versión anterior del repositorio.
3. En Vercel importa el repositorio y selecciona **Next.js** como Framework Preset.
4. Deja vacíos Build Command y Output Directory para usar los valores automáticos.
5. Publica. Cada nuevo commit en `main` actualizará automáticamente el sitio.

## Desarrollo local

```bash
npm install
npm run dev
```

La tienda incluye catálogo, fichas por categoría, selector de tallas, carrito local y envío del pedido por WhatsApp.
