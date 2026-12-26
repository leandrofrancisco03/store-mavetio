import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('home, navegación, tema persistente y ancho de 320 px',async({page,isMobile})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/');await expect(page.getByRole('heading',{level:1})).toContainText('Menos tareas');
  await page.getByRole('button',{name:/Activar tema/}).click();const theme=await page.locator('html').getAttribute('data-theme');await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme',theme!);
  if(isMobile){await page.getByText('Menú',{exact:true}).click();await page.getByRole('navigation',{name:'Navegación móvil'}).getByRole('link',{name:'Herramientas gratis'}).click();}else{await page.getByRole('navigation',{name:'Navegación principal'}).getByRole('link',{name:'Herramientas gratis'}).click();}
  await expect(page).toHaveURL(/herramientas/);await page.setViewportSize({width:320,height:780});await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(errors).toEqual([]);
});
test('WhatsApp valida y genera sin transmitir entradas',async({page})=>{
  const external:string[]=[];page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4397'))external.push(r.url());});
  await page.goto('/herramientas/generador-enlaces-whatsapp/');await page.getByLabel('Número con código de país').fill('123');await page.getByRole('button',{name:'Generar enlace'}).click();await expect(page.getByRole('alert')).toContainText('7 y 15');
  await page.getByLabel('Número con código de país').fill('+51 999 111 222');await page.getByLabel('Mensaje inicial').fill('Hola & gracias');await page.getByRole('button',{name:'Generar enlace'}).click();await expect(page.getByLabel('Enlace generado')).toHaveValue('https://wa.me/51999111222?text=Hola+%26+gracias');expect(external).toEqual([]);
});
test('UTM conserva parámetros y contador SEO responde en tiempo real',async({page})=>{
  await page.goto('/herramientas/generador-utm/');await page.getByLabel('URL de destino').fill('https://example.com/?ref=web#demo');await page.getByLabel('Fuente *').fill('newsletter');await page.getByLabel('Medio *').fill('email');await page.getByLabel('Campaña *').fill('diciembre');await page.getByRole('button',{name:'Crear URL con UTM'}).click();await expect(page.getByLabel('Enlace generado')).toHaveValue(/ref=web&utm_source=newsletter&utm_medium=email&utm_campaign=diciembre#demo/);
  await page.goto('/herramientas/contador-caracteres-seo/');await page.getByLabel('Título de la página').fill('Hola 😊');await expect(page.locator('#title-count')).toHaveText('6');await page.getByLabel('Metadescripción').fill('Un texto útil.');await expect(page.locator('#word-count')).toHaveText('5');
});
test('búsqueda incluye Quick CRM y excluye borradores y ofrece estados accesibles',async({page,request})=>{
  const index=await (await request.get('/search-index.json')).text();expect(index).toContain('quick-crm-whatsapp');expect(index).not.toContain('organizar-clientes-whatsapp');
  await page.goto('/buscar/');await page.getByLabel('¿Qué quieres encontrar?').fill('UTM');await page.getByRole('button',{name:'Buscar',exact:true}).click();await expect(page.locator('#search-results')).toContainText('Generador de parámetros UTM');await page.getByLabel('¿Qué quieres encontrar?').fill('<script>zzz</script>');await page.getByRole('button',{name:'Buscar',exact:true}).click();await expect(page.locator('#search-status')).toContainText('No encontramos resultados');
});
test('producción enlaza Quick CRM y 404 responde correctamente',async({page,request})=>{
  const response=await request.get('/productos/quick-crm-whatsapp/');expect(response.status()).toBe(200);await page.goto('/productos/quick-crm-whatsapp/');await expect(page.locator('[data-checkout-mode]').first()).toHaveAttribute('href','https://mavetio.gumroad.com/l/quick-crm-whatsapp?wanted=true');const missing=await page.goto('/ruta-inexistente/');expect(missing?.status()).toBe(404);await expect(page.getByRole('heading',{level:1})).toContainText('Este camino');
});
test('navegación y contenido esencial funcionan sin JavaScript',async({browser})=>{
  const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();await page.goto('http://127.0.0.1:4397/');await page.getByRole('link',{name:'Explorar herramientas gratis',exact:true}).click();await expect(page.getByRole('heading',{level:1})).toContainText('Pequeñas herramientas');await context.close();
});
test('accesibilidad automática de páginas representativas en claro y oscuro',async({page})=>{
  for(const path of ['/','/herramientas/generador-enlaces-whatsapp/','/herramientas/contador-caracteres-seo/','/herramientas/generador-utm/','/buscar/','/soporte/']){await page.goto(path);for(const theme of ['light','dark']){await page.evaluate(t=>{document.documentElement.dataset.theme=t;},theme);const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();expect(result.violations,`${path} ${theme}: ${JSON.stringify(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})))}`).toEqual([]);}}
});
