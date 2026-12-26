import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('BuyButton renderizado cambia dominio, mantiene fallback y valida Offer',async({page,browser,request})=>{
  await page.route('https://gumroad.com/js/gumroad.js',route=>route.abort());
  await page.goto('/productos/qa-checkout-fixture/');
  const buttons=page.locator('[data-checkout-mode]');expect(await buttons.count()).toBeGreaterThan(1);
  const cover=page.locator('img.product-cover');await expect(cover).toHaveAttribute('srcset',/480w/);await expect(cover).toHaveAttribute('src',/\.webp$/);expect(await cover.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
  for(const a of await buttons.all()){await expect(a).toHaveAttribute('href','https://qa-changed.gumroad.com/l/qa-fixture?wanted=true');await expect(a).toHaveAttribute('data-gumroad-single-product','true');}
  const json=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent()||'{}');const product=json['@graph'].find((e:Record<string,unknown>)=>e['@type']==='Product');expect(product.offers.price).toBe(7.5);await expect(page.locator('[data-product-price]')).toHaveAttribute('data-product-price','7.5');
  await page.route('https://qa-changed.gumroad.com/**',r=>r.fulfill({status:200,contentType:'text/html',body:'<h1>Destino de checkout interceptado por la prueba</h1>'}));await buttons.first().click();await expect(page).toHaveURL('https://qa-changed.gumroad.com/l/qa-fixture?wanted=true');
  const context=await browser.newContext({javaScriptEnabled:false});const plain=await context.newPage();await plain.route('https://qa-changed.gumroad.com/**',r=>r.fulfill({status:200,contentType:'text/html',body:'<h1>Fallback sin JavaScript</h1>'}));await plain.goto('http://127.0.0.1:4321/productos/qa-checkout-fixture/');await plain.locator('[data-checkout-mode]').first().click();await expect(plain).toHaveURL(/qa-changed.gumroad.com/);await context.close();
  expect((await request.get('/productos/quick-crm-whatsapp/')).status()).toBe(200);
});
test('Markdown publica tabla, TOC, CTA internos y excepción segura',async({page})=>{
  await page.route('https://gumroad.com/js/gumroad.js',r=>r.abort());await page.goto('/blog/qa-article-fixture/');
  await expect(page.locator('#article-body table')).toHaveCount(1);await expect(page.locator('#article-body img')).toHaveAttribute('width','960');
  const toc=page.getByRole('navigation',{name:'Índice del artículo'}).getByRole('link',{name:'Tabla de comparación'});const href=await toc.getAttribute('href');await expect(page.locator(href!)).toHaveCount(1);
  await expect(page.locator('[data-article-cta="qa-checkout-fixture"]')).toHaveAttribute('href','/productos/qa-checkout-fixture/');await expect(page.locator('[data-product-id="qa-override-fixture"]')).toHaveAttribute('href','https://example.com/checkout?tier=Pro&wanted=true');
  await expect(page.locator('meta[name="google-site-verification"]')).toHaveAttribute('content','qa-token-only');
  const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();expect(results.violations).toEqual([]);
});
test('consentimiento bloquea GA hasta aceptar y sanea URL y eventos',async({page})=>{
  let requests=0;await page.route('https://www.googletagmanager.com/**',r=>{requests++;return r.fulfill({status:200,contentType:'text/javascript',body:'/* proveedor interceptado, no se envían datos */'});});
  await page.goto('/herramientas/generador-enlaces-whatsapp/?email=private@example.com');expect(requests).toBe(0);await page.getByRole('button',{name:'Rechazar',exact:true}).click();await page.reload();expect(requests).toBe(0);await expect(page.locator('#consent-panel')).toBeHidden();
  await page.getByRole('button',{name:'Preferencias de analítica'}).click();await page.getByRole('button',{name:'Aceptar',exact:true}).click();await expect.poll(()=>requests).toBe(1);
  await page.getByLabel('Número con código de país').fill('+51 999 111 222');await page.getByLabel('Mensaje inicial').fill('Texto privado');await page.getByRole('button',{name:'Generar enlace'}).click();const events=await page.evaluate(()=>JSON.stringify(window.dataLayer));expect(events).toContain('tool_used');expect(events).not.toContain('private@example.com');expect(events).not.toContain('999111222');expect(events).not.toContain('Texto privado');expect(events).not.toContain('purchase');
});
test('MDX confiable renderiza un componente editorial',async({page})=>{
  await page.route('https://gumroad.com/js/gumroad.js',r=>r.abort());await page.goto('/blog/qa-mdx-fixture/');await expect(page.getByText('Aviso MDX verificado',{exact:true})).toBeVisible();await expect(page.locator('meta[name=robots]')).toHaveAttribute('content',/noindex/);
});
