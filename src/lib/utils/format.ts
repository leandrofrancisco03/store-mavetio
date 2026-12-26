import { site } from '../../config/site';
export const money = (value: number, currency = site.currency) => new Intl.NumberFormat(site.locale, { style: 'currency', currency }).format(value);
export const formatDate = (value: Date) => new Intl.DateTimeFormat(site.locale, { dateStyle: 'long', timeZone: 'UTC' }).format(value);
export const readingMinutes = (text = '') => Math.max(1, Math.ceil(text.split(/\s+/).length / 210));
