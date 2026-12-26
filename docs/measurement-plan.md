# Cuadro semanal de medición

Usar periodos y zona horaria consistentes (America/Lima), anotar disponibilidad comercial y cambios. Actualmente no hay datos reales ni promesas de conversión.

| Métrica | Fuente | Definición / denominador |
| --- | --- | --- |
| Impresiones orgánicas | Search Console | Impresiones para el filtro y periodo seleccionados |
| Clics orgánicos | Search Console | Clics hacia URLs de la tienda |
| CTR orgánico | Search Console | Clics / impresiones; vacío si denominador cero |
| URLs indexadas | Search Console | URLs confirmadas, no URLs enviadas en sitemap |
| Sesiones | GA4 con consentimiento | Sesiones observadas, no todos los visitantes |
| Vistas de producto | GA4 | view_item de productos públicos |
| Clics de compra | GA4 | outbound_checkout_click; pueden repetirse |
| Paso a checkout | GA4 | Clics únicos de salida / sesiones con vista de producto, si se pueden deduplicar |
| Ventas verificadas | Gumroad | Pedidos confirmados; excluir pruebas y cancelados |
| Ingresos brutos | Gumroad | Suma real de ventas, con definición de impuestos |
| Comisiones | Gumroad | Comisiones registradas del mismo periodo/cohorte |
| Devoluciones y disputas | Gumroad | Importes reales conciliados |
| Neto | Conciliación | Bruto − comisiones − devoluciones − otros costes definidos; no afirmar beneficio contable |

No dividir ventas de todos los canales entre sesiones parciales de consentimiento y llamarlo conversión atribuida. Separar estimaciones, métricas observadas y cifras verificadas. Analizar por fuente, dispositivo y producto cuando la muestra permita hacerlo sin inferir identidades.

Antes de revisar precio, reunir periodos comparables con producto disponible, comprobar trazabilidad del checkout y escuchar dudas de compradores. Documentar hipótesis y una sola modificación relevante por experimento cuando sea viable.
