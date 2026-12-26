# Estado de implementación — MAVETIO STORE

Fecha: 10 de diciembre de 2026 (America/Lima).

## Resultado

Aplicación implementada en la raíz actual, sin despliegue público. Astro 7.4.14, TypeScript estricto, Tailwind 4, colecciones validadas, Markdown sanitizado y MDX de confianza. Repositorio Git local inicializado en main, sin remoto ni push.

Completado: diseño responsive claro/oscuro, navegación móvil, catálogo y ficha comercial, abstracción de pagos/BuyButton con fallback, blog y categorías dinámicas, búsqueda local, tres herramientas gratuitas, recurso descargable, soporte/contacto, borradores legales, SEOHead/JSON-LD/canonical, sitemap.xml, robots.txt, CSP/headers, consentimiento y analítica opcional, verificaciones Google/Bing, CI y documentación.

Quick CRM permanece draft y sin compra. Cinco artículos permanecen pendientes de revisión. Producción excluye físicamente sus páginas; revisión local permite consultarlos. No se han inventado productos públicos, capturas, ventas ni reseñas.

## Verificaciones ejecutadas

| Comando o comprobación | Resultado real |
| --- | --- |
| npm install / lockfile | Dependencias instaladas y package-lock.json generado |
| npm run check | 0 errores, 0 warnings, 0 hints |
| npm run lint | Aprobado |
| npm run test | 21 pruebas aprobadas |
| npm run test:e2e | 14 pruebas aprobadas, Chromium escritorio y móvil |
| npm run test:integration | 8 pruebas aprobadas: checkout interceptado, fallback sin JS, cambio de dominio, precio/Offer, Markdown, CTA, consentimiento, MDX |
| npm run build | Aprobado; 19 páginas base y 404.html para hosting |
| npm run build:review | Aprobado; 25 páginas incluyendo ficha y cinco borradores |
| PUBLIC_INDEXABLE=true npm run verify | Aprobado; 9 URLs públicas en sitemap, sin borradores |
| npm run seo:check final | Aprobado; 19 páginas auditadas, 9 entradas de búsqueda; sitemap vacío por noindex local |
| npm audit | 0 vulnerabilidades después del override corregido de css-what |
| Lighthouse home | Rendimiento 98, accesibilidad 100, buenas prácticas 100, SEO 66; LCP 904 ms, CLS 0, TBT 172 ms |
| Lighthouse generador UTM | Rendimiento 100, accesibilidad 100, buenas prácticas 100, SEO 66; LCP 908 ms, CLS 0, TBT 20 ms |

SEO Lighthouse reducido por noindex intencional en este build local. No equivale a fallo del sitemap de producción. Métricas de laboratorio, no Core Web Vitals de usuarios reales ni INP real. Informes HTML/JSON y capturas en artifacts/ (ignorados por Git). Captura de escritorio inspeccionada visualmente; pruebas responsive y de accesibilidad ejecutadas en ambos tamaños/temas. La ejecución anterior de Lighthouse señaló una observación de coincidencia de nombre accesible del wordmark, cuyo espaciado ya se corrigió y oportunidades de cadena de recursos/CSS; sin infracciones axe en las páginas probadas. Revisión manual exhaustiva con lectores de pantalla pendiente.

Se corrigieron: procesador Markdown de Astro 7, títulos YAML con dos puntos, pérdida de imágenes HTML al sanitizar, separación de MDX confiable, argumentos del ejecutor de integración, metadato duplicado del fixture y alertas transitivas de dependencias. Los fixtures se eliminan al finalizar y dist fue restaurado sin ellos.

## Pendientes externos para lanzamiento comercial

- Logo oficial y capturas/video reales del producto. Marca provisional documentada, sin interfaz simulada.
- Confirmar edición, ZIP, versión, manual y archivos incluidos; revisar especialmente módulo de envíos automatizados y políticas de Gumroad/WhatsApp.
- Precio público y modalidad verificados. Falta reconciliar licencia, soporte, reembolsos e información legal obligatoria mediante revisión humana.
- La página y el checkout se renderizaron en Chromium de escritorio y móvil: producto, vendedor Mavetio y USD 7.50 confirmados. priceVerified y checkoutVerified están en true; no se compró ni se inspeccionó el ZIP. Véase docs/gumroad-verification.md.
- CLI Gumroad no instalada/detectada: landing autocontenida preparada fuera de dist, sin preview autenticado ni sanitization_report. Comandos suministrados documentados, compatibilidad pendiente.
- Completar IDs reales de Search Console/Bing/GA4/GTM si se usarán; no se cargan etiquetas vacías o IDs ficticios en el build final.
- Configurar GitHub remoto y Cloudflare Pages, dominio/TLS, redirección de pages.dev y cuentas externas solo con autorización.
- Validar Schema Markup Validator/Rich Results Test, medición real y Core Web Vitals después de un despliegue autorizado.
- Revisar y aprobar los cinco artículos antes de publicarlos; las métricas SEO no verificadas permanecen vacías.

## Entrega y operación

Ejecutar npm run dev para revisar la tienda. Para ver borradores, asignar CONTENT_PREVIEW=true solo localmente; nunca subir ese build. El build final entregado usa PUBLIC_INDEXABLE=false y compras deshabilitadas. Activar indexación y ventas son pasos separados, después de sus respectivos requisitos.

Documentación: README.md, AGENTS.md, docs/architecture.md, product-management.md, content-writing-guide.md, payment-integration.md, gumroad-landing.md, seo-strategy.md, content-strategy.md, keyword-map.csv, search-console.md, analytics.md, measurement-plan.md, security.md, n8n-integration.md, deployment.md y launch-checklist.md. Especificación original conservada en docs/SPECIFICATION.md.

No se realizaron despliegues, compras, modificaciones de DNS ni cambios en Gumroad u otras propiedades de Mavetio.

## Ampliación técnica completada

- Publicación por fecha: una ficha futura no se exporta ni se vende; validación de coherencia de updatedAt.
- Optimización automática de imágenes raster locales a WebP con variantes responsive. El fixture comercial probó 10 imágenes optimizadas, srcset y carga real en Chromium.
- Schema.org adicional para software, imágenes y videos cuando existe contenido real asociado. No se inventan videos ni versiones.
- Eventos GA4 de catálogo con items saneados, datos comerciales coherentes y protocolo gtag corregido.
- Nombre accesible de la marca corregido mediante espacio explícito.
- Nuevo comando npm run launch:check con informe artifacts/launch-readiness.json, sin activar ventas.
- Verificación pública de Gumroad completada en escritorio/móvil: USD 7.50 y checkout correcto. La página anuncia ZIP de 395.1 KB y devolución de 30 días; no se considera prueba del contenido de entrega ni aprobación legal.
- 21 pruebas unitarias, 14 E2E y 8 de integración aprobadas durante esta ampliación. No se publicaron fixtures y el build se restauró sin ellos.

Permanecen pendientes los archivos reales de la edición y su aprobación, activos oficiales, revisión legal, IDs opcionales y servicios externos autorizados. La nueva comprobación pública sustituye el pendiente anterior de precio/enlace; no sustituye la revisión de edición ni de políticas.

## Revisión local del catálogo

npm run dev muestra borradores locales sin indexarlos. npm run dev:public muestra solo contenido publicado con la configuración predeterminada. npm run build conserva los controles de publicación. Variables opcionales y valores predeterminados en src/config/resolve.ts.
Verificación de desarrollo: npm run verify aprobado, 23 unitarias. build:review generó ficha Quick CRM. E2E pendiente de repetición por conflicto de puerto 4321 y limitaciones del navegador local.
Resultado final que sustituye el pendiente anterior: npm run verify y 18/18 E2E aprobadas en puerto 4397. Chromium con npm run dev comprobó catálogo, ficha y simulación de compra Quick CRM a 1440 y 390 px, sin solicitudes externas ni pedidos. Capturas en artifacts/compra-*.png y simulacion-*.png.

Revisión Quick CRM 3.9.0: ZIP inspeccionado estáticamente, manual presente, automatización confirmada. Sustituye el pendiente de recibir el ZIP. Condiciones para revisión en docs/quick-crm-condiciones.md. Venta bloqueada por modalidad de envío y aprobación comercial pendiente.

Quick CRM: titular aprobó licencia, soporte, actualizaciones y devolución de docs/quick-crm-condiciones.md. Sustituye el pendiente de aprobación de esos textos. El ZIP 3.9.0 disponible confirma el lote completo y ejecuta clics automáticos. Falta revisar el nuevo archivo con confirmación individual y comprobar la entrega actualizada en Gumroad.

Quick CRM 4.0.0 manual preparado en artifacts/Quick-CRM-Manual-4.0.0.zip fuera del sitio. Sustituye la descripción 3.9.0. Chromium con editor simulado verificó inserción, cancelación y cero clics de envío. Validación editorial correcta. Falta prueba en WhatsApp Web y sustitución del ZIP en Gumroad. Tras verificar entrega, marcar editionVerified y approved, status published, publishedAt real, noindex false, PUBLIC_PURCHASES_ENABLED=true y recompilar.
26/12/2026. El titular confirma prueba manual y reemplazo en Gumroad. Quick CRM 4.0.0 publicado en build local. npm run verify aprobado, 23 unitarias y 25 HTML. Chromium 1440 y 390 px: clic desde ficha compilada a gumroad.com/checkout, Quick CRM, Mavetio, USD 7.50. Sin compra ni despliegue. Sustituye pendientes anteriores de edición y venta.
Workers Free preparado: wrangler.jsonc, build:cloudflare, Wrangler 4.177.0 y dry-run aprobados. Build final 25 HTML y SEO aprobado. No se publicó. Los avisos de analizadores HTML de esta preparación fueron corregidos posteriormente mediante actualización coordinada y parche de compatibilidad, detallados al final. Documentación vigente en docs/cloudflare-workers.md.
Corrección final de seguridad: npm ci limpio aplica patches/domutils+4.1.2.patch y npm audit informa 0 vulnerabilidades. npm run verify aprobado. 24 pruebas unitarias y 18 E2E aprobadas. PUBLIC_INDEXABLE=true build:cloudflare y seo:check aprobados: 25 HTML y 17 URLs en sitemap. cloudflare:check dry-run aprobado sin publicación. Sustituye el pendiente de 11 vulnerabilidades.
Blog comercial completado por solicitud del titular: seis tutoriales nuevos de herramientas y guía de extensiones ampliada, siete artículos públicos en código, nueve borradores previos conservados. CTA hacia Quick CRM, enlaces recíprocos herramienta/tutorial, FAQs, fuentes, tabla de contenidos, metadatos, BlogPosting y categorías. verify aprobado, 24 unitarias y 22 E2E aprobadas. Compilación indexable auditada: 34 HTML, 27 URLs sitemap. No se desplegó ni se prometen posiciones o tráfico.
