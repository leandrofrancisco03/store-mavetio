# Seguridad

- Aplicación estática; no acepta pagos, credenciales ni escrituras a servidor.
- `.env` y variantes ignoradas; no incluir secretos en PUBLIC_. `resolveConfig` valida orígenes HTTPS, IDs, correo y flags.
- Markdown externo pasa por sanitización; el validador rechaza módulos, scripts y handlers. MDX solo con confianza explícita y revisión de código. Automatización no puede enviar MDX.
- JSON-LD escapa `<`; búsquedas y herramientas insertan texto mediante textContent/value, no innerHTML.
- Checkout acepta HTTPS sin credenciales y elimina parámetros sensibles. No lee la query del visitante. Se preserva href real ante bloqueo de scripts.
- CSP calculada con hashes de los scripts inline de dist, sin unsafe-eval. `style-src unsafe-inline` permite estilos de componentes y del widget; no amplía la ejecución de JS.
- Dominios permitidos: Gumroad para script y frames de checkout; googletagmanager/google-analytics para medición consentida; cloudflareinsights para beacon opcional. Los recursos propios se sirven desde el mismo origen. `frame-ancestors none` protege la tienda; la landing sandbox separada no usa estos headers.
- El frame externo de Gumroad tiene su propio contexto de seguridad y debe probarse con el checkout real aprobado. Si cambian dominios oficiales, revisar CSP con evidencia, no habilitar comodines indiscriminados.
- Permissions-Policy deshabilita cámara, micrófono, geolocalización y pagos del documento. El checkout por redirección mantiene sus propias políticas.
- Revisión local no es una frontera de confidencialidad: usar solo borradores sin datos privados. Nunca subir un build de revisión.

Auditar dependencias con `npm audit`. Se añadió override de `css-what` a `^8.1.0` para corregir avisos del parser usados por Astro/SVGO/Cheerio; Node 24 admite su carga ESM. Validar build y auditorías con el lockfile antes de actualizar o retirar el override. No usar `npm audit fix --force` para bajar versiones principales sin revisión.

El cumplimiento legal del sitio, proveedores y edición comercial requiere revisión humana específica; la implementación no certifica ese cumplimiento.

## Verificaciones y bloqueos actuales

El precio de Quick CRM y el checkout directo se verificaron en Chromium de escritorio y móvil: USD 7.50, identificador eluvfd, vendedor Mavetio. Véase docs/gumroad-verification.md. El ZIP anunciado y la garantía de devolución de 30 días se observaron en la página pública; no se inspeccionó el archivo ni se validó su correspondencia contractual. Sigue pendiente la aprobación de edición, no el acceso público al checkout.

Las imágenes raster locales usadas por el contenido se optimizan automáticamente durante postbuild a WebP con srcset. Los datos estructurados de fichas públicas incluyen entidades SoftwareApplication, ImageObject y VideoObject cuando existe el contenido necesario. Las fichas futuras no se publican antes de publishedAt.

Se añadió npm run launch:check para generar un informe verificable de preparación, sin activar compras o modificar cuentas. La analítica de catálogo ahora incluye items saneados y se ajustó la cola gtag al protocolo Arguments de Google. Se corrigió la separación del nombre visible de la marca para alinearlo con su etiqueta accesible.
