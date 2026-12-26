import { getCollection } from 'astro:content';
import { productPublic, articlePublic, productPath, articlePath, eligibleForIndex } from './policy';
import { site } from '../../config/site';
export async function catalog() {
  const [allProducts, allArticles, categories, allTools, authors] = await Promise.all([getCollection('products'), getCollection('blog'), getCollection('categories'), getCollection('tools'), getCollection('authors')]);
  const products = allProducts.filter(e => productPublic(e.data));
  const articles = allArticles.filter(e => articlePublic(e.data)).sort((a, b) => b.data.publishedAt!.getTime() - a.data.publishedAt!.getTime());
  const tools = allTools.filter(e => e.data.status === 'published');
  const productCategories = categories.filter(c => c.data.kind === 'product' && products.some(p => p.data.category === c.data.slug || p.data.subcategory === c.data.slug));
  const blogCategories = categories.filter(c => c.data.kind === 'blog' && articles.some(a => a.data.category === c.data.slug));
  return { products, articles, tools, authors, productCategories, blogCategories, reviewProducts: site.preview ? allProducts.filter(p => p.data.status !== 'archived') : products, reviewArticles: site.preview ? allArticles.filter(a => a.data.editorialStatus !== 'archived') : articles };
}
export async function publicEntries() {
  const c = await catalog();
  return [
    { path: '/', title: 'Mavetio Store', description: site.seo.description, type: 'Página' },
    ...(c.products.length ? [{ path: '/productos/', title: 'Productos digitales', description: 'Catálogo de software y recursos digitales de Mavetio.', type: 'Catálogo' }] : []),
    ...(c.articles.length ? [{ path: '/blog/', title: 'Blog de Mavetio', description: 'Guías prácticas para trabajar mejor con herramientas digitales.', type: 'Blog' }] : []),
    ...c.products.filter(p => eligibleForIndex(productPublic(p.data), p.data.noindex)).map(p => ({ path: productPath(p.data), title: p.data.shortName || p.data.name, description: p.data.shortDescription, type: 'Producto', updatedAt: p.data.updatedAt })),
    ...c.articles.filter(a => eligibleForIndex(articlePublic(a.data), a.data.noindex)).map(a => ({ path: articlePath(a.data), title: a.data.title, description: a.data.description, type: 'Artículo', updatedAt: a.data.updatedAt || a.data.publishedAt })),
    ...c.tools.filter(t => !t.data.noindex).map(t => ({ path: `/herramientas/${t.data.slug}/`, title: t.data.title, description: t.data.description, type: 'Herramienta' })),
    ...c.productCategories.filter(c => !c.data.noindex).map(c => ({ path: `/categorias/${c.data.slug}/`, title: c.data.title, description: c.data.description, type: 'Categoría' })),
    ...c.blogCategories.filter(c => !c.data.noindex).map(c => ({ path: `/blog/categoria/${c.data.slug}/`, title: c.data.title, description: c.data.description, type: 'Categoría editorial' })),
    ...(c.productCategories.length ? [{ path: '/categorias/', title: 'Categorías', description: 'Encuentra productos por área de trabajo.', type: 'Página' }] : []),
    ...[
      ['herramientas', 'Herramientas gratuitas', 'Utilidades web sin registro para resolver tareas concretas.'],
      ['recursos-gratuitos', 'Recursos gratuitos', 'Herramientas y una plantilla descargable para organizar el trabajo.'],
      ['soporte', 'Soporte de Mavetio', 'Ayuda sobre productos, instalación y compras digitales.'],
      ['contacto', 'Contacto', 'Contacta con Mavetio para consultas de productos y soporte.'],
      ['sobre-nosotros', 'Sobre Mavetio', 'Herramientas digitales y recursos para simplificar el trabajo.'],
    ].map(([slug, title, description]) => ({ path: `/${slug}/`, title: title!, description: description!, type: 'Página' })),
  ];
}
