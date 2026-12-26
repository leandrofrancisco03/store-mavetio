# Landing sandbox de Gumroad

Archivo: `integrations/gumroad/landings/quick-crm-whatsapp/landing.html`. Es autocontenido, inferior a 500.000 caracteres, sin librerías externas, reseñas ni capturas simuladas. Usa los atributos entregados en la especificación, campo dinámico de precio y botón `data-gumroad-action="buy"`. No se copia a `dist`.

Documentación oficial localizada el 10/12/2026: https://github.com/antiwork/gumroad-cli y su README. La CLI no se instaló ni autenticó; no se envió HTML al sandbox. La compatibilidad de los comandos está documentada, pero falta ejecutar el preview autenticado.

## Instalación en Windows

Descargar el ZIP Windows AMD64 o ARM64 desde Releases del repositorio oficial, contrastar arquitectura y checksums si están disponibles y extraer gumroad.exe en una carpeta elegida. Puede invocarse por ruta absoluta sin modificar PATH. No ejecutar instaladores remotos ni desactivar protecciones para forzar la ejecución.

Ejecutar `gumroad --version`, `gumroad products page --help`, `gumroad auth login` y `gumroad auth status`. La autenticación requiere la cuenta propietaria; no imprimir ni guardar tokens en Git o variables PUBLIC_.

El contrato de páginas está documentado en https://github.com/antiwork/gumroad-cli/blob/main/skills/gumroad/SKILL.md. El preview llama al sanitizador sin publicar; `--dry-run` no sustituye esa validación. El sandbox elimina iframes: usar enlaces para videos externos. Confirmar `eluvfd` con products view antes de operar.

Secuencia documentada; comprobar también la ayuda de la versión instalada:

```powershell
gumroad products view eluvfd
gumroad products page preview eluvfd ./integrations/gumroad/landings/quick-crm-whatsapp/landing.html --json --no-input
```

El preview requiere autenticación y autorización. Revisar `sanitization_report`, `warning`, recursos eliminados, tema y CTA. No asumir funcionamiento porque el HTML local muestra un botón. Verificar la sustitución dinámica de precio y añadir únicamente capturas de la edición real aprobada en hosts admitidos por el sandbox.

Solo después de aprobación explícita de edición, condiciones y publicación:

```powershell
gumroad products page publish eluvfd ./integrations/gumroad/landings/quick-crm-whatsapp/landing.html --json --no-input
gumroad products page url eluvfd --json --jq '.product.landing_url' --no-input
```

Restauración de la página predeterminada, también con autorización y compatibilidad comprobada:

```powershell
gumroad products page clear eluvfd --yes --json --no-input
```

Conservar antes una copia de la landing anterior y de la configuración. La landing externa es secundaria: no modificar el enlace estándar de compra para depender de ella. La tienda canónica conserva su contenido original.
