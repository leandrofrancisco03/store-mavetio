import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { productSchema, articleSchema, categorySchema, authorSchema, toolSchema } from './lib/content/schemas';
export const collections = {
  products: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/products' }), schema: productSchema }),
  blog: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }), schema: articleSchema }),
  categories: defineCollection({ loader: glob({ pattern: '**/*.json', base: './src/content/categories' }), schema: categorySchema }),
  authors: defineCollection({ loader: glob({ pattern: '**/*.json', base: './src/content/authors' }), schema: authorSchema }),
  tools: defineCollection({ loader: glob({ pattern: '**/*.json', base: './src/content/tools' }), schema: toolSchema }),
};
