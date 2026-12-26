import type { Product } from '../content/schemas';
import type { SiteConfig } from '../../config/resolve';
import { canBuy } from '../content/policy';
export interface PaymentProvider { publicUrl(product: Product): string; checkoutUrl(product: Product): string; supportsOverlay: boolean; }
export function gumroadProvider(baseUrl: string): PaymentProvider {
  const safeUrl = (p: Product) => {
    const u = new URL(p.checkoutUrlOverride || `/l/${encodeURIComponent(p.paymentSlug)}`, baseUrl);
    if (u.protocol !== 'https:' || u.username || u.password) throw new Error('Checkout inseguro');
    // Nunca propagar query strings del visitante ni campos de correo/teléfono.
    for (const key of [...u.searchParams.keys()]) if (!['variant', 'tier', 'monthly', 'yearly'].includes(key)) u.searchParams.delete(key);
    u.hash = '';
    return u;
  };
  return { supportsOverlay: true, publicUrl: p => safeUrl(p).href, checkoutUrl: p => { const u = safeUrl(p); u.searchParams.set('wanted', 'true'); return u.href; } };
}
export function paymentFor(p: Product, config: SiteConfig) {
  const provider = gumroadProvider(config.payment.baseUrl);
  return { enabled: canBuy(p, config.payment.enabled), href: provider.checkoutUrl(p), publicHref: provider.publicUrl(p), overlay: config.payment.mode === 'overlay' && !p.checkoutUrlOverride };
}
