# MAVETIO STORE — Especificación maestra de desarrollo, SEO y conversión

Versión definitiva · 10 de diciembre de 2026

## 1. Rol y objetivo

Actúa como un equipo multidisciplinario compuesto por:

- Senior Software Architect.
- Senior Full Stack Engineer.
- Especialista en Astro y TypeScript.
- Diseñador UI/UX especializado en ecommerce.
- Especialista en SEO técnico, SEO On-Page y SEO programático.
- Especialista en Content Marketing.
- Especialista en optimización de conversiones (CRO).
- Especialista en accesibilidad, seguridad y rendimiento web.

Tu misión es desarrollar una plataforma comercial completa, profesional, escalable y orientada a conseguir tráfico orgánico y ventas de productos digitales bajo la marca Mavetio.

No quiero únicamente una landing page ni un catálogo básico. Quiero construir un ecosistema comercial de largo plazo que pueda posicionarse en buscadores, publicar contenidos, ofrecer herramientas gratuitas y convertir visitantes en compradores.

La arquitectura debe permitir incorporar cientos de productos y artículos en el futuro sin necesidad de rediseñar el sistema.

Implementa el proyecto completo dentro del repositorio. No te limites a entregar recomendaciones o fragmentos de código.

## 2. Información oficial del proyecto

- Marca: Mavetio.
- Dominio comercial: https://store.mavetio.com
- Sitio corporativo: https://mavetio.com
- Plataforma social: https://social.mavetio.com
- Correo de contacto: info@mavetio.com
- Mercado inicial: público hispanohablante, especialmente Latinoamérica.
- Moneda comercial inicial: USD.
- Proveedor inicial de pagos: Gumroad.
- Cuenta comercial vigente: https://mavetio.gumroad.com/
- Nombre del repositorio: mavetio-store.
- No crear otra cuenta de cobro ni conectar el dominio de la tienda directamente a Gumroad.

Mavetio comercializará progresivamente:

- Software.
- Extensiones para navegadores.
- Aplicaciones.
- Agentes de inteligencia artificial.
- Automatizaciones.
- Workflows de n8n.
- Scripts y herramientas para desarrolladores.
- Plantillas.
- Herramientas SEO.
- Libros digitales.
- Cursos y recursos educativos.
- Soluciones tecnológicas para empresas y emprendedores.

No inventar productos que todavía no existan. Preparar las categorías y arquitectura para incorporarlos posteriormente.

No incluir información personal del propietario, números de teléfono ni direcciones privadas.

El contacto se realizará mediante el correo comercial. No incorporar botones de WhatsApp por defecto.

No presentar Mavetio como una sociedad legalmente constituida sin disponer de documentación que lo confirme.

## 3. Stack tecnológico

Utilizar:

- Astro, versión estable compatible.
- TypeScript con configuración estricta.
- Tailwind CSS.
- Astro Content Collections.
- Markdown y MDX.
- Zod o el mecanismo de validación recomendado por Astro.
- Iconos Lucide o SVG optimizados.
- HTML semántico.
- Generación estática de páginas.
- GitHub.
- Cloudflare Pages.
- Vitest u otra herramienta compatible para pruebas unitarias.
- Playwright para pruebas end-to-end cuando resulte apropiado.

Consultar la documentación oficial actual antes de instalar dependencias.

Evitar dependencias innecesarias.

No utilizar una base de datos, autenticación, carrito propio ni backend complejo durante la primera fase.

Utilizar JavaScript del lado del cliente únicamente cuando aporte funcionalidades reales.

La aplicación debe poder desplegarse con:

- Build command: npm run build
- Output directory: dist
- Production branch: main

Si el repositorio ya contiene archivos, analizar su estructura antes de realizar modificaciones. Reutilizar los componentes correctos y mejorar los deficientes.

## 4. Identidad visual y diseño

Analizar la identidad visual de mavetio.com y mantener coherencia entre las propiedades digitales de Mavetio.

Crear una interfaz con apariencia de producto tecnológico premium.

Requisitos:

- Diseño moderno, profesional y comercial.
- Modo claro y oscuro.
- Detección inicial de las preferencias del sistema.
- Selector manual de tema.
- Persistencia de la preferencia.
- Evitar parpadeos durante el cambio de tema.
- Diseño responsive desde 320 px.
- Navegación móvil.
- Tipografía optimizada y legible.
- Tarjetas de productos profesionales.
- Espaciado consistente.
- Animaciones sutiles.
- Microinteracciones.
- Estados hover y focus.
- Skeletons únicamente cuando sean necesarios.
- Respeto de prefers-reduced-motion.
- Contraste compatible con WCAG 2.2 AA.
- Navegación por teclado.
- Componentes accesibles.
- Iconografía consistente.

No abusar de degradados, animaciones, sombras ni efectos visuales.

No crear un diseño genérico que parezca una plantilla generada automáticamente.

Utilizar el logo oficial de Mavetio cuando esté disponible. Si no se encuentra en el repositorio, preparar una solución tipográfica provisional y documentar dónde colocar el logo real.

No generar imágenes falsas que pretendan representar interfaces reales de nuestros productos.

## 5. Arquitectura de información

Implementar las siguientes rutas:

- /
- /productos/
- /productos/[slug]/
- /categorias/
- /categorias/[slug]/
- /blog/
- /blog/[slug]/
- /blog/categoria/[slug]/
- /herramientas/
- /herramientas/[slug]/
- /recursos-gratuitos/
- /soporte/
- /contacto/
- /sobre-nosotros/
- /privacidad/
- /terminos-y-condiciones/
- /politica-de-reembolsos/
- /licencia-de-software/
- /uso-aceptable/
- /404/

Preparar, pero no publicar hasta disponer de contenido suficiente:

- /comparativas/
- /comparativas/[slug]/
- /alternativas/[slug]/
- /guias/[slug]/
- /ofertas/
- /novedades/
- /changelog/

Mantener una política consistente de trailing slash, minúsculas, caracteres permitidos y URLs amigables.

No indexar páginas vacías, duplicadas, borradores, búsquedas internas ni combinaciones de filtros sin valor SEO.

Las categorías y rutas futuras no deben generar páginas comerciales engañosas ni falsas disponibilidades.

## 6. Estructura del proyecto

Diseñar una estructura mantenible similar a:

```text
mavetio-store/
├── public/
│   ├── images/
│   ├── icons/
│   ├── fonts/
│   ├── robots.txt
│   ├── _headers
│   └── _redirects
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   ├── navigation/
│   │   ├── products/
│   │   ├── blog/
│   │   ├── checkout/
│   │   ├── seo/
│   │   ├── tools/
│   │   └── ui/
│   ├── config/
│   │   ├── site.ts
│   │   ├── store.ts
│   │   ├── seo.ts
│   │   ├── navigation.ts
│   │   └── analytics.ts
│   ├── content/
│   │   ├── products/
│   │   ├── blog/
│   │   ├── categories/
│   │   ├── authors/
│   │   └── tools/
│   ├── layouts/
│   ├── lib/
│   │   ├── seo/
│   │   ├── payments/
│   │   ├── analytics/
│   │   ├── content/
│   │   └── utils/
│   ├── pages/
│   ├── styles/
│   ├── types/
│   └── content.config.ts
├── integrations/
│   └── gumroad/
│       └── landings/
├── scripts/
├── tests/
├── docs/
├── .github/
│   └── workflows/
├── .env.example
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── AGENTS.md
└── README.md
```

Adaptar la estructura a las convenciones de la versión estable utilizada.

Crear AGENTS.md para documentar las reglas permanentes que deberán seguir futuros agentes de programación al trabajar en el proyecto.

## 7. Configuración centralizada

Toda información global debe estar centralizada.

Crear una configuración tipada que controle:

- Nombre comercial.
- Eslogan.
- Dominio principal.
- Dominio de la tienda.
- Correo comercial.
- URLs corporativas.
- Moneda.
- Idioma.
- Redes sociales verificadas.
- Proveedor de pagos.
- URL base de Gumroad.
- Identificador de Google Analytics.
- Verificaciones de buscadores.
- Configuración SEO predeterminada.
- Opciones de indexación.

Configuración inicial de pagos:

```ts
payment: {
  provider: "gumroad",
  baseUrl: "https://mavetio.gumroad.com"
}
```

Si el dominio o proveedor cambia en el futuro, modificar únicamente la configuración central y verificar los enlaces generados. Los artículos conservarán sus URLs internas.

No escribir URLs de Gumroad directamente en múltiples componentes, páginas o artículos.

Implementar una capa de abstracción para proveedores de pago.

Debe permitir:

- Obtener la URL pública del producto.
- Obtener la URL directa de checkout.
- Activar Overlay cuando sea compatible.
- Cambiar de proveedor.
- Configurar excepciones por producto.
- Deshabilitar temporalmente compras.
- Gestionar productos gratuitos.
- Gestionar productos no disponibles.

Utilizar URL y URLSearchParams para generar enlaces válidos.

No almacenar secretos en configuraciones públicas.

## 8. Catálogo de productos

Implementar un sistema de productos mediante Content Collections.

Cada producto debe poder gestionarse mediante Markdown, MDX o datos estructurados compatibles con Astro.

Definir un esquema validado con campos como:

```yaml
id:
slug:
name:
shortName:
brand:
originalBrand:
shortDescription:
description:
category:
subcategory:
tags:
targetAudience:
price:
currency:
originalPrice:
pricingType:
paymentProvider:
paymentSlug:
checkoutUrlOverride:
gumroadProductId:
cover:
thumbnail:
gallery:
video:
features:
benefits:
useCases:
requirements:
compatibility:
limitations:
license:
version:
includedFiles:
installationType:
changelog:
faq:
supportEmail:
relatedProducts:
relatedArticles:
relatedTools:
featured:
status:
publishedAt:
updatedAt:
seoTitle:
seoDescription:
primaryKeyword:
secondaryKeywords:
searchIntent:
canonical:
ogImage:
noindex:
```

Utilizar valores opcionales cuando no correspondan.

Definir estados:

- draft
- published
- coming-soon
- unavailable
- archived

Solo los productos reales, aprobados y publicados podrán generar botones activos de compra.

Los productos deben renderizarse desde una fuente única de información.

Los precios deben permanecer sincronizados entre:

- Tarjetas.
- Página individual.
- CTA.
- Datos estructurados.
- Productos relacionados.
- Comparativas.
- Componentes insertados en artículos.

No inventar descuentos ni precios anteriores.

No crear productos de demostración públicamente indexables.

## 9. Primer producto: Quick CRM for WhatsApp Web

Configurar el primer producto con los siguientes datos.

Nombre original:

ConnectologyIA – Quick CRM for WhatsApp Web

Marca comercial distribuidora:

Mavetio

Nombre corto:

Quick CRM for WhatsApp Web

Identificador interno:

quick-crm-whatsapp

Permalink original facilitado por Gumroad (verificar el identificador requerido por la CLI):

eluvfd

Slug comercial de Gumroad:

quick-crm-whatsapp

Último precio informado, pendiente de contrastar con Gumroad antes del lanzamiento:

7.50 USD

Modalidad:

Pago único, sin suscripción mensual.

URL pública esperada tras el cambio de username (verificar antes del lanzamiento):

https://mavetio.gumroad.com/l/quick-crm-whatsapp

URL directa de compra esperada (verificar en navegador sin efectuar un pago):

https://mavetio.gumroad.com/l/quick-crm-whatsapp?wanted=true

URL interna permanente:

https://store.mavetio.com/productos/quick-crm-whatsapp/

Categorías:

- Software.
- Extensiones de Chrome.
- Productividad.
- CRM y gestión de clientes.

Características documentadas del CRM:

- Etiquetas para clasificar conversaciones.
- Estados de clientes.
- Notas privadas.
- Plantillas de respuestas rápidas.
- Filtros de conversaciones cargadas.
- Almacenamiento local en el navegador.
- Interfaz integrada con WhatsApp Web.
- Instalación manual como extensión de Chrome.
- Arquitectura Chrome Manifest V3.

Público objetivo:

- Emprendedores.
- Pequeños negocios.
- Profesionales independientes.
- Vendedores online.
- Tiendas virtuales.
- Equipos pequeños de atención comercial.
- Usuarios que gestionan clientes mediante WhatsApp Web.

Destacar beneficios reales:

- Organización de clientes.
- Seguimiento comercial.
- Reducción de tareas repetitivas.
- Reutilización de respuestas.
- Clasificación de conversaciones.
- Mayor facilidad para recordar información de clientes.

No afirmar que la extensión reemplaza todas las funciones de un CRM empresarial.

No garantizar compatibilidad futura con cambios de WhatsApp Web.

No afirmar que es un producto oficial de WhatsApp, Meta o Google.

La documentación técnica también menciona un módulo de envíos automatizados, importación de destinatarios y reportes de campañas. Su compatibilidad comercial y cumplimiento de políticas están pendientes de verificación. No promocionar ni habilitar la compra de una edición que incluya ese módulo hasta confirmar su admisión por Gumroad y las condiciones de WhatsApp.

No afirmar que enviar a pocos números garantiza ausencia de bloqueos.

Antes de activar la venta desde Mavetio, comprobar que las funciones descritas, las imágenes, el ZIP distribuido y el manual corresponden a la misma edición.

Preparar la página comercial completa, pero controlar su activación pública mediante el estado del producto.

## 10. SEO de la página del primer producto

Proponer y validar una estrategia de palabras clave.

Palabra clave principal inicial:

CRM para WhatsApp Web

Palabras clave secundarias candidatas:

- CRM WhatsApp sin mensualidad.
- CRM para pequeños negocios.
- Extensión CRM para WhatsApp Web.
- Organizar clientes en WhatsApp.
- Etiquetas para WhatsApp Web.
- Notas para clientes en WhatsApp.
- Respuestas rápidas en WhatsApp Web.
- Gestionar clientes de WhatsApp.
- CRM de pago único.
- Extensión de Chrome para ventas.

Estas palabras clave son hipótesis iniciales. No inventar volumen de búsqueda, CPC, dificultad SEO ni datos de competencia.

Meta title inicial:

CRM para WhatsApp Web sin mensualidad | Mavetio

Meta description inicial:

Organiza clientes en WhatsApp Web con etiquetas, notas privadas y respuestas rápidas. Descubre Quick CRM para Chrome con un único pago de $7.50.

Generar el precio de la metadescripción dinámicamente desde el catálogo, o evitar incorporarlo si no puede mantenerse actualizado.

H1 inicial:

CRM para WhatsApp Web con pago único

La página debe incorporar contenido comercial original y suficientemente útil, sin repetir mecánicamente palabras clave.

Incluir:

- Descripción clara.
- Beneficios.
- Características.
- Capturas reales.
- Compatibilidad.
- Comparativa de funciones.
- Requisitos.
- Instalación.
- Limitaciones.
- Contenido incluido.
- Licencia.
- Preguntas frecuentes.
- Artículos relacionados.
- Herramientas gratuitas relacionadas.
- CTA de compra.

## 11. Página individual de producto y CRO

Construir una plantilla comercial de alto nivel.

Orden recomendado:

1. Breadcrumbs.
2. Título y propuesta de valor.
3. Galería de imágenes o video.
4. Precio.
5. Modalidad de pago.
6. CTA principal.
7. Beneficios destacados.
8. Funciones principales.
9. Casos de uso.
10. Demostración.
11. Comparativa objetiva cuando corresponda.
12. Requisitos y compatibilidad.
13. Qué incluye la compra.
14. Instalación y funcionamiento.
15. Limitaciones.
16. Preguntas frecuentes.
17. CTA final.
18. Productos y artículos relacionados.

Implementar botones como:

- Comprar ahora.
- Obtener Quick CRM.
- Ver características.
- Ver demostración.
- Explorar productos.

Preparar un CTA fijo inferior en dispositivos móviles cuando el producto esté disponible.

En escritorio, utilizar una tarjeta de compra visible durante la navegación si mejora la experiencia.

Mostrar el precio claramente antes del checkout.

Indicar que el procesamiento del pago y la entrega se realizan mediante Gumroad.

No utilizar:

- Testimonios inventados.
- Reseñas falsas.
- Contadores falsos de ventas.
- Escasez artificial.
- Temporizadores engañosos.
- Promesas comerciales no verificadas.
- Garantías que no hayan sido aprobadas.

## 12. Integración profesional con Gumroad

Consultar:

https://gumroad.com/help/article/44-build-gumroad-into-your-website

https://gumroad.com/help/article/144-send-customers-directly-to-your-payment-form

https://gumroad.com/help/article/270-url-parameters

Implementar un componente reutilizable BuyButton.

Debe aceptar:

- ID interno del producto.
- Texto del botón.
- Variante visual.
- Modo de compra.
- Ubicación del CTA para analítica.
- Estado de disponibilidad.

Implementar dos modalidades configurables:

1. Gumroad Overlay mediante la integración oficial.
2. Redirección directa al checkout utilizando wanted=true.

Intentar preservar la experiencia de navegación dentro de Mavetio cuando la integración oficial lo permita.

El pago final seguirá siendo gestionado por Gumroad.

No construir formularios propios para solicitar tarjetas bancarias.

No simular un checkout de Gumroad.

Si el script de Overlay falla, está bloqueado o JavaScript está desactivado, el enlace HTML debe seguir funcionando mediante redirección directa.

Cargar scripts externos únicamente donde sean necesarios.

No introducir el script de Gumroad en todas las páginas del blog indiscriminadamente.

Comprobar el flujo de compra en escritorio y móvil.

No efectuar compras reales para probar el sistema.

## 13. Landing personalizada dentro de Gumroad

Esta tarea es complementaria a Mavetio Store.

Crear:

integrations/gumroad/landings/quick-crm-whatsapp/landing.html

Debe ser un archivo HTML autocontenido, responsive, accesible y compatible con las restricciones del sandbox de Gumroad.

Mantener la identidad de Mavetio.

Incluir:

- Hero comercial.
- Beneficios.
- Características verificadas.
- Imágenes propias del producto.
- Preguntas frecuentes.
- Precio dinámico.
- CTA funcional.
- Información de compatibilidad.
- Información de licencia.
- Modo claro y oscuro.

Utilizar los atributos oficiales facilitados por Gumroad:

- data-gumroad-field="name"
- data-gumroad-field="price"
- data-gumroad-field="description"
- data-gumroad-field="rating"
- data-gumroad-field="review-count"
- data-gumroad-action="buy"

No escribir valoraciones ficticias.

Si no existen reseñas, mostrar un mensaje neutro o no mostrar esa sección.

La landing debe incluir al menos un botón de compra válido.

No depender de hosts de imágenes externos bloqueados.

Utilizar únicamente los recursos autorizados por Gumroad, CSS y los activos propios del producto.

Respetar el límite de 500.000 caracteres indicado por Gumroad.

Evitar librerías externas innecesarias y archivos base64 demasiado grandes.

Preparar documentación para utilizar Gumroad CLI.

Comandos proporcionados por la plataforma:

```bash
gumroad products view eluvfd

gumroad products page preview eluvfd ./landing.html --json --no-input --non-interactive

gumroad products page publish eluvfd ./landing.html --json --no-input --non-interactive

gumroad products page url eluvfd --json --jq '.product.landing_url' --no-input --non-interactive

gumroad products page clear eluvfd --yes --json --no-input --non-interactive
```

Verificar que estos comandos siguen siendo compatibles con la versión instalada de la CLI.

Si la CLI no está instalada, consultar las instrucciones oficiales compatibles con el sistema operativo actual. El entorno habitual de desarrollo es Windows.

No ejecutar instaladores remotos sin verificar su procedencia.

No publicar ni reemplazar la landing comercial existente sin autorización expresa.

Ejecutar primero el preview cuando exista autenticación autorizada.

Revisar sanitization_report y warning.

Corregir elementos eliminados por el sanitizador.

Antes de publicar, confirmar que el botón de compra funciona.

Documentar el procedimiento de restauración de la página predeterminada.

## 14. Sistema profesional de blog

Implementar un blog basado principalmente en Markdown y MDX.

Debe ser compatible con la futura creación automatizada de contenidos mediante n8n y GitHub.

Un artículo nuevo debe poder publicarse añadiendo un archivo Markdown a la colección correspondiente, sin modificar manualmente rutas, menús o componentes.

Ejemplo de frontmatter:

```yaml
---
title:
slug:
description:
excerpt:
author: mavetio
category:
tags: []
primaryKeyword:
secondaryKeywords: []
searchIntent:
contentType:
publishedAt:
updatedAt:
cover:
coverAlt:
ogImage:
featured: false
draft: true
noindex: true
relatedProductIds: []
relatedArticleIds: []
relatedToolIds: []
sources: []
faq: []
---
```

Definir esquemas estrictos y validar los campos requeridos.

Permitir contenido editorial enriquecido mediante:

- H2 y H3.
- H4 cuando corresponda.
- Listas ordenadas y desordenadas.
- Tablas Markdown.
- Tablas comparativas responsive.
- Citas.
- Referencias bibliográficas.
- Enlaces a fuentes originales.
- Notas al pie.
- Bloques de código.
- Resaltado de sintaxis.
- Diagramas accesibles cuando aporten valor.
- Imágenes.
- Figuras y figcaption.
- Videos bajo demanda.
- Alertas informativas.
- Bloques de ventajas y desventajas.
- Preguntas frecuentes.
- Tarjetas de productos.
- CTA comerciales.
- Herramientas interactivas.
- Artículos relacionados.

Utilizar Remark y Rehype cuando sea necesario.

Incorporar soporte para GitHub Flavored Markdown.

Sanitizar contenido que pueda proceder de fuentes externas.

No ejecutar código arbitrario insertado por automatizaciones no confiables.

El contenido Markdown debe renderizarse como HTML completo durante la compilación.

## 15. Componentes editoriales reutilizables

Crear componentes como:

- TableOfContents.
- ArticleHeader.
- ArticleAuthor.
- ArticleMetadata.
- ArticleCard.
- RelatedArticles.
- RelatedProducts.
- ProductCTA.
- ProductCard.
- ComparisonTable.
- StatCard.
- Citation.
- SourcesList.
- Callout.
- ProsCons.
- FAQSection.
- Breadcrumbs.
- ReadingProgress.
- ToolCTA.
- ShareArticle.
- CodeBlock.

Permitir que los CTA y referencias a productos se gestionen mediante identificadores internos.

Ejemplo conceptual para MDX:

```mdx
<ProductCTA
  productId="quick-crm-whatsapp"
  title="Organiza tus clientes con Quick CRM"
/>
```

Para artículos Markdown convencionales, implementar una alternativa segura mediante frontmatter, directivas Markdown controladas o componentes insertados automáticamente por el layout.

No exigir MDX para todos los artículos.

Los artículos generados mediante automatización deben poder utilizar Markdown estándar.

El precio y enlace de compra de ProductCTA deben obtenerse desde el catálogo centralizado.

## 16. Calidad editorial y posicionamiento

Cada artículo deberá responder a una intención de búsqueda concreta.

Clasificar contenidos por:

- Intención informativa.
- Intención comercial.
- Intención transaccional.
- Intención comparativa.
- Intención de navegación.

Tipos de contenido:

- Tutoriales.
- Guías completas.
- Comparativas.
- Alternativas.
- Casos de uso.
- Glosarios.
- Solución de problemas.
- Reseñas de herramientas realmente analizadas.
- Recursos gratuitos.
- Artículos educativos.

No establecer una longitud mínima artificial para todos los artículos.

La extensión debe depender de la pregunta, profundidad necesaria e intención de búsqueda.

Incluir cuando aporten valor:

- Introducciones claras.
- Respuestas directas.
- Ejemplos prácticos.
- Tablas.
- Datos estadísticos reales.
- Fuentes autorizadas.
- Referencias.
- Capturas propias.
- Experiencias verificables.
- Explicaciones originales.
- Ventajas.
- Limitaciones.
- Alternativas.
- Conclusiones.
- CTA relevantes.

Los datos estadísticos deben incluir:

- Fuente original.
- URL de referencia.
- Fecha de publicación.
- Periodo al que corresponde el dato.
- Contexto geográfico o población analizada cuando sea relevante.

No inventar estadísticas.

No citar estudios inexistentes.

No reproducir artículos completos de otras webs.

No alterar artificialmente las fechas de actualización.

No añadir tablas, preguntas frecuentes o citas de relleno únicamente por motivos SEO.

Priorizar contenido útil y verificable.

## 17. Estrategia de topic clusters

Preparar una arquitectura editorial basada en temas relacionados.

Primer cluster:

CRM y organización de clientes en WhatsApp.

Página comercial principal:

/productos/quick-crm-whatsapp/

Artículos candidatos:

- Cómo convertir WhatsApp Web en un CRM.
- Cómo organizar clientes en WhatsApp.
- CRM para WhatsApp sin mensualidad.
- Cómo utilizar etiquetas para gestionar clientes.
- Cómo utilizar respuestas rápidas en WhatsApp Web.
- Cómo guardar notas de clientes.
- Cómo gestionar pedidos de Facebook Marketplace.
- CRM para pequeños negocios: guía práctica.
- Diferencias entre WhatsApp y WhatsApp Business.
- CRM de pago único frente a suscripciones.
- Extensiones de Chrome para mejorar la productividad.
- Cómo organizar el seguimiento comercial.
- Buenas prácticas de comunicación comercial con consentimiento.

Investigar intención de búsqueda y evitar canibalización entre páginas.

No inventar volúmenes de búsqueda.

Preparar clusters adicionales para:

- Automatización con n8n.
- Inteligencia artificial.
- Herramientas SEO.
- Productividad.
- Desarrollo de software.
- Python.
- Automatización empresarial.
- Recursos digitales.

Cada cluster debe relacionarse con productos reales, herramientas gratuitas y contenidos complementarios.

Crear un documento editorial:

docs/content-strategy.md

Incluir ideas de artículos, intención de búsqueda, página objetivo y relaciones de enlazado interno.

## 18. SEO técnico integral

Crear un componente SEOHead o equivalente.

Debe gestionar:

- Title.
- Meta description.
- Canonical.
- Robots.
- Open Graph.
- Twitter Cards.
- URL absoluta.
- Imagen social.
- Tipo de contenido.
- Locale.
- Autor cuando corresponda.
- Fechas editoriales cuando correspondan.
- Datos estructurados.

Implementar:

- HTML semántico generado estáticamente.
- Un H1 descriptivo principal.
- Jerarquía correcta de encabezados.
- URLs legibles.
- Canonical autorreferente en páginas originales.
- Redirecciones 301.
- Manejo correcto de 404.
- Prevención de soft 404.
- Sitemap XML.
- Sitemap index si el volumen lo requiere.
- Robots.txt.
- Enlaces internos rastreables.
- Breadcrumbs.
- Paginación rastreable cuando sea necesaria.
- Gestión de parámetros y filtros.
- Prevención de duplicados.
- Optimización de imágenes.
- Open Graph.
- Metadatos por producto.
- Metadatos por artículo.
- Metadatos por categoría.
- Control de indexación.
- Exclusión de borradores.
- URLs permanentes.

No utilizar meta keywords como técnica de posicionamiento.

No incorporar keyword stuffing, texto oculto ni enlaces artificiales.

Utilizar títulos y descripciones descriptivos, únicos y orientados al usuario.

Como referencia editorial, utilizar títulos de aproximadamente 45-65 caracteres y descripciones de aproximadamente 120-160 caracteres, sin tratarlos como límites rígidos de Google.

Crear un sistema que advierta sobre:

- Metatítulos duplicados.
- Metadescripciones duplicadas.
- URLs duplicadas.
- Canonicals incorrectos.
- Imágenes sin ALT.
- Páginas sin H1.
- Enlaces rotos.
- Páginas huérfanas.
- Productos sin precio válido.
- Páginas indexables sin contenido suficiente.

## 19. Datos estructurados Schema.org JSON-LD

Crear un sistema reutilizable y tipado de generación de JSON-LD.

Incorporar según el tipo de página:

### Página principal

- Organization.
- WebSite.
- WebPage.

### Catálogo

- CollectionPage.
- ItemList.
- BreadcrumbList.

### Página de producto

- Product.
- Offer.
- SoftwareApplication cuando sea semánticamente correcto.
- BreadcrumbList.
- ImageObject cuando aporte información.

### Artículos

- BlogPosting o Article.
- Person u Organization como autor real.
- BreadcrumbList.
- ImageObject.

### Herramientas gratuitas

- WebApplication o SoftwareApplication cuando corresponda.

### Preguntas frecuentes

- FAQPage únicamente cuando el contenido y las políticas vigentes permitan utilizarlo.

No asumir que FAQPage genera resultados enriquecidos en Google para una tienda comercial.

### Videos

- VideoObject únicamente cuando exista un video real y se disponga de sus propiedades requeridas.

Utilizar @id coherentes para conectar entidades.

Los datos deben coincidir con el contenido visible.

Para productos incluir cuando corresponda:

- name.
- description.
- image.
- sku real.
- brand.
- url.
- offers.
- price.
- priceCurrency.
- availability.
- seller.
- applicationCategory.
- operatingSystem o requisitos compatibles verificables.

No inventar:

- GTIN.
- MPN.
- Ratings.
- Reviews.
- AggregateRating.
- Premios.
- Certificaciones.
- Disponibilidad.
- Descuentos.
- Políticas de envío físico para productos digitales.

No generar esquemas contradictorios o entidades duplicadas.

Validar utilizando Schema Markup Validator y Google Rich Results Test cuando sea posible.

Consultar:

https://developers.google.com/search/docs/appearance/structured-data/product-snippet

https://developers.google.com/search/docs/specialty/ecommerce/include-structured-data-relevant-to-ecommerce

https://developers.google.com/search/docs/appearance/structured-data/sd-policies

## 20. Indexación y sitemaps

Configurar el dominio de producción:

https://store.mavetio.com

Generar sitemaps automáticamente.

Permitir segmentación futura por:

- Productos.
- Blog.
- Categorías.
- Herramientas.
- Páginas generales.

Incluir únicamente URLs:

- Canónicas.
- Publicadas.
- Indexables.
- Con respuesta HTTP 200.
- Con contenido útil.

Utilizar lastmod únicamente si representa modificaciones reales.

Generar un robots.txt apropiado.

Declarar las URLs reales de los sitemaps.

No bloquear accidentalmente recursos necesarios para el renderizado.

Excluir entornos de desarrollo y preview mediante noindex o restricciones de acceso apropiadas.

No confiar exclusivamente en robots.txt para impedir la indexación de contenido sensible.

Preparar:

- Google Search Console.
- Bing Webmaster Tools.
- Configuración de verificaciones mediante DNS o meta tags.
- Inspección de URLs.
- Envío de sitemap.
- Verificación de páginas indexables.

No utilizar Google Indexing API para artículos o productos normales fuera de sus casos de uso oficialmente admitidos.

Preparar soporte opcional para IndexNow en buscadores compatibles, sin asumir que garantiza indexación.

Documentar el procedimiento de configuración manual.

No enviar sitemaps ni modificar cuentas externas sin autorización.

## 21. Enlazado interno

Implementar una estrategia automatizable de enlazado interno.

Cada artículo debe poder vincularse a:

- Uno o varios productos relevantes.
- Herramientas gratuitas.
- Artículos relacionados.
- Su categoría.
- Guías complementarias.

Cada producto debe vincularse a:

- Artículos educativos.
- Tutoriales.
- Comparativas relacionadas.
- Herramientas gratuitas.
- Productos complementarios.

Utilizar anchor texts naturales y variados.

No generar enlaces masivos irrelevantes.

No dirigir todos los artículos hacia la misma página comercial si el contexto no lo justifica.

Evitar páginas huérfanas.

Priorizar enlaces HTML accesibles.

Implementar una función que permita resolver productos mediante su identificador interno y devolver su URL canónica en Mavetio.

## 22. SEO programático y futura automatización

Preparar la arquitectura para poder publicar contenido mediante n8n y GitHub.

La automatización futura podrá:

1. Investigar palabras clave.
2. Clasificar intención de búsqueda.
3. Consultar fuentes.
4. Generar un brief editorial.
5. Crear un archivo Markdown.
6. Validar frontmatter.
7. Asociar productos relacionados.
8. Validar enlaces.
9. Crear una rama o pull request.
10. Someter el contenido a revisión.
11. Publicar tras aprobación.
12. Regenerar el sitemap automáticamente.

No implementar todavía una automatización que publique contenido masivamente sin revisión.

Preparar una guía para integrar posteriormente:

- DataForSEO.
- APIs de búsqueda.
- Modelos de inteligencia artificial.
- n8n.
- GitHub API.
- Search Console API.

No requerir estas credenciales para compilar el sitio.

Crear un sistema de control editorial con:

- Draft.
- Pending review.
- Approved.
- Published.
- Archived.

Documentar mecanismos para prevenir:

- Contenido duplicado.
- Canibalización.
- Datos incorrectos.
- Fuentes inventadas.
- Páginas vacías.
- SEO programático de baja calidad.
- Abuso de contenido generado a escala.

Consultar las políticas vigentes de Google Search:

https://developers.google.com/search/docs/essentials/spam-policies

## 23. Herramientas gratuitas

Implementar una arquitectura reutilizable de herramientas web.

Crear inicialmente:

1. Generador de enlaces de WhatsApp.
2. Contador de caracteres SEO.
3. Generador de parámetros UTM.

Las herramientas deben funcionar localmente en el navegador cuando sea posible.

No almacenar datos introducidos por el usuario de forma innecesaria.

Cada herramienta tendrá una página individual con:

- H1 descriptivo.
- Explicación.
- Interfaz funcional.
- Instrucciones.
- Ejemplos.
- Casos de uso.
- Preguntas frecuentes.
- SEO title.
- SEO description.
- Canonical.
- Datos estructurados apropiados.
- Productos relacionados.
- Artículos relacionados.

Preparar futuras herramientas:

- Generador de códigos QR.
- Formateador JSON.
- Validador JSON.
- Conversor CSV a JSON.
- Conversor JSON a CSV.
- Conversor Markdown a HTML.
- Generador de expresiones CRON.
- Generador de robots.txt.
- Generador de sitemap XML.
- Calculadora de comisiones Gumroad.
- Generador de slugs.
- Generador de metadatos.
- Generador de Open Graph.
- Codificador y decodificador Base64.
- Generador de UUID.
- Conversor de timestamps.

No publicar páginas de herramientas que todavía no sean funcionales.

Cada herramienta debe resolver una necesidad real y aportar contenido original.

## 24. Búsqueda interna

Implementar una búsqueda rápida del catálogo y blog.

Evaluar Pagefind u otra alternativa compatible con sitios estáticos.

Debe permitir encontrar:

- Productos.
- Artículos.
- Herramientas.
- Categorías.

Incluir:

- Búsqueda por términos.
- Resultados accesibles.
- Navegación por teclado.
- Estados sin resultados.
- Diseño móvil.

No indexar resultados de búsqueda interna como páginas SEO independientes.

Evitar servicios externos de búsqueda de pago durante la primera fase.

## 25. Analytics y optimización de conversiones

Preparar una integración configurable con Google Analytics 4.

Definir eventos:

- view_item_list
- select_item
- view_item
- begin_checkout
- outbound_checkout_click
- product_cta_click
- tool_used
- resource_download
- search
- article_cta_click

Enviar parámetros apropiados:

- product_id.
- product_name.
- price.
- currency.
- category.
- placement.
- article_slug cuando corresponda.

No registrar teléfonos, correos ni información personal en eventos de analítica.

No contabilizar clics hacia Gumroad como compras confirmadas.

El evento purchase debe emitirse únicamente cuando exista una confirmación real y una integración autorizada.

Preparar integración futura con webhooks de Gumroad y n8n.

En dicha integración futura considerar:

- Validación criptográfica de firmas.
- Protección contra replay.
- Idempotencia.
- Reembolsos.
- Disputas.
- Identificadores únicos de transacciones.
- Minimización de datos personales.
- Almacenamiento seguro de secretos.

No implementar secretos de webhooks en el frontend.

Preparar opciones para medir:

- Visitas.
- Productos más visitados.
- Artículos con mayor tráfico.
- Clics en CTA.
- Uso de herramientas.
- Tasa de paso al checkout.
- Conversiones reales cuando estén disponibles.
- Ingresos atribuidos cuando puedan verificarse.

Implementar consentimiento de analítica cuando corresponda.

No instalar cookies ni scripts innecesarios.

## 26. Rendimiento y Core Web Vitals

Priorizar:

- LCP igual o inferior a 2.5 segundos.
- INP igual o inferior a 200 ms.
- CLS igual o inferior a 0.1.

Estos valores son objetivos de experiencia de usuario y deberán evaluarse con datos reales cuando estén disponibles.

Optimizar:

- Imágenes responsivas.
- WebP y AVIF.
- Width y height.
- Srcset y sizes.
- Lazy loading bajo el primer viewport.
- Imagen LCP sin lazy loading.
- Fuentes locales cuando sea posible.
- Preload únicamente cuando sea necesario.
- Minificación.
- CSS crítico cuando corresponda.
- Reducción de JavaScript.
- Carga diferida de scripts externos.
- Videos bajo demanda.
- Evitar layout shifts.
- Evitar dependencias duplicadas.
- Caché de activos versionados.
- Compresión disponible en Cloudflare.

No sacrificar funcionalidad o accesibilidad únicamente para mejorar una puntuación de Lighthouse.

Ejecutar Lighthouse en páginas representativas.

Intentar alcanzar puntuaciones altas, documentando las limitaciones reales de scripts externos y del entorno de pruebas.

## 27. Imágenes y recursos multimedia

Crear un sistema organizado para imágenes.

Permitir:

- Portadas de productos.
- Miniaturas.
- Galerías.
- Capturas de pantalla.
- Imágenes de artículos.
- Imágenes Open Graph.
- Logotipos.
- Iconos.
- Videos demostrativos.

Utilizar nombres descriptivos.

Añadir textos ALT útiles.

No repetir palabras clave en todos los ALT.

Optimizar dimensiones y peso.

Preparar imágenes sociales de aproximadamente 1200 × 630 px.

Preparar favicon e iconos de la marca.

Utilizar exclusivamente imágenes propias, licenciadas o autorizadas.

Si faltan capturas reales del producto, documentar cuáles se necesitan.

No inventar interfaces ni presentarlas como capturas reales.

## 28. Internacionalización futura

La primera versión será en español.

Configurar:

- lang="es"
- Moneda USD.
- Fechas mediante Intl.
- Formatos numéricos localizados.
- Textos reutilizables.

Preparar una arquitectura que permita añadir inglés en el futuro.

No crear traducciones automáticas vacías o páginas duplicadas.

Implementar hreflang únicamente cuando existan versiones equivalentes reales.

No crear cientos de páginas por país, ciudad o profesión cambiando únicamente palabras geográficas.

Una página localizada deberá aportar información realmente diferenciada.

## 29. Páginas legales

Crear borradores profesionales para:

- Política de privacidad.
- Términos y condiciones.
- Política de reembolsos.
- Licencia de software.
- Uso aceptable.

Utilizar info@mavetio.com como contacto.

Explicar claramente:

- Mavetio comercializa productos digitales.
- Gumroad procesa los pagos y facilita la entrega.
- Las compras pueden estar sujetas a condiciones de Gumroad.
- Los requisitos técnicos se detallan por producto.
- Los productos pueden utilizar dependencias y servicios de terceros.
- La compatibilidad con plataformas externas puede cambiar.
- El comprador debe respetar las condiciones de las plataformas utilizadas.
- No se garantiza disponibilidad perpetua de servicios externos.
- No se permite el uso ilícito ni comunicaciones comerciales no solicitadas.
- No se permite redistribuir o revender productos sin autorización, salvo derechos expresamente otorgados por sus licencias.
- Las licencias de terceros deben respetarse.

Para Quick CRM:

- Identificarlo como herramienta independiente.
- No afirmar afiliación con WhatsApp, Meta o Google.
- Explicar las limitaciones del almacenamiento local.
- Explicar las posibles consecuencias de cambios en WhatsApp Web.
- No garantizar que una cuenta nunca será suspendida.
- No presentar límites numéricos como garantía contra bloqueos.
- Exigir respeto del consentimiento y privacidad de los contactos.

Las condiciones de reembolso deben coincidir con las configuradas realmente en Gumroad.

No publicar una política de no reembolsos absoluta si contradice los derechos aplicables.

No inventar números de registro, direcciones legales ni datos societarios.

Identificar los textos legales como pendientes de revisión humana.

No afirmar que fueron revisados por un abogado.

## 30. Seguridad

Implementar buenas prácticas de seguridad.

- No exponer secretos.
- No publicar credenciales.
- No subir archivos .env al repositorio.
- Mantener .env.example.
- Validar entradas.
- Sanitizar Markdown externo.
- Escapar contenido dinámico.
- Evitar XSS.
- Revisar riesgos de dependencias.
- Configurar Content Security Policy compatible con las integraciones necesarias.
- Configurar Referrer-Policy.
- Configurar X-Content-Type-Options.
- Configurar Permissions-Policy cuando corresponda.
- Protección apropiada frente a framing.
- HTTPS.
- Enlaces externos seguros.
- Minimización de datos personales.

No introducir configuraciones CSP tan restrictivas que rompan el checkout oficial.

Documentar los dominios externos permitidos y su finalidad.

No utilizar eval ni ejecutar contenido editorial como código arbitrario.

## 31. Integración con el ecosistema Mavetio

Incorporar enlaces coherentes hacia:

- https://mavetio.com
- https://social.mavetio.com

En mavetio.com se ofrecen los servicios corporativos.

En store.mavetio.com se comercializan productos digitales.

La plataforma social deberá enlazarse únicamente de manera contextual, cuando su función esté verificada.

No inventar precios, funcionalidades o disponibilidad comercial de otros servicios.

Preparar enlaces corporativos en header, footer o páginas relevantes.

Mantener una identidad visual y de marca consistente.

No modificar los repositorios de esas otras plataformas sin autorización.

## 32. CI/CD y pruebas

Configurar scripts como:

- npm run dev
- npm run build
- npm run preview
- npm run check
- npm run lint
- npm run test
- npm run test:e2e
- npm run seo:check
- npm run content:validate
- npm run links:check

Adaptar los comandos a las herramientas elegidas.

Configurar GitHub Actions para validar pull requests.

Ejecutar:

- Instalación reproducible.
- Type checking.
- Validación de contenido.
- Lint.
- Pruebas.
- Compilación.
- Comprobación de enlaces.
- Auditoría de SEO.

Crear pruebas para:

- Generación de URLs de Gumroad.
- Cambio de dominio del proveedor de pagos.
- Generación de metadatos.
- JSON-LD.
- Exclusión de borradores.
- Generación de rutas.
- Precios.
- Productos relacionados.
- CTA.
- Herramientas gratuitas.
- Navegación móvil.
- Modo oscuro y claro.
- Fallback de checkout.
- Páginas 404.

No marcar pruebas como aprobadas si no fueron ejecutadas.

## 33. Despliegue en Cloudflare

Preparar el proyecto para Cloudflare Pages.

Documentar:

- Configuración de GitHub.
- Build command.
- Output directory.
- Variables de entorno.
- Configuración de dominio personalizado.
- HTTPS.
- Redirecciones.
- Headers.
- Caché.
- Entornos de preview.
- Rollback.

Dominio objetivo:

store.mavetio.com

No crear registros DNS automáticamente.

No modificar el dominio principal ni otros subdominios.

No conectar store.mavetio.com directamente a Gumroad.

Evitar indexación duplicada entre el dominio pages.dev y el dominio comercial.

Documentar cómo redirigir o deshabilitar la versión duplicada de producción.

## 34. Documentación obligatoria

Crear:

README.md

AGENTS.md

docs/architecture.md

docs/seo-strategy.md

docs/content-strategy.md

docs/content-writing-guide.md

docs/product-management.md

docs/payment-integration.md

docs/gumroad-landing.md

docs/deployment.md

docs/analytics.md

docs/security.md

docs/n8n-integration.md

docs/launch-checklist.md

Documentar especialmente:

- Cómo añadir un producto.
- Cómo cambiar un precio.
- Cómo cambiar el username de Gumroad.
- Cómo publicar un artículo Markdown.
- Cómo añadir tablas.
- Cómo añadir citas.
- Cómo insertar CTA.
- Cómo asociar artículos con productos.
- Cómo crear una herramienta gratuita.
- Cómo crear categorías.
- Cómo gestionar borradores.
- Cómo configurar Search Console.
- Cómo desplegar cambios.
- Cómo validar SEO.
- Cómo gestionar redirecciones.
- Cómo integrar n8n posteriormente.

La documentación debe permitir que otro desarrollador o agente pueda continuar trabajando sin depender de esta conversación.

## 35. Prioridades de implementación

### Fase 1 — Infraestructura comercial

- Configuración del proyecto.
- Sistema de diseño.
- Layouts.
- Header y footer.
- Catálogo.
- Plantilla comercial.
- Integración Gumroad.
- Configuración centralizada.
- SEO técnico.
- Responsive.
- Modo claro y oscuro.

### Fase 2 — Contenido y captación

- Blog Markdown y MDX.
- Componentes editoriales.
- Categorías.
- Enlazado interno.
- Sitemap.
- Datos estructurados.
- Búsqueda interna.
- Primeras tres herramientas gratuitas.

### Fase 3 — Calidad y lanzamiento

- Analítica.
- Seguridad.
- Pruebas.
- Optimización de rendimiento.
- Auditoría SEO.
- Documentación.
- Preparación del despliegue.

### Fase 4 — Expansión

Dejar preparada la arquitectura, sin desarrollar infraestructura innecesaria:

- Nuevos productos.
- Automatización editorial con n8n.
- SEO programático controlado.
- Integraciones con APIs.
- Internacionalización.
- Webhooks de ventas.
- Licencias de software.
- Recursos descargables.
- Nuevos proveedores de pago.

## 36. Criterios de aceptación

El proyecto se considerará técnicamente preparado para revisión cuando:

- Compile correctamente.
- Sea responsive.
- Tenga navegación funcional.
- Los productos se gestionen desde una fuente única.
- Los artículos se generen desde Markdown o MDX.
- Los botones de compra tengan fallback funcional.
- Cambiar el dominio de Gumroad requiera una única modificación global, salvo excepciones explícitas.
- Los metadatos sean únicos.
- Los canonicals sean correctos.
- Los datos estructurados sean válidos.
- El sitemap excluya borradores.
- No existan enlaces internos rotos.
- Las páginas publicadas tengan contenido útil.
- No existan secretos expuestos.
- Las tres herramientas gratuitas funcionen.
- La búsqueda interna funcione.
- El sitio cumpla objetivos razonables de accesibilidad.
- Existan instrucciones reproducibles de despliegue.
- Exista documentación para continuar desarrollándolo.
- Las limitaciones pendientes estén identificadas.
- No se publiquen productos cuya comercialización todavía no haya sido confirmada.

## 37. Instrucciones finales de ejecución

Comienza analizando el repositorio y los archivos existentes.

Después:

1. Define un plan técnico breve.
2. Selecciona dependencias compatibles.
3. Implementa la arquitectura.
4. Desarrolla los componentes y páginas.
5. Configura el catálogo.
6. Implementa el sistema editorial.
7. Implementa SEO y datos estructurados.
8. Desarrolla las herramientas gratuitas.
9. Integra los mecanismos de compra.
10. Ejecuta las pruebas.
11. Corrige los errores reales.
12. Realiza una auditoría final.
13. Documenta los resultados.
14. Entrega las instrucciones exactas de despliegue.

Toma decisiones técnicas autónomamente cuando sean reversibles y no impliquen costes ni modificaciones externas.

Si faltan logos, imágenes, credenciales o identificadores de analítica, utiliza configuraciones opcionales y documenta los requisitos pendientes. No bloquear el desarrollo por esos recursos; bloquear únicamente las publicaciones o compras que dependan de requisitos no verificados.

No detengas toda la implementación por un recurso visual faltante.

No inventes contenido, productos, estadísticas, opiniones de clientes ni resultados de pruebas.

No publiques automáticamente, no realices compras reales y no modifiques DNS, Gumroad ni otros servicios externos sin autorización.

Prioriza una arquitectura sólida, SEO sostenible, experiencia de usuario, escalabilidad, seguridad y conversión comercial.

El objetivo final es construir una plataforma tecnológica que pueda crecer durante años, no una simple página de demostración.

Continúa con las siguientes ampliaciones obligatorias antes de iniciar la implementación.

## 38. Configuración exacta de variables de entorno

Crear `.env.example` en la raíz del repositorio con estas variables y un comentario explicando cada una:

```dotenv
PUBLIC_SITE_URL=https://store.mavetio.com
PUBLIC_GUMROAD_BASE_URL=https://mavetio.gumroad.com
PUBLIC_CONTACT_EMAIL=info@mavetio.com
PUBLIC_GOOGLE_SITE_VERIFICATION=
PUBLIC_BING_SITE_VERIFICATION=
PUBLIC_GA_MEASUREMENT_ID=
PUBLIC_GTM_ID=
PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN=
```

Crear tipos de entorno y validación para URLs e identificadores opcionales. Utilizar los mecanismos vigentes de Astro/Vite para cargar variables en el build y en los archivos de configuración; no asumir que import.meta.env funciona en todos los contextos de configuración. Una sola fuente efectiva de configuración, con defaults públicos coherentes y prioridad explícita de variables de entorno. No introducir secretos bajo el prefijo PUBLIC_. Mantener `.env` y variantes locales fuera de Git, con excepción de `.env.example`.

En desarrollo, documentar copiar `.env.example` a `.env` (PowerShell: `Copy-Item .env.example .env`). En Cloudflare Pages, configurar las variables del entorno Production desde Settings → Variables and Secrets (o la ubicación equivalente vigente), y ejecutar un nuevo despliegue. Las variables de un sitio estático se resuelven durante el build; no prometer actualización en tiempo real. Separar Production de Preview.

El sitio debe compilar sin ningún ID opcional. No cargar scripts ni emitir meta tags vacíos. No usar IDs de ejemplo como si fueran reales. No exigir tokens de Gumroad, DataForSEO o Google para construir el sitio.

## 39. Search Console: implementación y guía de verificación

Crear `src/components/seo/SEOHead.astro` o el componente equivalente, utilizado por todos los layouts públicos. Si PUBLIC_GOOGLE_SITE_VERIFICATION tiene valor, renderizar en el HTML estático del head:

```astro
---
const verification = import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
---
{verification && <meta name="google-site-verification" content={verification} />}
```

Este es un ejemplo conceptual: integrarlo sin duplicar frontmatter ni componentes. El valor debe ser únicamente el token que Google entrega en content, no la etiqueta HTML completa. Aplicar el mismo patrón para Bing con `msvalidate.01` y PUBLIC_BING_SITE_VERIFICATION. La verificación no debe depender de JavaScript, cookies ni consentimiento de analítica. Mantener el token después de verificar.

Crear `docs/search-console.md` con instrucciones exactas:

1. Abrir https://search.google.com/search-console/ con la cuenta propietaria.
2. Si ya existe una propiedad de dominio verificada para mavetio.com, conservarla. Abarca sus subdominios. Añadir también una propiedad de prefijo de URL `https://store.mavetio.com/` para separar métricas de la tienda; puede verificarse automáticamente si la propiedad superior ya pertenece al mismo usuario.
3. Si se requiere verificar la propiedad de dominio, utilizar el TXT entregado por Google en Cloudflare DNS; no sustituir ni borrar registros existentes. No inventar el token ni crear un registro sin autorización.
4. Para la propiedad de prefijo de URL, permitir verificación mediante etiqueta HTML: copiar el token a PUBLIC_GOOGLE_SITE_VERIFICATION en .env y en Cloudflare Pages Production, desplegar, comprobar el código fuente de la home pública y pulsar Verificar. Como alternativa documentar la subida del archivo HTML de Google a public/ sin modificar su nombre ni contenido.
5. Generar mediante la integración oficial de sitemap de Astro o un generador propio verificado. Documentar la ruta real emitida, por ejemplo `/sitemap-index.xml` con sus sitemaps hijos. No asumir que existe `/sitemap.xml` si el build no lo genera. robots.txt debe declarar la ruta exacta. Probar las respuestas HTTP y el XML antes de enviar.
6. En Search Console → Sitemaps, enviar el sitemap real de la tienda. Inspeccionar la home, catálogo, primer producto aprobado y artículos principales. Solicitar indexación manual solo cuando proceda. No repetir solicitudes masivamente.
7. Documentar las métricas de Rendimiento, Indexación de páginas, Sitemaps, Core Web Vitals y mejoras de resultados enriquecidos cuando estén disponibles.
8. Preparar filtros y consultas por URL, país, dispositivo, consulta, impresiones, clics, CTR y posición media. Explicar cómo distinguir falta de impresiones, CTR bajo y problemas de conversión.

La propiedad de Search Console no necesita un script de seguimiento. GA4 es una integración separada. No utilizar Indexing API para productos, blogs o utilidades convencionales. Enviar un sitemap no garantiza rastreo, indexación ni posicionamiento. Fuentes oficiales:
- https://support.google.com/webmasters/answer/9008080
- https://support.google.com/webmasters/answer/34592
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
- https://developers.google.com/search/apis/indexing-api/v3/quickstart

## 40. Analítica configurable y seguimiento real de ventas

Implementar un componente Analytics.astro con configuración opcional y consentimiento cuando corresponda. Usar GA4 directo o GTM, no duplicar etiquetas ni page_view cuando ambos estén configurados. Si se activa GTM, documentar la necesidad de configurar los tags dentro del contenedor y probarlos. No enviar datos personales, contenido de herramientas ni consultas que puedan contener teléfonos o correos.

Documentar creación de un flujo web GA4 para https://store.mavetio.com, copiar el ID G-... a PUBLIC_GA_MEASUREMENT_ID, desplegar y comprobar DebugView/Realtime. Separar métricas del sitio, clics de checkout y compras confirmadas. Usar items[] y currency/value apropiados para eventos ecommerce GA4. Si no se observa inicio de checkout, registrar solo el clic saliente. Preparar UTMs para campañas propias sin añadirlas a enlaces internos o canonicals. No duplicar purchase por recarga de recibos; futuras compras confirmadas deben utilizar transaction_id estable.

Consultar la integración oficial de analítica de Gumroad antes de implementar medición entre dominios: https://gumroad.com/help/article/174-third-party-analytics. Si no puede verificarse continuidad de sesión o atribución, documentar la limitación y reconciliar ventas con el panel Gumroad. Preparar webhook seguro como fase posterior, sin inventar mecanismos de firma; seguir la especificación vigente del proveedor. Nunca confiar en un evento del navegador como prueba de pago.

Crear `docs/measurement-plan.md` con un cuadro de métricas semanales: impresiones, clics orgánicos, CTR, URLs indexadas, sesiones, vistas de producto, clics de compra, ventas verificadas, ingresos brutos, comisiones, devoluciones y neto. Definir denominadores y distinguir estimaciones de cifras reales. No prometer ventas ni una tasa de conversión predeterminada.

## 41. Investigación de palabras clave y calendario editorial inicial

Crear `docs/keyword-map.csv` con columnas: keyword, idioma, mercado, intención, cluster, URL objetivo, tipo de página, prioridad, volumen, dificultad, fuente, fecha de medición, estado. Dejar vacías las métricas no verificadas. Investigar resultados de búsqueda reales cuando exista acceso autorizado y registrar observaciones; no inventar búsquedas realizadas. Evitar competir con artículos de mavetio.com que cubran la misma intención: analizar las rutas existentes, enlazar cuando corresponda y documentar conflictos sin modificar la web principal.

Preparar al menos cinco borradores editoriales útiles y diferenciados: guía para organizar clientes de WhatsApp Web, uso de etiquetas y estados, notas y seguimiento comercial, respuestas rápidas, y comparación entre CRM de pago único y suscripción. Usar funciones verificadas y fuentes oficiales cuando proceda. No activar promociones ni CTA de compra del producto hasta aprobar su edición comercial. Los artículos deben poder aportar valor por sí mismos, incluso antes de publicar el producto. No simular experiencia de primera mano. Incluir citas próximas a afirmaciones, referencias con fecha, tablas comparativas accesibles, imágenes propias y CTA contextuales mediante IDs de producto. No inventar datos estadísticos; si no hay fuentes fiables, omitir la estadística.

Crear una plantilla `.md` completa para futuros artículos con frontmatter, tablas GFM, fuentes estructuradas y mecanismo de CTA seguro. Crear un ejemplo funcional de inserción de producto desde Markdown estándar sin requerir MDX. Mantener MDX únicamente para contenido de autores de confianza: no compilar MDX arbitrario procedente de automatizaciones externas. Validar IDs relacionados y publicar solo después de revisión.

## 42. Auditoría automatizada de producción y SEO

Añadir un script que inspeccione los HTML y XML efectivamente generados en dist. Debe verificar: títulos y descripciones únicos cuando corresponda, H1 principal, canonical absoluto de producción, robots meta, JSON-LD parseable, imágenes con atributos apropiados, enlaces internos, coincidencia de precio visible y Offer, ausencia de dominios antiguos en enlaces activos, exclusión de borradores del sitemap y búsqueda interna, y ausencia de páginas vacías indexables. Comprobar que el sitemap enlaza únicamente URLs públicas previstas, no pages.dev ni localhost. La inclusión en sitemap debe depender del mismo predicado de publicación/indexación utilizado por las rutas. No confiar en noindex para proteger archivos privados: no incluir contenido confidencial en dist.

Crear pruebas específicas que comprueben que cambiar PUBLIC_GUMROAD_BASE_URL actualiza todos los BuyButton, y que los artículos siguen enlazando a sus URLs internas. Probar URLs con y sin wanted=true, enlaces alternativos por producto, comportamiento ante bloqueo de scripts y productos no aprobados. Comprobar que no se envían parámetros de seguimiento sensibles al checkout. Consultar https://gumroad.com/help/article/44-build-gumroad-into-your-website y https://gumroad.com/help/article/144-send-customers-directly-to-your-payment-form para los atributos oficiales del Overlay, incluidos los necesarios cuando existan varios productos.

Mantener separada la landing sandbox de Gumroad de la página estática indexable de Mavetio; no copiar contenido comercial literalmente entre ambas si puede evitarse. La landing externa es secundaria frente a la tienda y nunca debe impedir la compra. No publicar sin verificar los enlaces nuevos, la edición y las condiciones comerciales. No inventar resultados enriquecidos ni asegurar indexación en motores de IA. AEO/GEO se limita a contenido claro, entidades coherentes, evidencia y HTML accesible, no a supuestos trucos de posicionamiento.

## 43. Prioridad real de lanzamiento: conseguir clientes, no sobreingeniería

La prioridad es entregar una primera versión pequeña pero completa y desplegable, antes de expandir el número de páginas. Implementar primero configuración, diseño, catálogo, detalle de producto, compra con fallback, blog Markdown, SEOHead, sitemap, robots, verificación de buscadores, páginas de soporte y pruebas esenciales. Después completar las herramientas gratuitas, búsqueda, componentes adicionales y landing de Gumroad. No crear infraestructura de backend innecesaria ni bloquear la primera entrega por integraciones futuras.

Crear `docs/launch-checklist.md` con condiciones verificables para lanzamiento: logo y activos propios, precio confirmado, enlace nuevo de Gumroad comprobado, descripción consistente con el ZIP, manual vigente, aprobación de comercialización de la edición, condiciones legales y reembolsos revisados, build correcto, móvil, enlaces de compra y fallback, dominio, TLS, canonical, robots, sitemap, propiedad Search Console y medición opcional. No publicar datos legales inventados; identificar información obligatoria faltante para revisión antes de vender. No afirmar que usar pocos destinatarios evita bloqueos ni que los términos legales anulan las políticas de terceros.

Preparar cinco artículos iniciales como borradores, sin simular fuentes, y una lista de acciones comerciales de bajo coste: demostraciones reales, publicación orgánica en comunidades que lo permitan y atención a consultas entrantes. No automatizar mensajes no solicitados. Definir hipótesis de conversión y criterios para revisar precio únicamente cuando existan datos suficientes. No exigir cientos de artículos antes de publicar.

Entregar un resumen final de implementación con: archivos creados, comandos ejecutados y resultados reales, limitaciones, decisiones técnicas, pendientes, variables que debo completar, instrucciones de publicación y lista de verificación. Si el entorno no permite ejecutar una prueba, indicar exactamente qué quedó sin verificar. No modificar servicios externos sin autorización. Priorizar resultados funcionales sobre documentación excesiva; mantener un registro de tareas pendientes si el alcance no cabe en una sola sesión.

**Comienza ahora a implementar el proyecto, por fases verificables, manteniendo la especificación completa como referencia permanente.**
