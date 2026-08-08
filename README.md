# NOHO Denim

Sitio oficial de NOHO preparado para publicarse con GitHub + Vercel.

## Publicar por primera vez

1. Crea un repositorio vacío en GitHub.
2. Sube **todo el contenido de esta carpeta** a la raíz del repositorio.
3. En Vercel, elige **Add New > Project** e importa ese repositorio.
4. Vercel detectará automáticamente **Next.js**. No necesitas cambiar Build Command, Output Directory ni otras opciones.
5. Presiona **Deploy**.
6. Cuando el sitio esté publicado, en **Settings > Domains** agrega el dominio de NOHO y sigue las instrucciones DNS que muestre Vercel.

## Actualizar el sitio

Haz los cambios en el repositorio y súbelos a la rama conectada a producción. Cada `push` a esa rama generará una nueva publicación automática en Vercel.

## Probar localmente

Requiere Node.js 22 o superior.

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Compilar

```bash
npm run build
```

No se requieren variables de entorno para la versión actual del sitio.
