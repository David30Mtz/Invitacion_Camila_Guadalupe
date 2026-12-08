# Invitación digital · Camila Guadalupe

Invitación de XV años en palo de rosa y plata, sin fotografías. React + Vite, SVG originales, CSS responsive y animaciones ligeras.

## Iniciar (Windows / Git Bash)

Descomprime el ZIP. Abre la carpeta `invitacion-camila-guadalupe` que contiene `package.json` en VS Code y usa su terminal:

```bash
npm install
npm run dev
```

Abre la dirección que muestra Vite (normalmente http://localhost:5173/). Para Vite 8 utiliza Node.js 20.19+ o 22.12+ (Node 24 también sirve).

## Cambiar información

- `src/data/invitation.js`: fecha, horas, textos, direcciones, enlaces y número de WhatsApp. Se asumió el **sábado 9 de enero de 2027**; confirmar el año con la familia. La cuenta regresiva apunta a la misa (18:00, UTC-06:00).
- `src/components/Intro.jsx`, `Envelope.jsx`, `Sections.jsx`: portada, apertura y secciones.
- `src/styles/global.css`: colores, diseño y animaciones.
- `index.html`: título de pestaña y metadatos para compartir por WhatsApp. No usa el nombre de la plantilla anterior. Al publicar se puede añadir `og:url` y `og:image` con URLs absolutas del dominio definitivo.
- Los botones de Google Maps usan búsquedas con las direcciones facilitadas, asumiendo León, Guanajuato; verificar que ambos enlaces muestran el lugar correcto antes de enviar a invitados.
- RSVP abre WhatsApp al número 4779086620 (prefijo +52) con el mensaje prellenado. El invitado tiene que enviarlo. No guarda datos en una base de datos.
- No incluye canción: no se indicó ninguna. Si la familia elige una pista que puede usarse, colócala como `public/audio/musica.mp3`, cambia `music: null` por `music: '/audio/musica.mp3'` en el archivo de datos y se activará el reproductor con el botón de música.

## Compilar y desplegar

```bash
npm run build
npm run preview
```

En Vercel selecciona Vite; Root Directory `./`, Build Command `npm run build`, Output Directory `dist`. No requiere variables de entorno ni backend.

## Git

El ZIP no incluye `node_modules`, `dist` ni `.git`. Crea un repositorio nuevo, vacío, si deseas publicarlo en GitHub. Los nombres de los imports coinciden exactamente con los archivos, también en Linux.

## Versión 2 · diseño editorial

La portada usa flores originales dibujadas en SVG, reflejos de plata y un marco luminoso. El sobre satinado conduce a una portada nacarada. Se añadió un calendario mensual y un botón que descarga un archivo `.ics` con la hora de la misa y los detalles de la recepción. La aplicación sigue sin usar fotos, servicios externos para la decoración ni librerías nuevas. Los datos continúan en `src/data/invitation.js`.
