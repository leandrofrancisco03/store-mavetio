import { writeFile, unlink, access, mkdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
const npmCli=process.env.npm_execpath;
if(!npmCli)throw new Error('Ejecutar con npm run test:integration');
const files=['src/content/products/qa-checkout-fixture.md','src/content/products/qa-override-fixture.md','src/content/blog/qa-article-fixture.md','src/content/blog/qa-mdx-fixture.mdx'];
for(const f of files){try{await access(f);throw new Error(`No sobrescribir archivo existente: ${f}`);}catch(e){if(e.code!=='ENOENT')throw e;}}
const env={...process.env,CONTENT_PREVIEW:'false',PUBLIC_INDEXABLE:'true',PUBLIC_PURCHASES_ENABLED:'true',PUBLIC_CHECKOUT_MODE:'overlay',PUBLIC_GUMROAD_BASE_URL:'https://qa-changed.gumroad.com',PUBLIC_GA_MEASUREMENT_ID:'G-TESTONLY',PUBLIC_GTM_ID:'',PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN:'',PUBLIC_GOOGLE_SITE_VERIFICATION:'qa-token-only'};
const run=(args,customEnv=env)=>{const r=spawnSync(process.execPath,[npmCli,...args],{stdio:'inherit',env:customEnv});if(r.status!==0)throw new Error(`Falló npm ${args.join(' ')}`);};
const product={id:'qa-checkout-fixture',slug:'qa-checkout-fixture',name:'Fixture técnico de checkout',shortDescription:'Contenido sintético exclusivo para validar los botones de compra.',description:'Fixture técnico no comercial, no indexable y eliminado al terminar las pruebas.',category:'software',subcategory:'extensiones-chrome',cover:{src:'/images/og-mavetio.png',alt:'Gráfico editorial de prueba',width:1200,height:630},price:7.5,currency:'USD',paymentSlug:'qa-fixture',license:'Fixture de pruebas',installationType:'No es un producto real',status:'published',approved:true,editionVerified:true,priceVerified:true,checkoutVerified:true,purchasesEnabled:true,publishedAt:'2026-01-01',noindex:true,features:['Función ficticia solo para pruebas'],benefits:['Beneficio ficticio para validación'],relatedArticles:['qa-article-fixture']};
const article={title:'Artículo técnico de validación de Markdown',slug:'qa-article-fixture',description:'Contenido sintético exclusivo para comprobar Markdown, tablas y CTA internos sin publicarlo.',excerpt:'Este artículo solo existe durante la prueba automatizada y se elimina al terminar.',author:'mavetio',category:'crm-clientes',draft:false,editorialStatus:'published',reviewed:true,publishedAt:'2026-01-01',noindex:true,relatedProductIds:['qa-checkout-fixture','qa-override-fixture'],sources:[]};
const md=(data,body)=>`---\n${JSON.stringify(data,null,2)}\n---\n${body}\n`;
let failed=false;
await unlink('artifacts/integration-result.json').catch(()=>{});
try{
  await writeFile(files[0],md(product,'## Características verificadas por la prueba\n\nContenido sintético para probar una ficha comercial y el precio de su oferta. No representa un producto disponible.'));
  await writeFile(files[1],md({...product,id:'qa-override-fixture',slug:'qa-override-fixture',name:'Fixture con URL alternativa',shortDescription:'Contenido sintético para validar excepciones de checkout sin datos sensibles.',paymentSlug:'qa-alternative',checkoutUrlOverride:'https://example.com/checkout?tier=Pro&email=remove@example.com'},'## Excepción de pago para la prueba\n\nContenido sintético para comprobar una URL alternativa segura y la eliminación de parámetros sensibles.'));
  await writeFile(files[2],md(article,'## Tabla de comparación\n\n| Criterio | Valor |\n| --- | --- |\n| Prueba | Correcta |\n\n## Siguiente paso\n\nEl CTA se inserta desde el catálogo mediante IDs internos, sin enlaces Gumroad pegados en el Markdown.\n\n<img src="/images/flujo-seguimiento.svg" alt="Diagrama de prueba" width="960" height="320">'));
  await writeFile(files[3],md({...article,title:'Guía MDX técnica de prueba confiable',slug:'qa-mdx-fixture',description:'Contenido MDX confiable para verificar la importación de un componente editorial en una prueba local.',trustedMdx:true},'import Callout from "../../components/blog/Callout.astro";\n\n## Componente editorial confiable\n\n<Callout title="Aviso MDX verificado">Este componente solo se compila con revisión explícita de confianza.</Callout>\n\nEl contenido de esta página es exclusivamente un fixture técnico temporal, sin disponibilidad pública.'));
  run(['run','build']);run(['run','seo:check']);run(['exec','--','playwright','test','--config=playwright.integration.config.ts']);
  await mkdir('artifacts',{recursive:true});await writeFile('artifacts/integration-result.json',JSON.stringify({passed:true,fixturesRemovedOnExit:true},null,2));
}catch(e){console.error(e);failed=true;}finally{
  for(const f of files)await unlink(f).catch(()=>{});
  // Restaurar una salida sin fixtures, incluso si falla la prueba.
  try{run(['run','build'],{...process.env,CONTENT_PREVIEW:'false'});}catch(e){console.error(e);failed=true;}
}
if(failed)process.exit(1);
