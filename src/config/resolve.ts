export type Environment = Record<string, string | boolean | undefined>;
export function resolveConfig(env: Environment = {}) {
  const value = (key: string, fallback = '') => String(env[key] ?? fallback).trim();
  const origin = (key: string, fallback: string) => {
    const url = new URL(value(key, fallback));
    if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw new Error(`${key}: se requiere un origen HTTPS sin ruta ni credenciales`);
    return url.origin;
  };
  const id = (key: string, pattern: RegExp) => {
    const result = value(key);
    if (result && !pattern.test(result)) throw new Error(`${key}: identificador inválido`);
    return result;
  };
  const bool = (key: string) => { const v = value(key, key === 'PUBLIC_PURCHASES_ENABLED' ? 'true' : 'false'); if (!['true', 'false'].includes(v)) throw new Error(`${key}: usar true o false`); return v === 'true'; };
  const mode = value('PUBLIC_CHECKOUT_MODE', 'direct');
  if (!['direct', 'overlay'].includes(mode)) throw new Error('PUBLIC_CHECKOUT_MODE inválido');
  const preview = bool('CONTENT_PREVIEW');
  if (preview && (env.CF_PAGES || env.CI)) throw new Error('CONTENT_PREVIEW solo se admite en revisión local');
  return {
    name: 'Mavetio', tagline: 'Menos tareas. Más posibilidades.',
    siteUrl: origin('PUBLIC_SITE_URL', 'https://store.mavetio.com'),
    corporateUrl: 'https://mavetio.com', socialUrl: 'https://social.mavetio.com', socialVerified: true,
    email: id('PUBLIC_CONTACT_EMAIL', /^[^\s@]+@[^\s@]+\.[^\s@]+$/) || 'info@mavetio.com',
    locale: 'es-PE', language: 'es', currency: 'USD',
    indexable: bool('PUBLIC_INDEXABLE') && !preview && (!env.CF_PAGES_BRANCH || env.CF_PAGES_BRANCH === 'main'),
    preview,
    payment: { provider: 'gumroad' as const, baseUrl: origin('PUBLIC_GUMROAD_BASE_URL', 'https://mavetio.gumroad.com'), enabled: !preview && bool('PUBLIC_PURCHASES_ENABLED'), mode: mode as 'direct' | 'overlay' },
    analytics: {
      ga: id('PUBLIC_GA_MEASUREMENT_ID', /^G-[A-Z0-9]+$/),
      gtm: id('PUBLIC_GTM_ID', /^GTM-[A-Z0-9]+$/),
      cloudflare: id('PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN', /^[a-f0-9-]{32,36}$/i),
    },
    verification: { google: id('PUBLIC_GOOGLE_SITE_VERIFICATION', /^[\w-]+$/), bing: id('PUBLIC_BING_SITE_VERIFICATION', /^[\w-]+$/) },
    seo: { description: 'Herramientas digitales para trabajar con claridad. Explora utilidades gratuitas, recursos prácticos y software de Mavetio.', image: '/images/og-mavetio.png', locale: 'es_PE' },
  };
}
export type SiteConfig = ReturnType<typeof resolveConfig>;
