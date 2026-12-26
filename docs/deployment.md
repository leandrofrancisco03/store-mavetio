# Publicación en Cloudflare Pages

**No se ha desplegado este proyecto.** Requiere autorización antes de cualquier acción externa. DNS y Gumroad no se modifican desde scripts del repositorio.

## Preparación

1. Revisar `docs/launch-checklist.md` y `IMPLEMENTATION_STATUS.md`.
2. Crear o vincular el repositorio GitHub autorizado. Rama de producción: `main`. No subir `.env`, `dist`, `node_modules`, trazas ni borradores confidenciales. Los borradores editoriales del repositorio no deben contener información privada.
3. Ejecutar `npm ci`, `npm run verify` y `npm run test:e2e`. Para E2E, instalar Chromium con `npx playwright install chromium`.
4. En Pages, proyecto de sitio estático: build **`npm run build`**, directorio **`dist`**, raíz del repositorio, Node **24.15.0** o compatible superior. No se necesita adapter ni Functions.
5. En Settings → Variables and Secrets (o equivalente), configurar variables públicas de `.env.example` para Production. Activar `PUBLIC_INDEXABLE=true` solo en el lanzamiento revisado. `CONTENT_PREVIEW` debe ser false/ausente. Los IDs opcionales pueden quedar vacíos. Recompilar tras cada cambio.

La documentación actual de Cloudflare orienta nuevos proyectos Astro hacia Workers; esta aplicación es HTML estático y mantiene la salida `dist` solicitada para Pages. Verificar disponibilidad y configuración del producto en la cuenta antes de desplegar. No se migró automáticamente a Workers.

## Dominio y entornos

Después de autorización, añadir **solo** `store.mavetio.com` como dominio personalizado de Pages y seguir los registros que Cloudflare indique. No conectar este subdominio a Gumroad ni alterar el dominio principal o social. Esperar TLS activo y comprobar HTTPS, canonical, recursos y estado HTTP.

Preview: `PUBLIC_INDEXABLE=false`, `PUBLIC_PURCHASES_ENABLED=false`, `CONTENT_PREVIEW=false`; se emite X-Robots-Tag y meta noindex. Para revisión de borradores usar únicamente entorno local; el build la bloquea en CF/CI. No confiar en noindex para contenido privado: no exportarlo.

La versión de producción `proyecto.pages.dev` debe redirigir 301 al dominio comercial mediante una regla de Cloudflare aprobada o una redirección por hostname correctamente configurada. No inventar el slug del proyecto ni crear una regla genérica que afecte previews. Los canonicals reducen duplicados, pero no sustituyen esa configuración. Restringir previews con controles de acceso de la plataforma cuando corresponda.

## Headers y rutas

`scripts/postbuild.mjs` genera `dist/_headers` con hashes SHA-256 de scripts inline reales, CSP, Referrer-Policy, nosniff, frame protection, Permissions-Policy y caché inmutable para `/_astro/*`. No editar el resultado manualmente. `public/_redirects` se copia al build para redirecciones permanentes internas.

Cloudflare sirve `404.html` con HTTP 404. No añadir regla `/* /index.html 200`, porque crearía soft 404. La ruta `/404/` también se prepara como página noindex. No cachear HTML con política inmutable; los activos versionados sí.

## Comprobaciones y rollback

Comprobar home, herramientas, producto aprobado, artículo publicado, `/robots.txt`, `/sitemap.xml`, ruta inexistente, móviles y fallback de compra sin efectuar pagos. Validar Schema Markup Validator/Rich Results Test con las URLs definitivas. Registrar TLS, headers y redirección pages.dev: no se han verificado en hosting real.

Para rollback, restaurar el deployment previo desde Pages después de autorización. En código, revertir el commit o PR problemático y volver a ejecutar CI. Mantener el bloqueo global de compras si el incidente afecta condiciones comerciales.

Fuente: https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/ (consulta 10/12/2026).
