# Decisiones y recursos para lanzamiento

Esta lista no activa ventas ni autoriza acciones externas.

| Pendiente | Motivo y archivo | Acción exacta del propietario | Bloqueo | Activación posterior |
| --- | --- | --- | --- | --- |
| Edición Quick CRM | src/content/products/quick-crm-whatsapp.md; ZIP no revisado | Facilitar ZIP, manual, versión e inventario; confirmar módulos de envíos/importación/reportes y cumplimiento | Solo producto | Tras revisión: editionVerified:true, approved:true, status:published, publishedAt real, noindex:false |
| Condiciones del producto | Ficha, src/config/information.ts y landing | Aprobar licencia, soporte, actualizaciones y coherencia con devolución de 30 días anunciada | Solo venta Quick CRM | Completar textos; después purchasesEnabled:true y PUBLIC_PURCHASES_ENABLED=true |
| Identidad legal y privacidad | Cinco políticas en src/config/information.ts | Proporcionar responsable, jurisdicción y datos exigibles; aprobar conservación, derechos, proveedores y condiciones mediante revisión humana | Lanzamiento público si falta información legal exigible; independiente del ZIP | Sustituir borradores por documentos aprobados y revisar obligaciones del alojamiento |
| Diez artículos | docs/editorial-review.md y src/content/blog | Aprobar por slug o el lote después de revisar | Solo artículos no aprobados | draft:false, reviewed:true, editorialStatus:published, fecha real y noindex:false; recompilar |
| Capturas de Quick CRM | docs/ASSETS_REQUIRED.md | Entregar capturas auténticas sin datos personales; aprobar portada editorial | Solo presentación comercial del producto; video opcional | Añadir gallery y dimensiones; video solo si existe |
| Marca visual | Wordmark, favicon y portada propios | Aprobar los actuales o entregar logo oficial | No bloquea técnicamente | Sustituir activos y comprobar contraste y OG |
| Alojamiento y dominio | docs/deployment.md | Autorizar repositorio/proyecto externo, despliegue y DNS | Publicación externa de toda la tienda | Pages main, npm run build, dist; variables Production, dominio/TLS y redirección pages.dev |
| Search Console y Analytics | .env.example | Configurar tokens o verificar dominio en la cuenta; decidir si usar analítica | No bloquea; analítica opcional | Recompilar, verificar propiedad y enviar sitemap; probar consentimiento |
| Landing Gumroad | docs/gumroad-landing.md | Autorizar autenticación y publicación después de aprobar edición | No bloquea; existe checkout estándar | Preview autenticado, sanitización, publicación y verificación |

PUBLIC_INDEXABLE=true activa indexación, no aprueba artículos ni productos. Herramientas y artículos aprobados pueden lanzarse mientras Quick CRM continúa en borrador y sin ventas. No se necesitan videos, IDs de analítica ni nuevas decisiones técnicas para compilar.

Revisión Quick CRM 3.9.0: ZIP inspeccionado estáticamente, manual presente, automatización confirmada. Sustituye el pendiente de recibir el ZIP. Condiciones para revisión en docs/quick-crm-condiciones.md. Venta bloqueada por modalidad de envío y aprobación comercial pendiente.

Quick CRM: titular aprobó licencia, soporte, actualizaciones y devolución de docs/quick-crm-condiciones.md. Sustituye el pendiente de aprobación de esos textos. El ZIP 3.9.0 disponible confirma el lote completo y ejecuta clics automáticos. Falta revisar el nuevo archivo con confirmación individual y comprobar la entrega actualizada en Gumroad.

Quick CRM 4.0.0 manual preparado en artifacts/Quick-CRM-Manual-4.0.0.zip fuera del sitio. Sustituye la descripción 3.9.0. Chromium con editor simulado verificó inserción, cancelación y cero clics de envío. Validación editorial correcta. Falta prueba en WhatsApp Web y sustitución del ZIP en Gumroad. Tras verificar entrega, marcar editionVerified y approved, status published, publishedAt real, noindex false, PUBLIC_PURCHASES_ENABLED=true y recompilar.
