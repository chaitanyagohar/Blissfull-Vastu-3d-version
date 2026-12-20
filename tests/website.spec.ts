import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const paths = ['/', '/about', '/vastu-consultation', '/numerology-consultation', '/contact'];

test('page responses have fresh script nonces, privacy and framing headers', async ({ request }) => {
  const seen = new Set();
  for (const path of [...paths, '/']) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const headers = response.headers();
    const csp = headers['content-security-policy'];
    const scripts = csp.split('; ').find(d => d.startsWith('script-src'))!;
    const nonce = scripts.match(/'nonce-([^']+)'/)?.[1];
    expect(nonce).toBeTruthy();
    expect(seen.has(nonce)).toBe(false);
    seen.add(nonce);
    expect(await response.text()).toContain(`nonce="${nonce}"`);
    expect(scripts).not.toMatch(/unsafe-inline|unsafe-eval/);
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(headers['referrer-policy']).toBe('no-referrer');
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['x-powered-by']).toBeUndefined();
  }
  expect((await request.get('/no-such-page')).status()).toBe(404);
});

test('metadata matches the configured stage', async ({ request }) => {
  const live = process.env.NEXT_PUBLIC_LIVE === 'true';
  const html = await (await request.get('/')).text();
  const robots = await (await request.get('/robots.txt')).text();
  const sitemap = await (await request.get('/sitemap.xml')).text();
  if (live) {
    expect(robots).toContain('Sitemap:');
    expect(html).toContain('application/ld+json');
    for (const path of paths) expect(sitemap).toContain(process.env.NEXT_PUBLIC_SITE_URL! + path);
  } else {
    expect(robots).toContain('Disallow: /');
    expect(html).toContain('noindex');
    expect(sitemap).not.toContain('<loc>');
  }
});

test('initial load defers the 3D scene, maps and sound, then supports a direct chapter jump', async ({ page }) => {
  const errors: string[] = [];
  const urls: string[] = [];
  page.on('pageerror', err => errors.push(err.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('request', request => urls.push(request.url()));
  await page.goto('/');
  await page.getByRole('button', {name:'Next image'}).click();
  await expect(page.getByRole('group', {name:'Explore the practice'})).toContainText('Numerology');
  await page.getByRole('button', {name:'Previous image'}).click();
  await expect(page.locator('canvas')).toHaveCount(0);
  expect(urls.filter(x => /\/(audio|textures)\//.test(x))).toEqual([]);
  await page.getByRole('navigation', {name:'Main'}).getByText('Navagraha').click();
  await expect(page.locator('.world canvas')).toBeVisible({timeout:30000});
  await expect(page.locator('#graha-title')).toBeInViewport();
  await page.getByRole('button', { name: /Shukra/ }).click();
  await expect(page.getByText('Friday · Shukravar')).toBeVisible();
  expect(errors).toEqual([]);
});

test('mobile menu supports focus restoration, Escape and service navigation', async ({ page }) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/');
  await page.getByRole('button', {name:'Next image'}).click();
  await expect(page.getByRole('group', {name:'Explore the practice'})).toContainText('Numerology');
  const burger = page.getByRole('button', {name:'Open menu'});
  await burger.click();
  const menu = page.getByRole('dialog');
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(burger).toBeFocused();
  await burger.click();
  await menu.getByText('Numerology').click();
  await expect(page).toHaveURL(/numerology-consultation$/);
  await page.getByRole('link', {name:'Book a numerology consultation'}).click();
  await expect(page.getByRole('radio', {name:'Numerology'})).toBeChecked();
  await expect(page.getByRole('radio', {name:/site visit/})).toHaveCount(0);
  await page.getByRole('radio', {name:'Vastu'}).check();
  await page.getByRole('radio', {name:/site visit/}).check();
  await page.getByRole('radio', {name:'English'}).check();
  await expect(page.locator('#enquiry')).toContainText('Vastu consultation in English');
  await page.getByRole('radio', {name:'Numerology'}).check();
  await expect(page.getByRole('radio', {name:'Online'})).toBeChecked();
  await page.getByRole('button', { name: 'Copy message' }).click();
  await expect(page.getByRole('status')).toContainText(/copied|manually/);
  if (process.env.NEXT_PUBLIC_WHATSAPP) {
    const link = await page.getByRole('link', {name:/Open WhatsApp/}).getAttribute('href');
    expect(new URL(link!).searchParams.get('text')).toContain('Numerology consultation in English');
  }
});

test('reduced motion keeps the tools functional without a canvas or birth date requests', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#vastu');
  await expect(page.locator('html')).toHaveClass(/compact/);
  await expect(page.locator('#vastu-title')).toBeInViewport();
  await page.getByRole('button', {name:'North-east'}).click();
  await expect(page.locator('.zone-name')).toHaveText('North-east');
  const requests: string[] = [];
  page.on('request', req => requests.push(req.url() + (req.postData() || '')));
  const input = page.getByLabel('Your date of birth');
  await input.fill('2099-01-01');
  await page.getByText('Build my grid').click();
  await expect(page.locator('#dob-note')).toContainText('valid birth date');
  await input.fill('2000-02-29');
  await page.getByText('Build my grid').click();
  await expect(page.locator('.dob-result')).toContainText('6 · Shukra');
  await page.getByRole('button', {name:'Clear'}).click();
  await expect(input).toHaveValue('');
  await expect(page.locator('canvas')).toHaveCount(0);
  expect(requests.filter(x => x.includes('2000-02-29') || x.includes('2099-01-01'))).toEqual([]);
});

test('small screens and landscape have no horizontal overflow', async ({ page }) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const path of paths) {
    await page.goto(path);
    for (const [width,height] of [[320,640],[390,844],[844,390],[1024,768],[1440,900]]) {
      await page.setViewportSize({width,height});
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path + ' at ' + width).toBeLessThanOrEqual(width);
      await expect(page.locator('h1')).toBeVisible();
    }
  }
});

test('all public pages pass automated WCAG A and AA checks', async ({ page }) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const path of paths) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const {violations} = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect.soft(violations.map(v => [v.id, v.nodes.map(n => [n.target, n.failureSummary])]), path).toEqual([]);
  }
});

test('visitors can compare services before the scene, check preparation and enquire', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await page.getByRole('link', {name:'Explore services'}).click();
  await expect(page.locator('#services-title')).toBeInViewport();
  await page.getByRole('link', {name:'How consultations work'}).click();
  const question = page.getByText('Can we meet online?');
  await question.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText(/Both types of consultation/)).toBeVisible();
  await page.getByRole('link', {name:'Enquire about numerology'}).click();
  await expect(page.getByRole('radio', {name:'Numerology'})).toBeChecked();
});

test('service links keep the right mobile chapter in view with reduced motion', async ({page}) => {
  await page.setViewportSize({width:390, height:844});
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const [service, label] of [['numerology', 'Try the Lo Shu grid'], ['vastu', 'Explore the nine zones']]) {
    await page.goto('/' + service + '-consultation');
    await page.getByRole('link', { name: label }).click();
    await expect(page).toHaveURL(new RegExp('/#' + service + '$'));
    await expect(page.locator('html')).toHaveClass(/compact/);
    const heading = page.locator('#' + service + ' h2');
    await expect(heading).toBeInViewport({ ratio: 1 });
    expect((await heading.boundingBox())!.y).toBeGreaterThanOrEqual(72);
  }
});

test('the loading screen opens once per tab and can be skipped before hydration', async ({page}) => {
  // Observe the parser-time transition even on a fast local response.
  await page.addInitScript(() => {
    const screenStates: string[] = [];
    Object.assign(window, { screenStates });
    new MutationObserver(records => {
      for (const record of records) {
        const el = record.target as HTMLElement;
        const state = el.dataset.arrival;
        screenStates.push(state ?? 'closed');
        if (state === 'drawing' && location.search === '?skip') el.querySelector('button')!.click();
      }
    }).observe(document, { attributes: true, attributeFilter: ['data-arrival'], subtree: true });
  });
  const stages = () => page.evaluate(() => (window as Window & {screenStates?: string[]}).screenStates);
  await page.goto('/');
  await expect.poll(stages, {timeout: 7000}).toContain('closed');
  expect((await stages())?.[0]).toBe('drawing');
  await expect(page.locator('#arrival')).toBeHidden();
  await page.reload();
  expect(await stages()).toEqual([]);
  await page.evaluate(() => sessionStorage.removeItem('blissfull:intro'));
  await page.goto('/?skip');
  expect(await stages()).toEqual(['drawing', 'closed']);
  await expect(page.locator('#arrival')).toBeHidden();
  await expect(page.locator('#hero-title')).toBeInViewport();
});

test('anchors, reduced motion and script-free visits bypass the loading screen', async ({page, browser, baseURL}) => {
  await page.goto('/#services');
  await expect(page.locator('#arrival')).toBeHidden();
  expect(await page.evaluate(() => sessionStorage.getItem('blissfull:intro'))).toBeNull();
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await expect(page.locator('#arrival')).toBeHidden();
  expect(await page.evaluate(() => sessionStorage.getItem('blissfull:intro'))).toBeNull();
  const noScript = await browser.newContext({javaScriptEnabled:false, baseURL});
  try {
    const visitor = await noScript.newPage();
    await visitor.goto('/');
    await expect(visitor.locator('#arrival')).toBeHidden();
    await expect(visitor.locator('#hero-title')).toBeVisible();
    await expect(visitor.locator('#top a[href*="/contact"]')).toHaveCount(1);
  } finally {
    await noScript.close();
  }
});

test('the floating navigation changes on scroll and mobile section links return focus to content', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  const nav = page.locator('header');
  await expect(nav).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await page.getByRole('button', {name:'Open menu'}).click();
  await page.getByRole('dialog').getByRole('link', {name:'Consultations'}).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page).toHaveURL(/#services$/);
  await expect(page.locator('#services')).toBeFocused();
  await expect(page.locator('#services-title')).toBeInViewport();
  await expect(nav).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await nav.getByRole('link', {name:/Blissfull Vastu/}).click();
  await expect(page.locator('#hero-title')).toBeInViewport();
  await expect(nav).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
});
