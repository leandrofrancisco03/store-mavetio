# MAVETIO STORE

Tienda estática en español construida con Astro 7, TypeScript estricto, Tailwind 4 y Content Collections. La raíz es esta carpeta (`store-mavetio-com`); el dominio previsto es `https://store.mavetio.com`.

## Empezar

Requisitos: Node **24.15.0 o superior** compatible con Astro, npm y Git. Las versiones instaladas están fijadas en `package-lock.json`.

```powershell
npm ci
Copy-Item .env.example .env
npm run dev
```

Abre `http://localhost:4321` (usa la dirección impresa por Astro). Las tres herramientas funcionan sin cuentas ni credenciales. El catálogo y el blog muestran un estado vacío honesto hasta aprobar contenido.

Para revisar localmente Quick CRM y los cinco borradores:

```powershell
$env:CONTENT_PREVIEW='true'
npm run dev
# Al terminar el servidor con Ctrl+C:
Remove-Item Env:CONTENT_PREVIEW
```

La revisión local no habilita compras ni indexación. No subir un build de revisión. `npm run build:review` permite inspeccionar su HTML; regenerar siempre con `npm run build` antes de distribuir `dist`.

## Comandos

| Comando | Resultado |
| --- | --- |
| `npm run dev` | Desarrollo local |
| `npm run build` | Valida contenido y genera `dist`, sitemap, robots y headers CSP |
| `npm run preview` | Sirve el build; para probar headers usar `node scripts/serve-dist.mjs` |
| `npm run check` | Tipos de TypeScript y Astro |
| `npm run lint` | ESLint |
| `npm run test` | Pruebas unitarias |
| `npm run test:e2e` | Navegador, móvil, accesibilidad y herramientas sobre `dist` |
| `npm run test:integration` | Fixtures temporales: checkout interceptado, Markdown, precio, consentimiento; restaura dist al terminar |
| `npm run seo:check` / `npm run links:check` | Auditoría del HTML/XML realmente construido |
| `npm run content:validate` | Esquemas, referencias, activos y confianza editorial |
| `npm run launch:check` | Informe local de preparación y requisitos externos pendientes |
| `npm run verify` | Tipos, lint, unitarias, build y auditoría SEO |

Antes de E2E: `npx playwright install chromium` y `npm run build`. CI instala Chromium y ejecuta los checks; no despliega.

## Contenido y configuración

- [Añadir productos y cambiar precios](docs/product-management.md).
- [Publicar Markdown, tablas, fuentes y CTA](docs/content-writing-guide.md).
- [Configuración y arquitectura](docs/architecture.md).
- [Pagos y fallback](docs/payment-integration.md).
- [Search Console](docs/search-console.md) y [analítica](docs/analytics.md).
- [Despliegue en Cloudflare Pages](docs/deployment.md).
- [Checklist de lanzamiento](docs/launch-checklist.md).
- [Resultados y pendientes reales](IMPLEMENTATION_STATUS.md).

No se han publicado servicios ni modificado DNS o Gumroad. La activación comercial del CRM sigue bloqueada por verificación de edición, archivos, políticas, precio y enlace. Los IDs externos son opcionales. La indexación se habilita explícitamente mediante `PUBLIC_INDEXABLE=true` después de revisión. No equivale a una autorización para desplegar.

## Revisión local del catálogo

npm run dev muestra borradores locales sin indexarlos. npm run dev:public muestra solo contenido publicado con la configuración predeterminada. npm run build conserva los controles de publicación. Variables opcionales y valores predeterminados en src/config/resolve.ts.
Quick CRM 4.0.0 tiene compra directa en npm run build. Para suspender ventas usar PUBLIC_PURCHASES_ENABLED=false y recompilar. npm run dev solo simula. En Cloudflare Production establecer PUBLIC_PURCHASES_ENABLED=true si existía un bloqueo anterior.
Despliegue elegido: Cloudflare Workers Static Assets. Configuración y valores del panel en docs/cloudflare-workers.md.
