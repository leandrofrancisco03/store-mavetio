# Analítica opcional

Sin IDs no se carga ningún proveedor ni banner. Los datos de herramientas y las consultas de búsqueda nunca forman parte de eventos. Se requiere consentimiento afirmativo antes de cargar scripts; rechazar funciona sin establecer cookies de analítica. Se guarda únicamente la preferencia local.

## GA4 directo

1. Con autorización, crea un flujo web GA4 para `https://store.mavetio.com`.
2. Copia el ID real `G-...` a `PUBLIC_GA_MEASUREMENT_ID`, local y Production. Recompila.
3. Revisa el tratamiento y conservación de datos y la política de privacidad. Desactiva Enhanced Measurement de búsquedas, formularios y clics automáticos si captura valores o duplica eventos personalizados. La aplicación envía page_location limpia, sin query ni hash, y referrer vacío.
4. Después del despliegue autorizado, acepta analítica y prueba Realtime/DebugView. Comprueba también rechazo y retirada de consentimiento.

## GTM y Cloudflare

Si existe `PUBLIC_GTM_ID`, GTM tiene prioridad y no se carga GA4 directo. Configura dentro del contenedor una única etiqueta Google y los eventos requeridos, usando `page_location` saneada del dataLayer. Configura Consent Mode mediante las APIs nativas de GTM y revisa todos los tags: el contenedor puede leer el navegador y requiere una auditoría propia antes de activar. No se ha creado ni publicado un contenedor.

`PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN` habilita un beacon opcional después de consentimiento. Se omite en páginas con query/hash para no transmitir esos valores. Si se activa, revisar alcance de datos del proveedor.

## Eventos

| Evento | Disparo real |
| --- | --- |
| view_item_list | Catálogo con productos públicos, tras consentimiento |
| select_item | Enlace de una tarjeta de producto |
| view_item | Ficha pública de producto |
| product_cta_click | Botón habilitado de compra |
| outbound_checkout_click | Salida hacia checkout; no significa compra |
| begin_checkout | Definido, reservado hasta confirmar inicio real; no se emite por clic |
| tool_used | Resultado calculado o primera edición del contador |
| resource_download | Clic de descarga; no certifica descarga completada |
| search | Búsqueda con número de resultados, sin consulta |
| article_cta_click | Enlace contextual a ficha interna |

Los eventos comerciales incluyen items[] y currency/value donde se conoce precio. La allowlist descarta campos no previstos y cadenas sospechosas de datos personales. No se envía `purchase` ni se simulan ingresos.

El botón de preferencias en el footer permite retirar consentimiento; se deshabilita GA, se intentan eliminar sus cookies y se recarga para descargar scripts. El usuario puede gestionar también cookies en el navegador.

## Gumroad

La [documentación de Gumroad](https://gumroad.com/help/article/174-third-party-analytics) describe analítica de terceros y medición entre dominios. Esta sesión no verificó continuidad de identidad/atribución ni configuró la cuenta. Reconciliar ventas con el panel Gumroad; no sumar clics como ventas.

Futuro webhook: backend separado, secreto fuera de PUBLIC_, autenticación según especificación vigente del proveedor (no inventar firmas), prevención de replay, idempotencia por transaction_id estable, reembolsos, disputas y datos mínimos. Nunca confiar en el navegador como evidencia de pago.

Fuente de consentimiento: https://developers.google.com/tag-platform/security/guides/consent (10/12/2026).
