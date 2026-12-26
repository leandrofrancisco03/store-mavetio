# Cloudflare Workers Free
Proyecto estático con configuración en wrangler.jsonc. La rama main usa archivos de dist y una página 404 real. El ZIP comercial permanece fuera del sitio.

En la pantalla de creación:
- Project name: store-mavetio
- Build command: npm run build:cloudflare
- Deploy command: npx wrangler deploy
- Preview builds: desactivado para este primer lanzamiento. Con ello el comando Preview queda sin uso.
- Root directory: /
- Rama de producción: main
- Protect with Cloudflare Access: desactivado para la tienda pública.

Variables de compilación:
NODE_VERSION=24.15.0
PUBLIC_INDEXABLE=false

El comando de build fuerza CONTENT_PREVIEW=false y activa las compras. Dominio, correo y proveedor tienen valores predeterminados correctos. Para habilitar indexación después de revisar el sitio, cambiar PUBLIC_INDEXABLE=true y recompilar. IDs de analítica/verificación opcionales. Las variables del panel deben ser variables de build, pues el HTML se genera antes del despliegue.

El token que Cloudflare genere o seleccione debe permitir desplegar este Worker en la cuenta correcta. Su nombre no determina los permisos. No hace falta cambiar un token válido solo por su nombre. No compartir su valor.

Comprobación local:
npm run build:cloudflare
npm run cloudflare:check

El segundo comando empaqueta sin publicar. No ejecuta cambios de dominio. Tras subir los cambios a GitHub y pulsar Deploy, abrir la URL workers.dev. En Settings > Domains & Routes > Add > Custom Domain añadir store.mavetio.com y seguir la validación DNS. Cloudflare debe administrar la zona para ese mecanismo. Revisar cualquier registro existente para store antes de sustituirlo.

Comprobar home, producto, checkout, robots.txt, sitemap.xml y ruta inexistente. Confirmar HTTPS y limitar o deshabilitar workers.dev después de verificar el dominio para reducir duplicados.

La entrega usa Static Assets sin código de Worker dinámico. Consultar límites de almacenamiento y Builds del plan Free. Referencia: https://developers.cloudflare.com/workers/platform/pricing/

Las instrucciones anteriores sobre Pages son alternativas históricas. Este procedimiento corresponde a Workers elegido por el propietario.


## Dependencias corregidas

Los avisos anteriores están resueltos mediante domutils 4.1.2, parse5 8.1.1 o superior y el adaptador parse5-htmlparser2-tree-adapter 8.0.2 o superior. El parche patches/domutils+4.1.2.patch reexporta las comprobaciones de tipos de domhandler que usa Cheerio. No modifica los algoritmos corregidos de domutils. postinstall aplica el parche durante npm ci. Conservar patches en Git y las dependencias de desarrollo durante el build. No usar npm ci --ignore-scripts ni --omit=dev para compilar.

## Indexación

PUBLIC_INDEXABLE=false emite meta robots noindex y X-Robots-Tag noindex, y vacía el sitemap. El sitio sigue accesible y permite compras.
PUBLIC_INDEXABLE=true elimina el bloqueo global y genera un sitemap de páginas públicas aprobadas. Borradores, buscador, 404 y páginas marcadas individualmente como noindex conservan sus exclusiones. Cada cambio requiere recompilar y desplegar.

Para el lanzamiento con visibilidad en buscadores configurar PUBLIC_INDEXABLE=true como variable de build en Production. La indexación depende del rastreo y la decisión de cada buscador y no es inmediata.
Verificaciones finales: npm ci limpio, npm audit sin avisos, 24 unitarias, 18 E2E, compilación indexable con 17 URLs de sitemap y empaquetado dry-run aprobados. Subir también patches/ al repositorio junto con package.json y package-lock.json.
