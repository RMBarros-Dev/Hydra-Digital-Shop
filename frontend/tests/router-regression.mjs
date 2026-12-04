import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser = await chromium.launch({headless:true});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/api/games', route => route.fulfill({status:503, body:'offline'}));
  await page.route('https://images.unsplash.com/**', route => route.abort());
  const base = 'http://127.0.0.1:4173';
  await page.goto(base);
  await page.getByRole('heading',{name:'Elden Ring',exact:true}).first().waitFor();
  await page.locator('article').filter({hasText:'Elden Ring'}).locator('a').first().click();
  await page.waitForURL('**/game/*');
  await page.getByRole('heading',{name:'Elden Ring',level:1}).waitFor();
  await page.getByRole('button',{name:'Comprar',exact:true}).click();
  await page.goBack();
  await page.getByRole('link',{name:'Biblioteca',exact:true}).click();
  await page.waitForURL('**/library');
  await page.getByRole('heading',{name:'Minha Biblioteca'}).waitFor();
  await page.goBack();
  await page.getByRole('link',{name:'Biblioteca',exact:true}).waitFor();
  await page.goto(base+'/cart');
  await page.getByRole('heading',{name:'Carrinho',exact:true}).waitFor();
  await page.goto(base+'/game/nonexistent');
  await page.getByText('Jogo não encontrado').waitFor();
  assert.deepEqual(errors, []);
  console.log('Router regression: storefront, detail, cart, library, history, unknown game passed');
} finally { await browser.close(); }
