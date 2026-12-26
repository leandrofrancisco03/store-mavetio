import type { Product, Article } from './schemas';
export const productPublic = (p: Product) => p.approved && p.editionVerified && ['published', 'unavailable'].includes(p.status) && !!p.publishedAt && p.publishedAt <= new Date();
export const articlePublic = (a: Article) => !a.draft && a.reviewed && a.editorialStatus === 'published' && !!a.publishedAt && a.publishedAt <= new Date();
export const productPath = (p: Pick<Product, 'slug'>) => `/productos/${p.slug}/`;
export const articlePath = (a: Pick<Article, 'slug'>) => `/blog/${a.slug}/`;
export const eligibleForIndex = (publicContent: boolean, noindex = false) => publicContent && !noindex;
export const canBuy = (p: Product, enabled: boolean) => enabled && productPublic(p) && p.status === 'published' && p.purchasesEnabled && p.priceVerified && p.checkoutVerified;
