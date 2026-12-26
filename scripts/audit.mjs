import { readdir, readFile, access } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { load } from 'cheerio';
import { loadEnv } from 'vite';
import { resolveConfig } from '../src/config/resolve.ts';
import matter from 'gray-matter';
import { productPublic, articlePublic } from '../src/lib/content/policy.ts';
const config=resolveConfig({...loadEnv('production',process.cwd(),''),...process.env});
const failures=[];const titles=new Map();const descriptions=new Map();const pages=new Map();const incoming=new Set(['/']);
async function walk(dir){const list=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())list.push(...await walk(p));else list.push(p);}return list;}
const htmlFiles=(await walk('dist')).filter(p=>p.endsWith('.html')&&!p.endsWith('404.html'));
for(const file of htmlFiles){const path='/'+relative('dist',file).replaceAll('\\','/').replace(/index\.html$/,'');const $=load(await readFile(file,'utf8'));const canonical=$('link[rel=canonical]').attr('href');const indexable=!($('meta[name=robots]').attr('content')||'').includes('noindex');pages.set(path,{file,$,indexable});
  const fail=m=>failures.push(`${path}: ${m}`);
  if($('h1').length!==1)fail('debe tener exactamente un H1');
  if(!$('html').attr('lang')?.startsWith('es'))fail('idioma ausente');
  if(!canonical || !canonical.startsWith(config.siteUrl+'/') || canonical.includes('?') || canonical.includes('#'))fail('canonical no válido');
  if(canonical!==new URL(path,config.siteUrl).href)fail('canonical no autorreferente; revisar excepción explícita');
  if(!$('meta[name=robots]').length)fail('robots meta ausente');
  for(const [value,map,label] of [[$('title').text(),titles,'title'],[$('meta[name=description]').attr('content'),descriptions,'description']]){if(!value)fail(`${label} vacío`);else if(map.has(value))fail(`${label} duplicado con ${map.get(value)}`);else map.set(value,path);}
  if(indexable && $('#contenido').text().replace(/\s+/g,' ').trim().length<180)fail('contenido indexable insuficiente');
  $('script[type="application/ld+json"]').each((_,script)=>{try{const json=JSON.parse($(script).html());for(const entity of json['@graph']||[json]){if(entity['@type']==='Product'&&entity.offers){const visible=$('[data-product-price]').first().attr('data-product-price');if(Number(visible)!==Number(entity.offers.price))fail('precio visible y Offer no coinciden');if(!$('[data-checkout-mode]').length)fail('Offer sin compra habilitada');}if(entity.aggregateRating||entity.review)fail('reseñas no autorizadas');}}catch{fail('JSON-LD inválido');}});
  $('img').each((_,img)=>{for(const a of ['alt','width','height'])if($(img).attr(a)===undefined)fail(`imagen sin ${a}`);});
  for(const el of $('a[href],img[src],script[src],link[rel=stylesheet]').toArray()){const href=$(el).attr('href')||$(el).attr('src');if(!href||/^(mailto:|tel:|data:)/.test(href))continue;let u;try{u=new URL(href,new URL(path,config.siteUrl));}catch{fail(`URL inválida ${href}`);continue;}if(/connectologyia\.gumroad\.com/i.test(u.host))fail('dominio anterior activo');if(u.origin!==config.siteUrl)continue;const target=decodeURIComponent(u.pathname);if(el.tagName==='a')incoming.add(target);if(target===path&&u.hash){try{if(!$("[id]").toArray().some(e=>$(e).attr('id')===decodeURIComponent(u.hash.slice(1))))fail(`ancla inexistente ${href}`);}catch{fail('ancla inválida');}}
    const local=join('dist',target.endsWith('/')?`${target}index.html`:target);try{await access(local);}catch{fail(`enlace o recurso interno roto ${href}`);}
  }
  if($('[data-checkout-mode=overlay]').toArray().some(el=>$(el).attr('data-gumroad-single-product')!=='true'))fail('Overlay sin single-product');
  if($('[data-checkout-mode]').toArray().some(el=>new URL($(el).attr('href')).searchParams.get('wanted')!=='true'))fail('checkout sin fallback directo');
}
const sitemap=load(await readFile('dist/sitemap.xml','utf8'),{xmlMode:true});const urls=sitemap('loc').map((_,el)=>sitemap(el).text()).get();
for(const url of urls){if(!url.startsWith(config.siteUrl+'/')||/pages\.dev|localhost/.test(url))failures.push(`sitemap: origen incorrecto ${url}`);const p=pages.get(new URL(url).pathname);if(!p||!p.indexable)failures.push(`sitemap: URL ausente o noindex ${url}`);}
for(const [path,page]of pages){if(page.indexable&&!urls.includes(new URL(path,config.siteUrl).href))failures.push(`${path}: falta en sitemap`);if(page.indexable&&!incoming.has(path))failures.push(`${path}: página huérfana`);}
const search=JSON.parse(await readFile('dist/search-index.json','utf8'));for(const entry of search){if(!pages.has(entry.path))failures.push(`búsqueda: URL inexistente ${entry.path}`);if(config.indexable&&!pages.get(entry.path)?.indexable)failures.push(`búsqueda: incluye noindex ${entry.path}`);}
if(!config.preview){for(const [folder,prefix,predicate] of [['products','productos',productPublic],['blog','blog',articlePublic]]){for(const file of await readdir(`src/content/${folder}`)){if(!/\.mdx?$/.test(file))continue;const data=matter(await readFile(`src/content/${folder}/${file}`,'utf8')).data;if(data.publishedAt)data.publishedAt=new Date(data.publishedAt);const path=`/${prefix}/${data.slug}/`;if(!predicate(data)&&(pages.has(path)||search.some(e=>e.path===path)||urls.includes(new URL(path,config.siteUrl).href)))failures.push(`borrador exportado a producción: ${path}`);}}}
if(new Set(urls).size!==urls.length)failures.push('sitemap duplicado');
const robots=await readFile('dist/robots.txt','utf8');if(!robots.includes(`${config.siteUrl}/sitemap.xml`))failures.push('robots sin sitemap correcto');
if(failures.length){console.error(failures.join('\n'));process.exit(1);}console.log(`Auditoría aprobada: ${pages.size} páginas HTML, ${urls.length} URLs en sitemap, ${search.length} entradas de búsqueda. Metadatos, H1, canonicals, JSON-LD, imágenes, precios y enlaces comprobados.`);
