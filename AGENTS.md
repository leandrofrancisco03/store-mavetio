# MAVETIO STORE — reglas permanentes

Leer `docs/SPECIFICATION.md` y `IMPLEMENTATION_STATUS.md` antes de modificar el proyecto.
La raíz real es esta carpeta, aunque el dominio sea store.mavetio.com.

- Astro estático, TypeScript estricto, Tailwind, Content Collections, Markdown seguro y MDX solo de autores confiables. No introducir backend, carrito ni autenticación sin necesidad aprobada.
- Configuración global en `src/config/resolve.ts`. Catálogo como única fuente de precios y enlaces; usar la abstracción de pagos y BuyButton.
- No publicar, comprar, modificar DNS o Gumroad ni enviar mensajes sin autorización explícita.
- Quick CRM permanece borrador y sin compra hasta verificar edición, ZIP, manual, activos, precio, enlace, políticas y aprobación comercial. No eludir los bloqueos para llenar el catálogo.
- Nunca inventar productos, reseñas, estadísticas, capturas reales, entidad legal o resultados de pruebas.
- No enviar entradas de herramientas, consultas de búsqueda ni datos personales a analytics. No confundir clic con compra.
- Un solo criterio de publicación para rutas, relaciones, búsqueda y sitemap. Borradores fuera de dist de producción. Preview privado/local, siempre noindex.
- Sanitizar Markdown de automatización; no aceptar MDX arbitrario. Revisar fuentes, IDs relacionados y duplicados antes de publicar.
- Español, USD, accesibilidad por teclado, responsive desde 320 px, tema persistente y movimiento reducido.
- Ejecutar `npm run verify` y `npm run test:e2e` para cambios funcionales. Registrar resultados reales y límites en IMPLEMENTATION_STATUS.md.
- Mantener `.env` fuera de Git. No usar secretos PUBLIC_. No modificar otros repositorios de Mavetio.
- Mantener manuales, checklist y estado al cambiar comportamiento. No crear rutas futuras vacías indexables.
Cloudflare Workers Static Assets es el destino elegido por el titular. Usar wrangler.jsonc, build:cloudflare y validación dry-run antes de publicar.
