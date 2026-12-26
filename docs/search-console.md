# Google Search Console y Bing

No se han modificado cuentas ni DNS. La verificación y el envío requieren autorización del propietario.

1. Abre https://search.google.com/search-console/ con la cuenta propietaria.
2. Si ya hay una propiedad de dominio verificada `mavetio.com`, consérvala: abarca subdominios. Añade una propiedad de prefijo `https://store.mavetio.com/` para separar métricas; la propiedad superior puede permitir verificación automática en la misma cuenta.
3. Si hace falta verificar dominio, usa **el TXT exacto que entregue Google** en Cloudflare DNS, sin borrar ni sustituir registros. No inventar tokens ni ejecutar cambios DNS sin autorización.
4. Alternativa para prefijo de URL: copia únicamente el token `content` a `PUBLIC_GOOGLE_SITE_VERIFICATION` en `.env` y Cloudflare Production. Recompila y despliega solo con autorización. Comprueba el HTML fuente de la home pública: debe contener una sola meta `google-site-verification`, sin depender de JS o consentimiento. Pulsa Verificar y conserva el token. También puedes poner el archivo HTML exacto de Google en `public/` con nombre/contenido intactos; exclúyelo expresamente de auditorías editoriales si es necesario.
5. Bing utiliza `PUBLIC_BING_SITE_VERIFICATION`, emitido como `msvalidate.01` en el head. No se emiten etiquetas vacías.
6. Activa `PUBLIC_INDEXABLE=true` únicamente para producción final revisada. Construye y ejecuta `npm run seo:check`. Comprueba HTTP 200 y XML en **`https://store.mavetio.com/sitemap.xml`** y su declaración en `/robots.txt`. No hay sitemap-index.xml en esta implementación.
7. En Search Console → Sitemaps, envía `sitemap.xml`. Inspecciona home, herramientas, catálogo cuando tenga contenido y el primer producto/artículos aprobados. Solicita indexación manual cuando corresponda, sin repetición masiva.
8. Revisa Rendimiento, Indexación de páginas, Sitemaps, Core Web Vitals y mejoras de resultados enriquecidos si aparecen. Filtra por URL, país, dispositivo y consulta. Registra impresiones, clics, CTR y posición media con sus fechas.

Falta de impresiones puede apuntar a rastreo, indexación, demanda o relevancia. CTR bajo requiere revisar consulta, título y competencia. Clics sin compras requieren investigar experiencia, disponibilidad y oferta; no se concluye un problema de precio automáticamente.

Search Console no necesita un script de seguimiento; GA4 es independiente. Enviar sitemap no garantiza rastreo, indexación o posicionamiento. No usar Indexing API para productos, artículos ni utilidades convencionales. IndexNow queda opcional para una etapa posterior: requiere clave y validación del protocolo vigente, no se envían avisos ahora.

Fuentes oficiales consultadas: [verificación](https://support.google.com/webmasters/answer/9008080), [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [solicitar rastreo](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl). Fecha: 10/12/2026.
