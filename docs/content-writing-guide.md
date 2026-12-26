# Artículos Markdown y MDX

Copia `docs/templates/article.md` a `src/content/blog/<slug>.md`. El archivo de plantilla no pertenece a la colección. Mantén las URLs permanentes: renombrar el título no requiere cambiar el slug.

Markdown estándar soporta GFM, tablas, listas, citas, notas al pie y código resaltado. El HTML editorial se sanitiza con rehype-sanitize. Para imágenes, incluye dimensiones y texto alternativo, por ejemplo `<img src="/images/ejemplo.webp" alt="Descripción útil" width="960" height="540" loading="lazy">`. No uses JavaScript, handlers HTML ni iframes arbitrarios.

## Publicación

1. Define intención y URL objetivo en el mapa de palabras clave; compara con mavetio.com.
2. Escribe una respuesta útil y original. Distingue ejemplos de casos reales; no simules experiencia de primera mano.
3. Añade citas próximas a afirmaciones y fuentes estructuradas con fecha de consulta. No inventes fechas de publicación, cifras ni fuentes. Omite estadísticas sin evidencia.
4. `draft:true`, `editorialStatus:pending-review`, `reviewed:false`, `noindex:true` durante revisión. La vista local incluye borradores, producción los excluye físicamente.
5. Después de revisión humana: `draft:false`, `reviewed:true`, `editorialStatus:published`, `noindex:false`, `publishedAt` real. Usa `updatedAt` solo para cambios sustantivos.
6. `npm run content:validate`, `npm run verify`, revisión visual local, PR y aprobación. No autorizar publicación masiva automática.

## CTA seguro sin MDX

`relatedProductIds: [quick-crm-whatsapp]` inserta automáticamente `ProductCTA` al terminar el artículo. Resuelve nombre/precio por ID y enlaza internamente a `/productos/<slug>/`; el enlace externo solo aparece en BuyButton. Si el producto no está aprobado, la tarjeta completa se omite. Así el artículo sigue siendo útil antes de vender.

El borrador `organizar-clientes-whatsapp.md` es un ejemplo funcional. `relatedArticleIds` y `relatedToolIds` generan secciones solo para contenido público. Todos los IDs se validan en build.

## MDX confiable y componentes

MDX ejecuta código en compilación: solo revisión de código y autores confiables, con `trustedMdx:true`. Las automatizaciones solo deben crear `.md`. Hay componentes de CTA, tarjetas, índice, fuentes, avisos, ventajas/limitaciones, FAQ, progreso y compartir. El encabezado, autor, metadatos y relaciones se componen en la plantilla del artículo; tablas y código se renderizan desde Markdown sin componentes redundantes.

Los diagramas deben incluir explicación textual. La ilustración `flujo-seguimiento.svg` es propia y explícitamente editorial. No afirma representar la interfaz de Quick CRM.
