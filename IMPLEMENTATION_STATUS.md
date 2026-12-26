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
