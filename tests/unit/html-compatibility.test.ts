import { expect, it } from 'vitest';
import { load } from 'cheerio';
import { serializeJsonLd } from '../../src/lib/seo/schema';

it('selecciona, modifica y serializa HTML con las dependencias corregidas', () => {
  const $ = load('<main><article class="product"><h1>Quick CRM</h1><a href="/comprar/">Comprar</a></article><article>Borrador</article></main>');
  expect($('main > article:first').find('h1').text()).toBe('Quick CRM');
  expect($('article').filter(':contains("Borrador")').length).toBe(1);
  $('a[href]').attr('rel', 'noopener');
  expect($('a').attr('rel')).toBe('noopener');
  expect($('article').first().is('.product')).toBe(true);
  $('main').append(`<script type="application/ld+json">${serializeJsonLd({ name: 'Quick CRM' })}</script>`);
  expect(JSON.parse($('script').text())).toEqual({ name: 'Quick CRM' });
});
