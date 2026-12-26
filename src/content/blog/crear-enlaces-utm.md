---
title: "Cómo crear enlaces UTM y nombrar tus campañas"
slug: "crear-enlaces-utm"
description: "Aprende a elegir fuente, medio y campaña, conserva los parámetros de destino y prueba enlaces UTM antes de compartirlos en acciones externas."
excerpt: "Aprende a elegir fuente, medio y campaña, conserva los parámetros de destino y prueba enlaces UTM antes de compartirlos en acciones externas."
author: "mavetio"
category: "herramientas-digitales"
contentType: "tutorial"
draft: false
editorialStatus: "published"
reviewed: true
noindex: false
publishedAt: "2026-12-26"
primaryKeyword: "cómo crear enlaces UTM"
seoTitle: "Cómo crear enlaces UTM y nombrar tus campañas | Mavetio"
seoDescription: "Aprende a elegir fuente, medio y campaña, conserva los parámetros de destino y prueba enlaces UTM antes de compartirlos en acciones externas."
relatedToolIds: ["generador-utm"]
relatedProductIds: []
relatedArticleIds: ["crear-slugs-seo"]
faq: [{"question": "¿Añadir UTM confirma una venta?", "answer": "Solo etiqueta el enlace. La confirmación de una venta requiere datos de la transacción y una medición configurada correctamente."}, {"question": "¿Puedo usar UTM dentro de mi propia web?", "answer": "Para navegación interna conviene conservar URLs limpias y medir interacciones mediante eventos configurados para ese propósito."}]
sources: [{"title": "Documentación de referencia", "url": "https://support.google.com/analytics/answer/10917952", "accessedAt": "2026-12-26"}]
---

Los parámetros UTM son etiquetas que añades a una URL para identificar el origen de una visita en una herramienta de analítica compatible. Define una convención antes de generar enlaces para poder comparar campañas sin dividir los datos entre nombres equivalentes.

## Decide fuente, medio y campaña

| Parámetro | Qué identifica | Ejemplo |
| --- | --- | --- |
| utm_source | Origen de difusión | newsletter |
| utm_medium | Tipo de canal | email |
| utm_campaign | Iniciativa concreta | recursos-diciembre |
| utm_content | Variante del enlace | boton-principal |
| utm_term | Término de campaña cuando corresponda | palabra-del-anuncio |

Los ejemplos son nombres ilustrativos. En publicidad con etiquetado automático, revisa las instrucciones de la plataforma y la configuración de Analytics antes de añadir etiquetas manuales.

## Genera una URL consistente

Abre el [generador UTM](/herramientas/generador-utm/), pega la URL completa y completa fuente, medio y campaña. Mantén una regla de minúsculas y guiones para que todas las personas del equipo redacten los nombres de la misma forma.

La utilidad conserva los parámetros ajenos a UTM y el fragmento de la URL. Si un UTM ya existe, se sustituye por el valor indicado. Los opcionales vacíos se eliminan. Comprueba el destino cuando haya parámetros necesarios para filtrar, identificar o presentar contenido.

## Evita dividir una misma campaña

Escribe los nombres en una tabla antes de enviar materiales. Usar «newsletter», «Newsletter» y «correo-semanal» para el mismo origen puede complicar el análisis. Decide también cómo distinguir enlaces de cabecera, botones y texto.

No incluyas correos, nombres de clientes, teléfonos ni identificadores privados. Las URLs se comparten, aparecen en el navegador y pueden quedar registradas por servicios externos.

## Prueba antes de distribuir

1. Abre la URL generada y confirma que llegue al destino correcto.
2. Revisa que mantenga los parámetros necesarios.
3. Comprueba la configuración de medición y el consentimiento.
4. Conserva la versión aprobada junto al material de campaña.

Una URL etiquetada no garantiza que se registre una visita o una compra. El consentimiento, los bloqueos y la continuidad entre dominios influyen. Un clic hacia Gumroad tampoco prueba una venta.

## Dónde utilizar las etiquetas

Úsalas en acciones externas como una newsletter o una campaña. Para navegar entre páginas de tu propia tienda, conserva enlaces internos limpios. Si una campaña termina en una página cuyo contenido quieres posicionar, su canonical debe seguir apuntando a la URL principal correspondiente.

Puedes imprimir una URL etiquetada como [código QR](/herramientas/generador-qr/) para identificar el material, siempre comprobando el tamaño y la lectura. [Prepara ahora tu enlace UTM](/herramientas/generador-utm/) con una convención que puedas mantener.
