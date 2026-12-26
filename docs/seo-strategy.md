# SEO técnico y editorial

`SEOHead` genera title, description, canonical absoluto, robots, Open Graph, Twitter Cards, verificaciones y JSON-LD estático. Sin meta keywords. Serialización JSON-LD escapa `<` para evitar cierre de script. Organization representa la marca real; no inventa personalidad jurídica, dirección, ratings ni identificadores comerciales.

`publicEntries()` deriva rutas de las mismas colecciones filtradas que generan páginas. Sitemap real: **`/sitemap.xml`**, declarado por robots.txt. Con `PUBLIC_INDEXABLE=false`, el sitemap queda vacío y HTML/headers llevan noindex. En producción autorizada se activa explícitamente. Borradores no se exportan. Índices vacíos, búsqueda, páginas legales pendientes y paginación secundaria son noindex. Los filtros no generan nuevas URLs.

Product/Offer solo se incluyen con datos coherentes; Offer exige compra habilitada. Herramientas emiten WebApplication con oferta gratuita. Artículos públicos emiten BlogPosting. No se emite FAQPage para sugerir rich results de una tienda. VideoObject solo debe activarse cuando exista un video verificable con sus metadatos completos; actualmente no hay videos reales.

Las URLs son minúsculas, slugs ASCII con guiones y trailing slash. Mantener redirects 301 en `public/_redirects` al cambiar rutas. Cloudflare utiliza `404.html` para rutas desconocidas; no añadir fallback SPA a index.html.

`npm run seo:check` inspecciona HTML/XML de dist: H1, metadata única, canonical, robots, JSON-LD parseable, imágenes, vínculos internos, huérfanas indexables, sitemap, búsqueda y coherencia Offer/precio. `npm run links:check` ejecuta la misma auditoría completa. La validación no sustituye Rich Results Test ni prueba indexación real.

Priorizar intenciones concretas y entidades coherentes. No hay garantías de ranking, rich results ni aparición en sistemas de IA. AEO/GEO se limita a respuestas claras, evidencia y HTML accesible.

Fuentes: [Product](https://developers.google.com/search/docs/appearance/structured-data/product-snippet), [políticas antispam](https://developers.google.com/search/docs/essentials/spam-policies), [títulos](https://developers.google.com/search/docs/appearance/title-link), [descripciones](https://developers.google.com/search/docs/appearance/snippet). Revisión: 10/12/2026.
