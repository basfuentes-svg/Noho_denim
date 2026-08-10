# Actualización de GitHub y Vercel

## Método recomendado

Reemplaza el contenido actual del repositorio por **todo el contenido de este paquete**, manteniendo únicamente la carpeta oculta `.git` si trabajas desde tu computador.

No subas estas carpetas si aparecen localmente:

- `node_modules`
- `.next`
- `dist`
- `.sites-runtime`

## Archivos esenciales

- `app/page.tsx`: catálogo, descripciones, tallas, precio, carrito, WhatsApp e Instagram.
- `app/globals.css`: diseño, animaciones y adaptación para celulares y computadores.
- `app/layout.tsx`: estructura y metadatos del sitio.
- `public/`: logos y todas las fotografías, incluidas las imágenes nuevas del Modelo 04.
- `package.json` y `package-lock.json`: configuración compatible con Vercel.
- `next.config.ts`, `tsconfig.json` y `next-env.d.ts`: configuración de Next.js.

El repositorio no debe contener `postcss.config.mjs`: el sitio utiliza CSS estándar y esa configuración antigua intentaba cargar Tailwind innecesariamente.

## Configuración exacta en Vercel

- Framework Preset: `Next.js`
- Root Directory: vacío o `./`
- Build Command: sin Override
- Output Directory: sin Override
- Install Command: sin Override
- Production Branch: `main`

Después de subir los archivos, Vercel iniciará un despliegue automáticamente. Si no ocurre, entra al proyecto en Vercel, abre **Deployments** y selecciona **Redeploy** sobre el último commit.

## Verificación

Comprueba en el despliegue de Vercel:

1. Que carguen el logo y las seis tarjetas de “Elige tu modelo”.
2. Que el Modelo 04 muestre las nuevas fotografías frontal y posterior.
3. Que se puedan abrir Wide Leg, Palazzo y Flare.
4. Que se seleccione talla y se agreguen varios productos al carrito.
5. Que el pedido de WhatsApp incluya modelo, talla, cantidad y total.
6. Que en celular el encabezado no siga la navegación y las galerías se adapten correctamente.
