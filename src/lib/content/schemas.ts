import { z } from 'zod';
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const strings = z.array(z.string().min(1)).default([]);
const ids = z.array(slug).default([]);
const date = z.coerce.date();
const image = z.object({ src: z.string().regex(/^\/images\//), alt: z.string().min(1), width: z.number().int().positive(), height: z.number().int().positive() });
const faq = z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).default([]);
const seo = { seoTitle: z.string().optional(), seoDescription: z.string().optional(), primaryKeyword: z.string().optional(), secondaryKeywords: strings, searchIntent: z.enum(['informativa', 'comercial', 'transaccional', 'comparativa', 'navegacion']).default('informativa'), canonical: z.url().optional(), ogImage: z.string().optional(), noindex: z.boolean().default(false) };
export const productSchema = z.object({
  id: slug, slug, name: z.string().min(1), shortName: z.string().optional(), brand: z.string().default('Mavetio'), originalBrand: z.string().optional(),
  shortDescription: z.string().min(20), description: z.string().min(30), category: slug, subcategory: slug.optional(), tags: strings, targetAudience: strings,
  price: z.number().nonnegative(), currency: z.literal('USD').default('USD'), originalPrice: z.number().positive().optional(), pricingType: z.enum(['one-time', 'free', 'subscription']).default('one-time'),
  paymentProvider: z.literal('gumroad').default('gumroad'), paymentSlug: slug, checkoutUrlOverride: z.url().optional(), gumroadProductId: z.string().optional(),
  cover: image.optional(), thumbnail: image.optional(), gallery: z.array(image).default([]), video: z.object({ url: z.url(), name: z.string(), description: z.string(), thumbnailUrl: z.url(), uploadDate: date }).optional(),
  features: strings, benefits: strings, useCases: strings, requirements: strings, compatibility: strings, limitations: strings,
  license: z.string(), version: z.string().optional(), includedFiles: strings, installationType: z.string(), changelog: z.array(z.object({ version: z.string(), date, changes: strings })).default([]),
  faq, supportEmail: z.email().optional(), relatedProducts: ids, relatedArticles: ids, relatedTools: ids,
  featured: z.boolean().default(false), status: z.enum(['draft', 'published', 'coming-soon', 'unavailable', 'archived']).default('draft'),
  approved: z.boolean().default(false), priceVerified: z.boolean().default(false), checkoutVerified: z.boolean().default(false), editionVerified: z.boolean().default(false), purchasesEnabled: z.boolean().default(false),
  publishedAt: date.optional(), updatedAt: date.optional(), ...seo,
}).strict().superRefine((p, ctx) => {
  if (p.pricingType === 'free' && p.price !== 0) ctx.addIssue({ code: 'custom', message: 'Un producto gratuito debe tener precio cero' });
  if (p.originalPrice !== undefined && p.originalPrice <= p.price) ctx.addIssue({ code: 'custom', message: 'El precio anterior debe superar el actual y tener evidencia' });
  if (['published', 'unavailable'].includes(p.status) && (!p.approved || !p.editionVerified || !p.publishedAt)) ctx.addIssue({ code: 'custom', message: 'Una ficha pública requiere aprobación, edición verificada y fecha' });
  if (p.updatedAt && p.publishedAt && p.updatedAt < p.publishedAt) ctx.addIssue({ code: 'custom', message: 'updatedAt no puede preceder a publishedAt' });
});
export const articleSchema = z.object({
  title: z.string().min(10), slug, description: z.string().min(30), excerpt: z.string().min(20), author: slug.default('mavetio'), category: slug,
  tags: strings, contentType: z.enum(['guia', 'tutorial', 'comparativa', 'recurso', 'glosario', 'solucion']).default('guia'),
  publishedAt: date.optional(), updatedAt: date.optional(), cover: image.optional(), featured: z.boolean().default(false), draft: z.boolean().default(true),
  editorialStatus: z.enum(['draft', 'pending-review', 'approved', 'published', 'archived']).default('draft'), reviewed: z.boolean().default(false), trustedMdx: z.boolean().default(false),
  relatedProductIds: ids, relatedArticleIds: ids, relatedToolIds: ids,
  sources: z.array(z.object({ title: z.string(), url: z.url(), accessedAt: date, publishedAt: date.optional(), note: z.string().optional() })).default([]), faq, ...seo,
}).strict().superRefine((a, ctx) => { if (!a.draft && a.editorialStatus === 'published' && (!a.reviewed || !a.publishedAt)) ctx.addIssue({ code: 'custom', message: 'Publicación editorial requiere revisión y fecha' }); });
export const categorySchema = z.object({ slug, title: z.string(), description: z.string().min(20), kind: z.enum(['product', 'blog']), ...seo }).strict();
export const authorSchema = z.object({ name: z.string(), description: z.string(), url: z.url() }).strict();
export const toolSchema = z.object({ slug, title: z.string(), description: z.string().min(30), icon: z.enum(['message', 'type', 'link']), status: z.enum(['published', 'draft']).default('draft'), instructions: strings, examples: strings, useCases: strings, faq, relatedProductIds: ids, relatedArticleIds: ids, ...seo }).strict();
export type Product = z.infer<typeof productSchema>;
export type Article = z.infer<typeof articleSchema>;
