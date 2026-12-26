import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('blog enlaza las guías y el artículo de Chrome lleva a Quick CRM', async ({ page }) => {
  await page.goto('/blog/');
  await page.getByRole('link', { name: /Cómo elegir extensiones de Chrome/ }).first().click();
  await expect(page.locator('#article-body a[href="/productos/quick-crm-whatsapp/"]').first()).toBeVisible();
  await expect(page.locator('[data-article-cta="quick-crm-whatsapp"]')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Índice del artículo' })).toBeVisible();
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(result.violations).toEqual([]);
  await page.locator('[data-article-cta="quick-crm-whatsapp"]').click();
  await expect(page).toHaveURL(/\/productos\/quick-crm-whatsapp\//);
});

test('cada tutorial conecta la herramienta con su guía', async ({ page }) => {
  for (const [article, tool] of [
    ['crear-enlace-whatsapp', 'generador-enlaces-whatsapp'],
    ['escribir-titulos-metadescripciones', 'contador-caracteres-seo'],
    ['crear-enlaces-utm', 'generador-utm'],
    ['crear-codigo-qr', 'generador-qr'],
    ['validar-formatear-json', 'formateador-json'],
    ['crear-slugs-seo', 'generador-slugs'],
  ]) {
    await page.goto(`/blog/${article}/`);
    await expect(page.locator('#article-body h2').first()).toBeVisible();
    await expect(page.locator(`#article-body a[href="/herramientas/${tool}/"]`).first()).toBeVisible();
    await expect(page.locator('details')).not.toHaveCount(0);
    await page.goto(`/herramientas/${tool}/`);
    await expect(page.locator(`a[href="/blog/${article}/"]`).first()).toBeVisible();
  }
});
