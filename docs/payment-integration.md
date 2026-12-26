# Pagos

La tienda enlaza a Gumroad; no procesa tarjetas. `src/lib/payments/provider.ts` define el contrato `PaymentProvider` y el adaptador actual. `BuyButton` resuelve un ID desde la colección y aplica todas las condiciones de compra.

Cambiar username: modifica **solo** `PUBLIC_GUMROAD_BASE_URL`, recompila y comprueba los enlaces. Las URLs de artículos y productos en Mavetio no cambian. Excepciones por producto: `checkoutUrlOverride`, solo HTTPS sin credenciales. Los parámetros se limitan a selección de variante/plan; no se propagan queries del visitante, correo, teléfono ni UTM al checkout.

`PUBLIC_CHECKOUT_MODE=direct`: enlace con `wanted=true`. `overlay`: mismo enlace, atributo `data-gumroad-single-product=true` y una única carga del script oficial, solo si hay un botón habilitado en el documento. La navegación HTML conserva fallback si JavaScript falla o está desactivado. Las excepciones de URL usan modo directo.

No se emite `begin_checkout` por un clic, porque el sitio no confirma la apertura del formulario externo. Tampoco se emite `purchase`. Se registran `product_cta_click` y `outbound_checkout_click` únicamente con consentimiento.

Fuentes consultadas el 10/12/2026: [Overlay](https://gumroad.com/help/article/44-build-gumroad-into-your-website), [checkout directo](https://gumroad.com/help/article/144-send-customers-directly-to-your-payment-form), [parámetros](https://gumroad.com/help/article/270-url-parameters), [analítica](https://gumroad.com/help/article/174-third-party-analytics).

Una comprobación posterior en Chromium confirmó en escritorio y móvil el producto, precio público USD 7.50 y formulario de checkout con el mismo importe. Véase `gumroad-verification.md`. No se introdujeron datos ni se realizó un pago. La edición y entrega siguen sin inspeccionar. El Overlay dentro de Mavetio se prueba con destinos interceptados; no se certifican las políticas del proveedor ni la admisión de la edición.
