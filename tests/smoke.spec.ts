import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { GOOGLE_PLAY_URL } from '../src/content/moonmender';
import { GOOGLE_PLAY_URL as ZOOSAIC_PLAY_URL } from '../src/content/zoosaic';

test.describe('routing', () => {
  test('every primary route responds', async ({ page }) => {
    for (const path of ['/', '/about', '/projects', '/projects/1', '/blog']) {
      const response = await page.goto(path);
      expect(response?.status(), `${path} should be 200`).toBe(200);
    }
  });

  test('unknown routes 404 with the styled page, not a blank 200', async ({ page }) => {
    const response = await page.goto('/definitely-not-a-page');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Page not found');
  });

  test('invalid project ids 404 rather than rendering empty', async ({ page }) => {
    const response = await page.goto('/projects/999');
    expect(response?.status()).toBe(404);
  });

  test('retired locale prefixes redirect permanently', async ({ page }) => {
    const response = await page.goto('/en/projects/1');
    expect(response?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe('/projects/1');
  });
});

test.describe('structure', () => {
  test('each page has exactly one h1', async ({ page }) => {
    for (const path of ['/', '/about', '/projects', '/projects/1', '/blog']) {
      await page.goto(path);
      await expect(page.locator('h1'), `${path} should have one h1`).toHaveCount(1);
    }
  });

  test('every page shows the business name, KVK number and email', async ({ page }) => {
    for (const path of ['/', '/about', '/projects', '/projects/1', '/blog']) {
      await page.goto(path);
      const footer = page.locator('footer');
      await expect(footer, `${path} footer`).toContainText('phymilad');
      await expect(footer, `${path} footer`).toContainText('KVK 42200449');
      await expect(footer.locator('a[href="mailto:phy.milad@gmail.com"]')).toBeVisible();
    }
  });

  test('project cards are crawlable links, not click handlers', async ({ page }) => {
    await page.goto('/projects');
    await expect(page.locator('a[href="/projects/1"]').first()).toBeVisible();
  });

  test('the home page shows the portrait and the about page does not', async ({ page }) => {
    await page.goto('/');
    const portrait = page.getByRole('img', { name: 'Milad Mohammadi' });
    await expect(portrait).toBeVisible();
    // next/image rewrites the src, so assert the file actually resolved
    // rather than silently 404ing behind a correct-looking <img>.
    await expect
      .poll(() => portrait.evaluate((el: HTMLImageElement) => el.naturalWidth))
      .toBeGreaterThan(0);

    await page.goto('/about');
    await expect(page.locator('img')).toHaveCount(0);
  });

  test('robots and sitemap are served as files, not pages', async ({ request }) => {
    const robots = await request.get('/robots.txt');
    expect(robots.status()).toBe(200);
    expect(robots.headers()['content-type']).toContain('text/plain');
    expect(await robots.text()).toContain('Sitemap:');

    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain('<urlset');
  });

  test('rss feed is valid and advertises the right type', async ({ request }) => {
    const rss = await request.get('/rss.xml');
    expect(rss.status()).toBe(200);
    expect(rss.headers()['content-type']).toContain('application/rss+xml');
    expect(await rss.text()).toContain('<rss version="2.0"');
  });
});

test.describe('blog', () => {
  /**
   * Post slugs are read from the index rather than hardcoded, so the suite
   * survives posts being added, renamed or removed. Content-dependent
   * assertions skip when nothing is published yet.
   */
  const firstPostHref = async (page: import('@playwright/test').Page) => {
    await page.goto('/blog');
    const links = page.locator(
      'main a[href^="/blog/"]:not([href*="/tags/"]):not([href*="/archive/"])',
    );
    return (await links.count()) > 0 ? await links.first().getAttribute('href') : null;
  };

  test('a published post renders with highlighted code and a working TOC', async ({ page }) => {
    const href = await firstPostHref(page);
    test.skip(!href, 'no published posts yet');

    await page.goto(href!);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('pre.shiki').first()).toBeVisible();

    const toc = page.locator('nav[aria-label="On this page"] a');
    if ((await toc.count()) > 0) {
      const anchor = await toc.first().getAttribute('href');
      expect(anchor).toMatch(/^#/);
      await expect(page.locator(anchor!)).toBeAttached();
    }
  });

  test('no highlighter javascript is shipped to the browser', async ({ page }) => {
    const href = await firstPostHref(page);
    test.skip(!href, 'no published posts yet');

    const scripts: string[] = [];
    page.on('response', (response) => {
      if (response.url().endsWith('.js')) scripts.push(response.url());
    });
    await page.goto(href!);
    expect(scripts.some((url) => /shiki|onigasm|textmate/i.test(url))).toBe(false);
  });

  test('the blog index always renders, empty or not', async ({ page }) => {
    const response = await page.goto('/blog');
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Blog');
  });

  test('drafts are excluded from production', async ({ page }) => {
    // example-post.mdx ships as a template with draft: true.
    const response = await page.goto('/blog/example-post');
    expect(response?.status()).toBe(404);
  });

  test('unknown tags and years 404', async ({ page }) => {
    expect((await page.goto('/blog/tags/not-a-real-tag'))?.status()).toBe(404);
    expect((await page.goto('/blog/archive/1999'))?.status()).toBe(404);
  });

  test('tag pages listed on the index resolve', async ({ page }) => {
    await page.goto('/blog');
    const tagLinks = page.locator('main a[href^="/blog/tags/"]');
    test.skip((await tagLinks.count()) === 0, 'no tags until a post is published');

    const href = await tagLinks.first().getAttribute('href');
    expect((await page.goto(href!))?.status()).toBe(200);
  });
});

test.describe('moonmender', () => {
  const pages = ['/moonmender', '/moonmender/privacy', '/moonmender/terms', '/moonmender/support'];

  test('every page responds with one h1, a description and the business details', async ({
    page,
  }) => {
    for (const path of pages) {
      const response = await page.goto(path);
      expect(response?.status(), `${path} should be 200`).toBe(200);
      await expect(page.locator('h1'), `${path} should have one h1`).toHaveCount(1);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);

      // Shown once, by the site footer, as on every other page.
      const footer = page.locator('footer');
      await expect(footer, `${path} footer`).toContainText('phymilad');
      await expect(footer, `${path} footer`).toContainText('KVK 42200449');
      await expect(footer.locator('a[href="mailto:phy.milad@gmail.com"]')).toBeVisible();
    }
  });

  test('the legal documents render with their date and working links', async ({ page }) => {
    for (const path of ['/moonmender/privacy', '/moonmender/terms']) {
      await page.goto(path);
      await expect(page.locator('main time[datetime]')).toHaveCount(1);
      await expect(page.locator('main')).toContainText('Last updated:');
      await expect(page.locator('main h2').first()).toBeVisible();
      // <https://…> autolinks only become links when compiled as Markdown, not MDX.
      await expect(page.locator('main article a[href^="https://"]').first()).toBeAttached();
    }
  });

  test('the Google Play badge links to the listing once its URL is set', async ({ page }) => {
    await page.goto('/moonmender');
    const badge = page.getByRole('link', { name: 'Get it on Google Play' });
    await expect(badge).toHaveCount(GOOGLE_PLAY_URL ? 1 : 0);
    if (GOOGLE_PLAY_URL) await expect(badge).toHaveAttribute('href', GOOGLE_PLAY_URL);
  });

  test('no third-party requests and no cookies', async ({ page, baseURL }) => {
    const origin = new URL(baseURL!).origin;
    const external: string[] = [];
    page.on('request', (request) => {
      const url = request.url();
      if (/^https?:/.test(url) && new URL(url).origin !== origin) external.push(url);
    });

    for (const path of pages) {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
    }
    expect(external).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
  });

  test('app-ads.txt is served from the site root once it is added', async ({ request }) => {
    test.skip(
      !existsSync(join(__dirname, '..', 'public', 'app-ads.txt')),
      'public/app-ads.txt not added yet',
    );
    const response = await request.get('/app-ads.txt', { maxRedirects: 0 });
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/plain');
  });
});

test.describe('zoosaic', () => {
  const pages = ['/zoosaic', '/zoosaic/privacy', '/zoosaic/terms', '/zoosaic/support'];

  test('every page responds with one h1, a description and the business details', async ({
    page,
  }) => {
    for (const path of pages) {
      const response = await page.goto(path);
      expect(response?.status(), `${path} should be 200`).toBe(200);
      await expect(page.locator('h1'), `${path} should have one h1`).toHaveCount(1);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);

      const footer = page.locator('footer');
      await expect(footer, `${path} footer`).toContainText('phymilad');
      await expect(footer, `${path} footer`).toContainText('KVK 42200449');
      await expect(footer.locator('a[href="mailto:phy.milad@gmail.com"]')).toBeVisible();
    }
  });

  test('the landing page links to the privacy policy, terms and support', async ({ page }) => {
    await page.goto('/zoosaic');
    for (const path of pages.slice(1)) {
      await expect(page.locator(`main a[href="${path}"]`), `link to ${path}`).toBeVisible();
    }
  });

  test('the legal documents render with their date and working links', async ({ page }) => {
    for (const path of ['/zoosaic/privacy', '/zoosaic/terms']) {
      await page.goto(path);
      await expect(page.locator('main time[datetime]')).toHaveCount(1);
      await expect(page.locator('main')).toContainText('Last updated:');
      await expect(page.locator('main h2').first()).toBeVisible();
      await expect(page.locator('main article a[href^="https://"]').first()).toBeAttached();
    }
  });

  test('no page contains a localhost address', async ({ request }) => {
    for (const path of pages) {
      const html = await (await request.get(path)).text();
      expect(html, path).toContain('Zoosaic');
      expect(html, path).not.toContain('localhost');
    }
  });

  test('"Coming soon" shows until the listing URL is set, then the badge does', async ({
    page,
  }) => {
    await page.goto('/zoosaic');
    const comingSoon = page.getByText('Coming soon to Google Play');
    const storeLinks = page.locator('a[href*="play.google.com"]');
    await expect(comingSoon).toHaveCount(ZOOSAIC_PLAY_URL ? 0 : 1);
    await expect(storeLinks).toHaveCount(ZOOSAIC_PLAY_URL ? 1 : 0);
    if (ZOOSAIC_PLAY_URL) await expect(storeLinks).toHaveAttribute('href', ZOOSAIC_PLAY_URL);
  });

  test('no third-party requests and no cookies', async ({ page, baseURL }) => {
    const origin = new URL(baseURL!).origin;
    const external: string[] = [];
    page.on('request', (request) => {
      const url = request.url();
      if (/^https?:/.test(url) && new URL(url).origin !== origin) external.push(url);
    });

    for (const path of pages) {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
    }
    expect(external).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
  });
});

test.describe('interaction', () => {
  test('theme toggle switches and persists across navigation', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    const before = await html.getAttribute('class');

    // The toggle is emoji-only, so it is found by its accessible name.
    await page
      .getByRole('button', { name: /switch to (dark|light) theme/i })
      .first()
      .click();
    await expect.poll(() => html.getAttribute('class')).not.toBe(before);

    const afterToggle = await html.getAttribute('class');
    await page.goto('/blog');
    await expect.poll(() => html.getAttribute('class')).toBe(afterToggle);
  });

  test('keyboard can reach a project link', async ({ page }) => {
    await page.goto('/projects');
    const link = page.locator('a[href="/projects/1"]').first();
    await link.focus();
    await expect(link).toBeFocused();
  });
});
