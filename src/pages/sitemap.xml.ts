import { publicEntries } from '../lib/content/catalog';
import { site } from '../config/site';
const xml = (s: string) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
export async function GET() { const entries = site.indexable ? await publicEntries() : []; return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.map(e=>`<url><loc>${xml(new URL(e.path,site.siteUrl).href)}</loc>${'updatedAt' in e && e.updatedAt ? `<lastmod>${e.updatedAt.toISOString()}</lastmod>`:''}</url>`).join('')}</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}}); }
