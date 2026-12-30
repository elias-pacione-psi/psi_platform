# Landing psicologiapastoral.com.ar

Página de comunicación de Psicología Pastoral. Es un sitio estático aparte: no usa la
plataforma, ni su base de datos, ni pide o guarda datos.

## Cambiar contenido

Todo está en `datos.mjs`: número de WhatsApp, fechas, servicios, programa y preguntas.

```bash
npm run build
```

El resultado queda en `dist/`. No hay dependencias que instalar para construir.

## Antes de publicar

- [x] `whatsapp` en `datos.mjs`. Si se vacía, los botones llevan al formulario de eliaspacione.com.
- [ ] Elias revisó los servicios, el programa y las preguntas frecuentes.
- [ ] Las personas que se reconocen en las fotos están de acuerdo.

## Publicar en Cloudflare

**Sin Git (lo más rápido):** comprimir el *contenido* de `dist/` en un zip. En el panel:
Workers & Pages → Create application → Get started → Drag and drop your files.
Un proyecto creado así no se puede pasar después a Git.

**Con Git (cada cambio en la rama se publica solo):** en Workers Builds, importar el
repositorio con *Root directory* `landing-pastoral`, *Build command* `npm run build` y
*Deploy command* `npx wrangler deploy`. Esto le da a esa cuenta de Cloudflare acceso al
repositorio entero; si no conviene, mover esta carpeta a un repositorio propio.

**Dominio:** agregar `psicologiapastoral.com.ar` en el proyecto. Si se subió arrastrando, en la
pestaña Custom domains; si es un Worker con Git, en Settings → Domains & Routes. `www`
necesita además una redirección.

**Después de publicar:** revisar que la respuesta traiga las cabeceras de `public/_headers`
(herramientas del navegador → Red → la página → Encabezados de respuesta).
