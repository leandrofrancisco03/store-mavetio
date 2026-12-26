# Automatización editorial futura

No se implementa publicación masiva ni se requieren credenciales para compilar.

Flujo propuesto: brief y mapa de intención → investigación con fuentes → borrador Markdown → validación → rama/PR GitHub → revisión humana → merge autorizado → build. APIs de búsqueda o DataForSEO pueden aportar métricas reales; guardar fuente, periodo, mercado y fecha, dejando vacío lo desconocido.

La automatización debe emitir `.md`, nunca MDX, imports, scripts o handlers. Debe usar el esquema de `src/lib/content/schemas.ts`, IDs existentes y `draft:true`, `reviewed:false`, `editorialStatus:pending-review`, `noindex:true`. `npm run content:validate` y CI son controles técnicos; no reemplazan revisión factual.

Antes del PR, comparar slug, título, intención y contenido con el repositorio y el blog corporativo. Bloquear duplicación, canibalización, fuentes que no apoyen afirmaciones, fechas inventadas, páginas vacías y variaciones geográficas sin valor. No simular reseñas ni experiencia.

Los tokens de GitHub, APIs y n8n permanecen en el gestor seguro de la automatización, fuera del frontend. Permisos mínimos, registro de cambios y ramas protegidas. Search Console API solo con acceso autorizado para analizar resultados; no usar Indexing API para contenido convencional.

Ventas/webhooks constituyen un flujo separado, con autenticación conforme al proveedor, idempotencia y conciliación de reembolsos. No introducirlo hasta disponer de necesidad, backend y autorización explícita.
