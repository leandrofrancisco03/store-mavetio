import { readdir, readFile, writeFile, copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { load } from 'cheerio';
import { loadEnv } from 'vite';
import { resolveConfig } from '../src/config/resolve.ts';
import { optimizeImages } from './optimize-images.mjs';
const config=resolveConfig({...loadEnv('production',process.cwd(),''),...process.env});
async function files(dir){const result=[];for(const entry of await readdir(dir,{withFileTypes:true})){const p=join(dir,entry.name);if(entry.isDirectory())result.push(...await files(p));else result.push(p);}return result;}
const hashes = new Set();
console.log(`Imágenes responsive optimizadas: ${await optimizeImages((await files('dist')).filter(f=>f.endsWith('.html')))}`);
for(const file of (await files('dist')).filter(f=>f.endsWith('.html'))){const $=load(await readFile(file,'utf8'));$('script:not([src])').each((_,s)=>{if($(s).attr('type')==='application/ld+json')return;hashes.add(`'sha256-${createHash('sha256').update($(s).html()||'').digest('base64')}'`);});}
const csp=["default-src 'self'",`script-src 'self' ${[...hashes].join(' ')} https://gumroad.com https://www.googletagmanager.com https://static.cloudflareinsights.com`,"style-src 'self' 'unsafe-inline' https://gumroad.com", "img-src 'self' data: https://*.gumroad.com https://www.google-analytics.com https://www.googletagmanager.com", "font-src 'self'", "connect-src 'self' https://*.gumroad.com https://gumroad.com https://*.google-analytics.com https://www.googletagmanager.com https://cloudflareinsights.com", "frame-src https://gumroad.com https://*.gumroad.com", "frame-ancestors 'none'", "base-uri 'self'", "form-action 'self' https://gumroad.com https://*.gumroad.com", "object-src 'none'", "upgrade-insecure-requests"].join('; ');
await writeFile('dist/_headers',`/*\n  Content-Security-Policy: ${csp}\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()\n${!config.indexable?'  X-Robots-Tag: noindex, follow\n':''}\n/_astro/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/search-index.json\n  X-Robots-Tag: noindex\n`);
await mkdir('dist/404',{recursive:true});
await copyFile('dist/404.html','dist/404/index.html');
console.log(`Headers de Cloudflare generados con ${hashes.size} hashes CSP; indexación ${config.indexable?'habilitada':'deshabilitada'}.`);
