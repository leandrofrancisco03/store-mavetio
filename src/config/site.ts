import { resolveConfig, type SiteConfig } from './resolve';
declare const __SITE_CONFIG__: SiteConfig;
export const site = typeof __SITE_CONFIG__ === 'undefined' ? resolveConfig() : __SITE_CONFIG__;
