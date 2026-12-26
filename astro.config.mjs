import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';
import remarkGfm from 'remark-gfm';
import rehypeSanitize from 'rehype-sanitize';
import rehypeRaw from 'rehype-raw';
import { unified } from '@astrojs/markdown-remark';
import { resolveConfig } from './src/config/resolve.ts';
import { guardMdx } from './scripts/guard-mdx.mjs';

const config = resolveConfig({ ...loadEnv(process.env.NODE_ENV || 'production', process.cwd(), ''), ...process.env });
guardMdx();
export default defineConfig({
  site: config.siteUrl, output: 'static', trailingSlash: 'always',
  // MDX es código de autores confiables; el guard se ejecuta antes de compilar.
  integrations: [mdx({ extendMarkdownConfig: false, processor: unified({ remarkPlugins: [remarkGfm] }) })],
  markdown: { processor: unified({ remarkPlugins: [remarkGfm], rehypePlugins: [rehypeRaw, rehypeSanitize], shikiConfig: { theme: 'github-dark' } }) },
  vite: { plugins: [tailwindcss()], define: { __SITE_CONFIG__: JSON.stringify(config) } },
});
