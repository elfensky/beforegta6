import { expect, test } from '@playwright/test';

test('the opt-out button sets and clears the Umami flag', async ({ page }) => {
  await page.goto('/privacy/');
  const flag = () => page.evaluate(() => localStorage.getItem('umami.disabled'));
  const status = page.getByRole('status');
  await page.getByRole('button', { name: 'Stop counting my visits' }).click();
  expect(await flag()).toBe('1');
  await expect(status).toHaveText('Not counted.');
  await page.getByRole('button', { name: 'Count my visits again' }).click();
  expect(await flag()).toBeNull();
  await expect(status).toHaveText('Counted.');
});

test('a browser that blocks storage gets a message, not an error', async ({ page }) => {
  /** @type {Error[]} */
  const errors = [];
  page.on('pageerror', (error) => errors.push(error));
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException('Blocked', 'SecurityError');
    };
  });
  await page.goto('/privacy/');
  await page.getByRole('button', { name: 'Stop counting my visits' }).click();
  await expect(page.getByRole('status')).toHaveText(
    'This browser blocks storage, so the choice cannot be saved.',
  );
  expect(errors).toEqual([]);
});

// Analytics standard decision 7: Global Privacy Control and Do Not Track each stop Umami before it loads.
/**
 * Opens / with an optional init script and returns every Umami URL the page asked for.
 * Umami answers with an empty script, so no test visit reaches the server.
 * @param {import('@playwright/test').Page} page
 * @param {(() => void) | null} init
 */
async function umamiRequests(page, init) {
  /** @type {string[]} */
  const urls = [];
  await page.route('https://umami.lav.ren/**', (route) => {
    urls.push(route.request().url());
    return route.fulfill({ contentType: 'text/javascript', body: '' });
  });
  if (init) await page.addInitScript(init);
  // The load event waits for the async loader and the script it adds.
  await page.goto('/');
  return urls;
}

test('Global Privacy Control keeps Umami from loading', async ({ page }) => {
  const urls = await umamiRequests(page, () =>
    Object.defineProperty(Navigator.prototype, 'globalPrivacyControl', { get: () => true }),
  );
  expect(urls).toEqual([]);
});

test('Do Not Track keeps Umami from loading', async ({ page }) => {
  const urls = await umamiRequests(page, () =>
    Object.defineProperty(Navigator.prototype, 'doNotTrack', { get: () => '1' }),
  );
  expect(urls).toEqual([]);
});

test('without a privacy signal, the loader adds Umami with its settings', async ({ page }) => {
  const urls = await umamiRequests(page, null);
  expect(urls).toEqual(['https://umami.lav.ren/script.js']);
  const tracker = page.locator('script[src="https://umami.lav.ren/script.js"]');
  await expect(tracker).toHaveAttribute('data-website-id', /^[0-9a-f-]{36}$/);
  await expect(tracker).toHaveAttribute('data-domains', 'beforegta6.wtf');
  await expect(tracker).toHaveAttribute('data-performance', 'true');
});

test('the privacy page names the contact form recipients', async ({ page }) => {
  await page.goto('/privacy/');
  const main = page.getByRole('main');
  await expect(main).toContainText('Formspark');
  await expect(main).toContainText('Turnstile');
  await expect(main).not.toContainText('no forms');
  await expect(page.locator('#contact-form')).toHaveCount(1);
});

test('the privacy page states what the scripts really do', async ({ page }) => {
  await page.goto('/privacy/');
  const main = page.getByRole('main');
  await expect(main).toContainText('and how long it was open');
  await expect(main).toContainText('This button stops Umami from counting your visits');
  await expect(main).toContainText('Global Privacy Control or Do Not Track, Umami does not load');
  await expect(main).toContainText('When you open the contact page, Cloudflare Turnstile');
  await expect(main).toContainText('our legitimate interest in keeping spam out');
  await expect(main).toContainText('Formspark also receives your IP address');
  await expect(main).toContainText('We delete the records after 13 months.');
  await expect(main).toContainText('We delete messages 12 months after our last reply.');
  await expect(main).toContainText('Questions or requests: the contact form or takedown@lav.ren.');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the opt-out button stays hidden', async ({ page }) => {
    await page.goto('/privacy/');
    // The button is in the HTML, but only the script shows it: without it, the button would do nothing.
    await expect(page.locator('#optout')).toHaveCount(1);
    await expect(page.locator('#optout')).toBeHidden();
  });
});
