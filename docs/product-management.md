# Gestión de productos

1. Crea `src/content/products/mi-producto.md` con `id` y `slug` únicos en minúsculas y guiones. Copia la estructura de Quick CRM conservando `status:draft` y todas las verificaciones en `false`.
2. Completa nombre, descripción, categoría, precio numérico USD, modalidad, paymentSlug, licencia e instalación. Usa solo funciones y activos comprobables. El esquema completo está en `src/lib/content/schemas.ts`.
3. Crea categorías JSON con `kind:product`; solo tendrán página cuando incluyan productos públicos. Registra `category` y `subcategory` por slug, y relaciones por IDs existentes.
4. Guarda capturas reales en `public/images/products/<slug>/`. `cover`, `thumbnail` y cada elemento de `gallery` requieren `src`, `alt`, `width`, `height`. Optimiza fotografías a WebP/AVIF; no uses capturas ficticias. Imágenes sociales: 1200 × 630.
5. Revisa con `CONTENT_PREVIEW=true npm run dev` (PowerShell: asignar `$env:CONTENT_PREVIEW='true'`). Corre `npm run content:validate`.
6. Solo después de la aprobación: `approved:true`, `editionVerified:true`, `publishedAt` real, `status:published`, `noindex:false`. Confirmar precio y destino antes de `priceVerified:true` y `checkoutVerified:true`.
7. Para habilitar compra se requieren además `purchasesEnabled:true` y `PUBLIC_PURCHASES_ENABLED=true`. Validar el checkout sin pagar y ejecutar pruebas.

## Precio y disponibilidad

Modifica únicamente `price` en el Markdown; tarjetas, ficha, CTA y Offer lo leen del catálogo. No se muestra un precio sin `priceVerified`. La metadescripción inicial evita el importe para no desincronizarlo. No añadas `originalPrice` sin evidencia de precio anterior real.

Para suspender una venta usa `purchasesEnabled:false`; para suspender todas, cambia la variable global y recompila. `unavailable` mantiene una ficha aprobada sin compra ni Offer. Para retirar completamente usa `archived` y revisa enlaces/redirecciones.

## Quick CRM

ID `quick-crm-whatsapp`; identificador `eluvfd`; slug `quick-crm-whatsapp`; precio público 7.50 USD verificado en página y checkout. Consulta `docs/gumroad-verification.md`. No asumir que el identificador y el slug son intercambiables en CLI. Aprobación de edición y compra siguen deshabilitadas.

Pendientes: ZIP, manual, versión, capturas, inventario de archivos, condiciones de licencia/reembolso, comprobación del enlace y revisión del módulo de envíos automatizados. No promover esa función ni activar una edición que lo incluya sin confirmación comercial y de políticas. La página completa se puede revisar localmente, pero no se exporta en producción.
