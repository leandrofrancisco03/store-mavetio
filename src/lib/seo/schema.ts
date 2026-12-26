import { site } from '../../config/site';
import type { Product, Article } from '../content/schemas';
import { canBuy, productPath, articlePath } from '../content/policy';
export type JsonLd = { [key: string]: unknown };
export const absolute = (path: string) => new URL(path, site.siteUrl).href;
export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
export const organization: JsonLd = { '@type': 'Organization', '@id': `${site.siteUrl}/#organization`, name: site.name, url: site.corporateUrl, email: site.email };
export const website: JsonLd = { '@type': 'WebSite', '@id': `${site.siteUrl}/#website`, name: 'Mavetio Store', url: `${site.siteUrl}/`, inLanguage: 'es', publisher: { '@id': organization['@id'] } };
export function breadcrumbs(items: { name: string; path: string }[]): JsonLd { return { '@type': 'BreadcrumbList', itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: absolute(item.path) })) }; }
export function productJson(p: Product): JsonLd {
  return { '@type': 'Product', '@id': `${absolute(productPath(p))}#product`, name: p.name, description: p.description, sku: p.id, brand: { '@type': 'Brand', name: p.brand }, url: absolute(productPath(p)), ...(p.cover ? { image: absolute(p.cover.src) } : {}), ...(canBuy(p, site.payment.enabled) ? { offers: { '@type': 'Offer', url: absolute(productPath(p)), price: p.price, priceCurrency: p.currency, availability: 'https://schema.org/InStock', seller: { '@id': organization['@id'] } } } : {}) };
}
export function articleJson(a: Article): JsonLd { return { '@type': 'BlogPosting', '@id': `${absolute(articlePath(a))}#article`, headline: a.title, description: a.description, datePublished: a.publishedAt?.toISOString(), dateModified: (a.updatedAt || a.publishedAt)?.toISOString(), author: { '@id': organization['@id'] }, publisher: { '@id': organization['@id'] }, mainEntityOfPage: absolute(articlePath(a)), inLanguage: 'es', ...(a.cover ? { image: absolute(a.cover.src) } : {}) }; }
export function productMediaJson(p: Product): JsonLd[] {
  const url=absolute(productPath(p));const entities:JsonLd[]=[];
  if(p.category==='software'||p.subcategory==='extensiones-chrome')entities.push({'@type':'SoftwareApplication','@id':`${url}#software`,name:p.name,url,description:p.description,applicationCategory:'BusinessApplication',softwareRequirements:p.requirements.join('; '),...(p.version?{softwareVersion:p.version}:{}),publisher:{'@id':organization['@id']},...(canBuy(p,site.payment.enabled)?{offers:productJson(p).offers}:{})});
  if(p.cover)entities.push({'@type':'ImageObject','@id':`${url}#image`,contentUrl:absolute(p.cover.src),caption:p.cover.alt,width:p.cover.width,height:p.cover.height});
  if(p.video)entities.push({'@type':'VideoObject','@id':`${url}#video`,name:p.video.name,description:p.video.description,thumbnailUrl:p.video.thumbnailUrl,uploadDate:p.video.uploadDate.toISOString(),contentUrl:p.video.url});
  return entities;
}
