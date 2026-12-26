# Checklist verificable de lanzamiento

No marcar un requisito externo como completado por el simple hecho de que la plantilla exista.

## Plataforma

- [ ] Revisar build final: `npm ci`, `npm run verify`, `npm run test:e2e`.
- [ ] Logo oficial autorizado y capturas propias; sustituir marca provisional si corresponde.
- [ ] Validar móvil desde 320 px, teclado, tema claro/oscuro y estados vacíos.
- [ ] Dominio final y TLS comprobados; redirección de producción pages.dev sin duplicados.
- [ ] Headers y 404 reales comprobados en Cloudflare.
- [ ] Production con `CONTENT_PREVIEW=false`; ningún borrador/confidencial en dist.
- [ ] Activar `PUBLIC_INDEXABLE=true` tras revisión; comprobar canonical, robots y sitemap.xml.
- [ ] Verificar Search Console/Bing y enviar sitemap únicamente con autorización.
- [ ] Si se activa analítica: IDs reales, consentimiento, Realtime, eventos y ausencia de datos personales.

## Venta de Quick CRM

- [ ] Aprobar la edición exacta y confirmar su admisión comercial y políticas de WhatsApp/Gumroad, especialmente cualquier módulo de envíos.
- [ ] Contrastar descripción, versión, ZIP, archivos incluidos, manual, capturas y demostración de la misma edición.
- [ ] Confirmar precio USD, modalidad, impuestos aplicables y ausencia de descuento inventado.
- [ ] Comprobar URL pública nueva y `wanted=true` en navegador sin pagar.
- [ ] Probar Overlay oficial/fallback con scripts bloqueados y en móvil.
- [ ] Revisar licencia, soporte y política de reembolsos contra Gumroad real.
- [ ] Completar identidad legal y datos obligatorios que determine la revisión humana; no inventarlos.
- [ ] Cambiar estados/verificaciones solo después de evidencia y aprobación; activar bandera global de compra.

## Contenido

- [ ] Revisar los cinco borradores y sus fuentes antes de publicarlos.
- [ ] Confirmar no canibalización con artículos corporativos de intención similar.
- [ ] Validar datos estructurados con herramientas externas sobre URLs definitivas.
- [ ] Observar Core Web Vitals reales cuando exista tráfico; Lighthouse local es evidencia de laboratorio.
- [ ] Preparar demostración real y canales orgánicos que permitan compartir el recurso; no enviar mensajes no solicitados.

La publicación externa sigue requiriendo autorización del propietario.

Actualización: el precio y el formulario público de Gumroad sí se verificaron posteriormente en Chromium (ver gumroad-verification.md). El requisito pendiente consiste en reconciliar condiciones y comprobar la edición/entrega; no repetir como pendiente la comprobación pública ya realizada.
