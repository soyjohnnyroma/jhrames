# JH — Prototipo privado v0.3

Sitio estático HTML, CSS y JavaScript preparado para Cloudflare Pages.

## Estructura
- `index.html`
- `styles.css`
- `script.js`
- `manifest.json`
- `sw.js`
- `assets/` — retrato, monograma original e iconos PWA

## Publicación en Cloudflare Pages
- Repositorio: `soyjohnnyroma/jhrames`
- Rama: `main`
- Framework preset: `None`
- Build command: vacío
- Build output directory: `/`
- Root directory: `/` (raíz del repositorio)

Subir el contenido de este paquete a la raíz del repositorio, conservando la carpeta `assets`.

## PWA
La instalación requiere HTTPS (Cloudflare Pages lo proporciona). Abrir el sitio desde Chrome Android y usar el menú del navegador > Instalar aplicación o Añadir a pantalla de inicio, según la versión de Chrome.

El Service Worker almacena los recursos principales para permitir una visita posterior sin conexión. La primera carga debe realizarse con conexión.

## Notas
- El retrato se conserva sin retoques de facciones.
- El monograma de cabecera, pie e iconos procede de la referencia JR suministrada.
- Los textos biográficos no confirmados se mantienen como espacios por completar.
- El botón de WhatsApp usa el enlace indicado en las especificaciones del proyecto.
