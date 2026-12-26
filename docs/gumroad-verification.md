# Verificación pública de Gumroad

Se abrieron las URLs pública y `?wanted=true` en Chromium de escritorio (1440 px) y móvil (390 px), sin introducir información, pulsar Pay ni efectuar compras.

Resultados observados el 10 de diciembre de 2026:

- La página pública identifica Mavetio y el nombre original ConnectologyIA – Quick CRM for WhatsApp Web.
- El precio mostrado es **USD 7.50**. La descripción indica pago único, sin suscripciones.
- `wanted=true` abre el checkout oficial y muestra el mismo producto, vendedor e importe.
- La redirección del checkout vincula `product=eluvfd`, `id=quick-crm-whatsapp` y `price=750`. No se interpreta esto como comprobación de la CLI.
- La página muestra un archivo ZIP de 395.1 KB y declara manual, guía y licencia individual. No se descargó ni inspeccionó ese ZIP.
- La página muestra una garantía de devolución de 30 días. Debe reconciliarse con la configuración contractual y la revisión legal antes de publicar las condiciones de la tienda.

Se actualizaron `priceVerified` y `checkoutVerified` en el catálogo. **La edición, aprobación y compras permanecen deshabilitadas**: una descripción pública no prueba el contenido del ZIP ni la admisión comercial de un módulo de envíos automatizados.

El comando `node scripts/check-public-gumroad.mjs` repite la lectura y escribe `artifacts/gumroad-public-check.json`. No modifica la cuenta y no confirma una transacción. El Overlay dentro de la tienda se prueba con destinos interceptados; su validación real sigue pendiente de habilitar una edición aprobada.
