# Arquitectura y decisiones

Astro 7.4.14 genera HTML estático. No hay base de datos, autenticación, carrito ni backend de pagos. Tailwind 4 se integra mediante Vite; CSS usa tokens de tema y componentes ligeros. Tipografía de sistema sin descargas externas. La identidad mantiene el azul oscuro y cian observados en el CSS público corporativo; el símbolo y wordmark son provisionales.

## Flujo

`src/content/*` → esquemas Zod estrictos → Content Collections → `catalog()` y política de publicación → rutas, relaciones, búsqueda y sitemap → HTML en `dist` → auditoría de archivos.

`src/config/resolve.ts` es la fuente efectiva de defaults y validaciones. `astro.config.mjs` usa `loadEnv` de Vite; variables del proceso prevalecen sobre archivos `.env`, y estos sobre defaults. Inyecta solo la configuración pública mediante `__SITE_CONFIG__`. `src/config/site.ts` la consume. No se expone el entorno completo. Cualquier cambio requiere build.

## Áreas

- `src/components`: navegación, SEO, compra, tarjetas, herramientas y componentes editoriales.
- `src/lib/content`: esquemas, publicación, rutas internas y registro público.
- `src/lib/payments`: contrato de proveedor y adaptador Gumroad.
- `src/lib/seo`: entidades y serialización JSON-LD segura.
- `src/lib/analytics`: allowlist de eventos y minimización.
- `src/pages`: rutas estáticas y endpoints de texto/XML/JSON en build.
- `scripts`: validación, postbuild CSP y auditoría.
- `integrations/gumroad`: landing separada, fuera de `public` y `dist`.

## Estados

Producto: `draft`, `published`, `coming-soon`, `unavailable`, `archived`. Solo `published` o `unavailable` aprobados y con edición verificada generan páginas públicas. Los otros no se exportan, salvo revisión local. Compra: añade verificaciones de precio y checkout, bandera por producto y bandera global.

Artículo: `draft`, `pending-review`, `approved`, `published`, `archived`. Publicar exige `draft:false`, `reviewed:true`, `editorialStatus:published`, fecha no futura. `noindex` excluye búsqueda/sitemap. Las categorías solo se generan con contenido público real. Las páginas vacías de índice se marcan noindex.

## Crecimiento

Un producto o artículo nuevo no necesita cambios de rutas. El blog pagina cada 12 entradas; los filtros del catálogo funcionan localmente sin URLs duplicadas. La búsqueda descarga un JSON solo al usarla, no requiere servicio externo. Con cientos/miles de entradas, medir peso y evaluar Pagefind antes de migrar.

Se reservan conceptualmente comparativas, alternativas, guías, ofertas, novedades y changelog; no existen URLs vacías. Para activarlas, definir colección, aprobación y contenido diferenciado, registrar en `publicEntries()` y probar. Nuevas herramientas necesitan función pura, formulario, colección y pruebas; nunca publicar una ficha sin interfaz funcional.

Español y USD son la primera versión. Añadir idiomas requiere traducciones reales, rutas y equivalencias antes de emitir hreflang. No crear páginas por ciudad sin contenido diferencial.

## Imágenes y fechas de publicación

El build optimiza automáticamente imágenes raster locales de public/images usadas por etiquetas img: produce WebP en tres anchos como máximo, conserva proporciones, añade srcset/sizes y mantiene los originales para metadatos sociales. SVG se conserva como vector. No se amplían imágenes pequeñas. La prueba de integración verifica una imagen realmente servida por el navegador después del postbuild. Las imágenes reales del CRM siguen pendientes: no se sustituyen por capturas ficticias.

Las fichas con fecha publishedAt futura no generan ruta pública ni permiten compra. Una ficha unavailable también requiere aprobación, edición verificada y fecha. La publicación por fecha requiere una nueva compilación; no existe un scheduler implícito.

npm run launch:check genera artifacts/launch-readiness.json con condiciones locales y requisitos externos. El modo --strict devuelve error mientras quede algún pendiente; no modifica flags ni aprueba condiciones legales.
