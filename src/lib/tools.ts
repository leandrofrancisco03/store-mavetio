export function whatsappLink(phone: string, message: string) {
  if (!/^\+?[\d\s()-]+$/.test(phone.trim())) throw new Error('Usa solo números, espacios, guiones y el prefijo internacional.');
  const digits = phone.replace(/\D/g, '');
  if (!/^[1-9]\d{6,14}$/.test(digits)) throw new Error('Introduce entre 7 y 15 dígitos, con código de país y sin cero inicial.');
  const url = new URL(`https://wa.me/${digits}`);
  if (message.trim()) url.searchParams.set('text', message.trim());
  return url.href;
}
export function utmLink(input: string, fields: { source: string; medium: string; campaign: string; term?: string; content?: string }) {
  let url: URL;
  try { url = new URL(input); } catch { throw new Error('Escribe una URL absoluta válida, comenzando con https://.'); }
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) throw new Error('Solo se admiten URLs HTTP o HTTPS sin credenciales.');
  for (const [key, value] of Object.entries(fields)) {
    const text = value?.trim() || '';
    if (['source', 'medium', 'campaign'].includes(key) && !text) throw new Error('Completa fuente, medio y campaña.');
    if (text.length > 150) throw new Error('Cada parámetro admite un máximo de 150 caracteres.');
    if (text) url.searchParams.set(`utm_${key}`, text); else url.searchParams.delete(`utm_${key}`);
  }
  return url.href;
}
export function countText(text: string) { return { characters: [...text].length, words: text.trim() ? text.trim().split(/\s+/u).length : 0, withoutSpaces: [...text.replace(/\s/gu, '')].length }; }
export function makeSlug(text: string) {
  const slug = text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!slug) throw new Error('Introduce al menos una letra latina o un número.');
  return slug;
}
export function formatJson(text: string, compact = false) {
  if (text.length > 100000) throw new Error('El límite es de 100.000 caracteres.');
  try { return JSON.stringify(JSON.parse(text), null, compact ? undefined : 2); }
  catch { throw new Error('JSON inválido. Revisa comillas dobles, comas, llaves y corchetes. No se admiten comentarios.'); }
}
