import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import matter from 'gray-matter';
import { productSchema, articleSchema, categorySchema, authorSchema, toolSchema } from '../src/lib/content/schemas';
const definitions = { products: productSchema, blog: articleSchema, categories: categorySchema, authors: authorSchema, tools: toolSchema };
const records: Record<string, Record<string, unknown>[]> = {};
const failures: string[] = [];
for (const [collection, schema] of Object.entries(definitions)) {
  records[collection] = [];
  const files = await readdir(`src/content/${collection}`);
  const slugs = new Set<string>();
  for (const file of files.filter(f => /\.(mdx?|json)$/.test(f))) {
    const text = await readFile(join('src/content', collection, file), 'utf8');
    const raw = file.endsWith('.json') ? JSON.parse(text) : matter(text).data;
    const result = schema.safeParse(raw);
    if (!result.success) { failures.push(`${collection}/${file}: ${result.error.message}`); continue; }
    const data = result.data as Record<string, unknown>;
    const slug = String(data.slug || file.replace(/\.\w+$/, ''));
    if (slugs.has(slug)) failures.push(`Slug duplicado: ${collection}/${slug}`);
    slugs.add(slug);
    if (file.endsWith('.mdx') && !data.trustedMdx) failures.push(`${file}: MDX requiere trustedMdx: true y autor confiable`);
    if (file.endsWith('.md') && /^\s*(import|export)\s/m.test(matter(text).content)) failures.push(`${file}: código de módulos no permitido en Markdown externo`);
    if (file.endsWith('.md') && /<(script|iframe|object|embed)\b|\son\w+\s*=/i.test(matter(text).content)) failures.push(`${file}: HTML ejecutable no permitido`);
    if (file.endsWith('.md') && matter(text).content.trim().length < 80) failures.push(`${file}: contenido vacío o insuficiente para revisión`);
    records[collection]!.push({ ...data, _id:slug, _file:file });
  }
}
const exists = (collection:string, id:unknown) => records[collection]!.some(r => r._id === id || r.id === id);
for (const [collection, entries] of Object.entries(records)) for (const item of entries) {
  const links: Record<string,string> = collection === 'products' ? { relatedProducts:'products',relatedArticles:'blog',relatedTools:'tools' } : { relatedProductIds:'products',relatedArticleIds:'blog',relatedToolIds:'tools' };
  for (const [field,target] of Object.entries(links)) for (const id of (item[field] as string[] || [])) if (!exists(target,id)) failures.push(`${item._file}: referencia desconocida ${field}=${id}`);
  if (item.category && !exists('categories',item.category)) failures.push(`${item._file}: categoría desconocida`);
  if (item.author && !exists('authors',item.author)) failures.push(`${item._file}: autor desconocido`);
  if (item.subcategory && !exists('categories',item.subcategory)) failures.push(`${item._file}: subcategoría desconocida`);
  for (const image of [item.cover,item.thumbnail,...(item.gallery as unknown[] || [])].filter(Boolean) as {src:string}[]) {
    try { await readFile(join('public',image.src)); } catch { failures.push(`${item._file}: imagen ausente ${image.src}`); }
  }
}
if (failures.length) { console.error(failures.join('\n')); process.exit(1); }
console.log(`Contenido válido: ${Object.entries(records).map(([k,v])=>`${v.length} ${k}`).join(', ')}. Referencias y confianza editorial verificadas.`);
