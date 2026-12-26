import { test,expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('JSON y slugs procesan localmente, invalidan resultados y descargan',async({page})=>{
 const external:string[]=[];page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4397'))external.push(r.url());});
 await page.goto('/herramientas/formateador-json/');await page.getByLabel('JSON que quieres validar').fill('{bad}');await page.getByRole('button',{name:'Validar y formatear'}).click();await expect(page.getByRole('alert')).toContainText('JSON inválido');
 await page.getByLabel('JSON que quieres validar').fill('{"ok":true}');await page.getByRole('button',{name:'Validar y formatear'}).click();await expect(page.getByLabel('Resultado',{exact:true})).toHaveValue('{\n  "ok": true\n}');
 const file=page.waitForEvent('download');await page.getByRole('button',{name:'Descargar JSON'}).click();expect((await file).suggestedFilename()).toBe('documento.json');
 await page.getByLabel('JSON que quieres validar').fill('{');await expect(page.getByRole('button',{name:'Descargar JSON'})).toBeDisabled();
 await page.goto('/herramientas/generador-slugs/');await page.getByLabel('Texto para convertir en slug').fill('¡Cómo organizar clientes!');await page.getByRole('button',{name:'Generar slug'}).click();await expect(page.getByLabel('Resultado',{exact:true})).toHaveValue('como-organizar-clientes');expect(external).toEqual([]);
});
test('QR genera PNG sin red externa y las nuevas herramientas son accesibles',async({page})=>{
 const external:string[]=[];page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4397'))external.push(r.url());});
 await page.goto('/herramientas/generador-qr/');await page.getByLabel('Texto o URL para el QR').fill('https://store.mavetio.com/');await page.getByRole('button',{name:'Generar QR'}).click();await expect(page.locator('#qr-canvas')).toBeVisible();
 expect(await page.locator('#qr-canvas').evaluate((e:HTMLCanvasElement)=>e.toDataURL().startsWith('data:image/png;base64,'))).toBe(true);
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'Descargar PNG'}).click();expect((await download).suggestedFilename()).toBe('codigo-qr.png');expect(external).toEqual([]);
 for(const slug of ['generador-qr','generador-slugs','formateador-json']){await page.goto(`/herramientas/${slug}/`);for(const theme of ['light','dark']){await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations).toEqual([]);}}
});
