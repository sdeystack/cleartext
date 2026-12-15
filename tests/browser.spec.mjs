import { test, expect } from '@playwright/test';

test('home loads and main controls are visible', async ({page}) => {
 await page.goto('/');
 await expect(page.getByRole('heading',{name:'ClearText',exact:true})).toBeVisible();
 await expect(page.locator('#input')).toBeVisible();
 await expect(page.locator('#output')).toBeVisible();
 await expect(page.getByRole('button',{name:'Clean text'})).toBeVisible();
 await expect(page.getByText('Quick actions',{exact:true})).toBeVisible();
 await expect(page.getByText('Convert Markdown to plain text')).toBeVisible();
});
test('cleans zero width characters while preserving emoji joiner',async({page})=>{
 await page.goto('/');
 await page.locator('#input').fill('Hello\u200B world 👩‍💻');
 await page.locator('#clean').click();
 await expect(page.locator('#output')).toHaveValue('Hello world 👩‍💻');
});
test('Markdown converter retains math and list boundaries',async({page})=>{
 await page.goto('/');
 await page.locator('#markdown-full').check();
 await page.locator('#input').fill('# Notes\n\n- First\n- Second\n\n5 * 4 = 20');
 await page.locator('#clean').click();
 await expect(page.locator('#output')).toHaveValue(/Notes[\s\S]*• First[\s\S]*• Second[\s\S]*5 \* 4 = 20/);
});
test('auto-clean paste updates output and metrics',async({page})=>{
 await page.goto('/');
 await page.locator('#ct-auto').check();
 await page.locator('#input').focus();
 await page.evaluate(()=>{const el=document.querySelector('#input');el.value='Hello    world';el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('paste',{bubbles:true}))});
 await expect(page.locator('#output')).toHaveValue('Hello world');
 await expect(page.locator('#ct-metrics')).toContainText('Net change: -3');
});
test('X-ray renders labels safely',async({page})=>{
 await page.goto('/');
 await page.locator('#input').fill('A\u200BB\u00A0C');
 await page.locator('#ct-xray').check();
 await expect(page.locator('#ct-xray-view')).toContainText('[ZWSP U+200B]');
 await expect(page.locator('#ct-xray-view')).toContainText('[NBSP U+00A0]');
});
test('keyboard clean and saved preferences',async({page})=>{
 await page.goto('/');
 await page.locator('#ct-auto').check();
 await page.locator('#input').fill('A    B');
 await page.locator('#input').press('Control+Enter');
 await expect(page.locator('#output')).toHaveValue('A B');
 await page.reload();
 await expect(page.locator('#ct-auto')).toBeChecked();
});
test('mobile viewport has no horizontal document overflow',async({page})=>{
 await page.setViewportSize({width:375,height:812});await page.goto('/');
 await expect(page.locator('#input')).toBeVisible();
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+2);
 expect(overflow).toBe(false);
});
test('SEO and accessibility basics',async({page})=>{
 await page.goto('/');
 await expect(page).toHaveTitle(/ClearText/);
 expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toBe('https://sdeystack.github.io/cleartext/');
 await expect(page.locator('#status')).toHaveAttribute('aria-live','polite');
});
