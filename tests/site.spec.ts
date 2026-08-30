import { test, expect } from '@playwright/test';

const BASE = 'http://localhost:4322';

test.describe('Contact section booking card', () => {
  test('booking CTA card renders with correct spacing and no overflow', async ({ page }) => {
    await page.goto(BASE);
    await page.evaluate(() => document.getElementById('contact')?.scrollIntoView());
    await page.waitForTimeout(500);

    const card = page.locator('.calendly-card');
    await expect(card).toBeVisible();

    // Book Online Now button exists and is fully visible
    const bookBtn = page.locator('.btn-book-cta');
    await expect(bookBtn).toBeVisible();
    await expect(bookBtn).toContainText('Book Online Now');

    // Button links to Calendly
    await expect(bookBtn).toHaveAttribute('href', /calendly\.com\/notarycincy\/notary-appointment/);
    await expect(bookBtn).toHaveAttribute('target', '_blank');

    // Check no horizontal overflow on the card
    const cardBox = await card.boundingBox();
    const pageWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(cardBox!.x).toBeGreaterThanOrEqual(0);
    expect(cardBox!.x + cardBox!.width).toBeLessThanOrEqual(pageWidth + 1);

    // Call button also present
    const callBtn = page.locator('.btn-book-call');
    await expect(callBtn).toBeVisible();
    await expect(callBtn).toHaveAttribute('href', /tel:/);

    // Steps list present
    await expect(page.locator('.booking-steps li')).toHaveCount(3);

    // Screenshot the card
    await card.screenshot({ path: 'test-results/booking-card.png' });
  });

  test('booking card has adequate padding — no clipped content', async ({ page }) => {
    await page.goto(BASE);
    await page.evaluate(() => document.getElementById('contact')?.scrollIntoView());
    await page.waitForTimeout(500);

    const body = page.locator('.booking-cta-body');
    await expect(body).toBeVisible();

    const padding = await body.evaluate((el) => {
      const cs = getComputedStyle(el);
      return {
        top: parseFloat(cs.paddingTop),
        bottom: parseFloat(cs.paddingBottom),
        left: parseFloat(cs.paddingLeft),
        right: parseFloat(cs.paddingRight),
      };
    });

    expect(padding.top).toBeGreaterThanOrEqual(24);
    expect(padding.bottom).toBeGreaterThanOrEqual(20);
    expect(padding.left).toBeGreaterThanOrEqual(20);
    expect(padding.right).toBeGreaterThanOrEqual(20);
  });

  test('book button is not clipped by card overflow', async ({ page }) => {
    await page.goto(BASE);
    await page.evaluate(() => document.getElementById('contact')?.scrollIntoView());
    await page.waitForTimeout(500);

    const btn = page.locator('.btn-book-cta');
    await btn.scrollIntoViewIfNeeded();

    const btnBox = await btn.boundingBox();
    const cardBox = await page.locator('.calendly-card').boundingBox();

    // Button bottom must be within the card
    expect(btnBox!.y + btnBox!.height).toBeLessThanOrEqual(cardBox!.y + cardBox!.height + 2);

    // Button height reasonable
    expect(btnBox!.height).toBeGreaterThanOrEqual(44);
  });
});

test.describe('/thank-you page', () => {
  test('renders confirmation page — no 404', async ({ page }) => {
    const res = await page.goto(`${BASE}/thank-you`);
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(/Confirmed|Notary Cincy/i);
  });

  test('thank-you page has all key elements', async ({ page }) => {
    await page.goto(`${BASE}/thank-you`);

    await expect(page.locator('.ty-heading')).toContainText("booked");
    await expect(page.locator('.ty-steps li')).toHaveCount(3);

    const callBtn = page.locator('.btn-ty-call');
    await expect(callBtn).toBeVisible();
    await expect(callBtn).toHaveAttribute('href', /tel:/);

    const homeBtn = page.locator('.btn-ty-home');
    await expect(homeBtn).toBeVisible();
    await expect(homeBtn).toHaveAttribute('href', '/');

    await page.screenshot({ path: 'test-results/thank-you.png', fullPage: true });
  });

  test('thank-you page has no horizontal overflow', async ({ page }) => {
    await page.goto(`${BASE}/thank-you`);
    const overflow = await page.evaluate(() => document.body.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
  });
});

test.describe('Nav Book Now button', () => {
  test('links directly to Calendly in new tab', async ({ page }) => {
    await page.goto(BASE);
    const navBook = page.locator('nav .btn-primary').first();
    await expect(navBook).toHaveAttribute('href', /calendly\.com\/notarycincy\/notary-appointment/);
    await expect(navBook).toHaveAttribute('target', '_blank');
  });
});

test.describe('Notary headshot', () => {
  async function waitForReveal(page: import('@playwright/test').Page) {
    // Trigger reveal animation by scrolling slightly (IntersectionObserver fires on load for above-fold)
    await page.waitForFunction(() => {
      const img = document.querySelector('.notary-mini picture img') as HTMLImageElement | null;
      return img !== null && img.complete && img.naturalWidth > 0;
    }, { timeout: 8000 });
  }

  test('desktop — headshot image loads and is visible', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE);
    await waitForReveal(page);

    const img = page.locator('.notary-mini picture img');
    await expect(img).toBeVisible({ timeout: 5000 });

    // Verify image actually loaded (not a broken img showing alt text)
    const loaded = await img.evaluate((el: HTMLImageElement) =>
      el.complete && el.naturalWidth > 0 && el.naturalHeight > 0
    );
    expect(loaded).toBe(true);

    // Verify the picture element has correct source set up
    const hasSrc = await page.locator('.notary-mini picture source[type="image/webp"]').count();
    expect(hasSrc).toBe(1);

    // Take a screenshot of just the notary-mini section
    await page.locator('.notary-mini').screenshot({ path: 'test-results/headshot-desktop.png' });
  });

  test('mobile — headshot image loads and is visible', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(BASE);
    await waitForReveal(page);

    const img = page.locator('.notary-mini picture img');
    await expect(img).toBeVisible({ timeout: 5000 });

    const loaded = await img.evaluate((el: HTMLImageElement) =>
      el.complete && el.naturalWidth > 0 && el.naturalHeight > 0
    );
    expect(loaded).toBe(true);

    await page.locator('.notary-mini').screenshot({ path: 'test-results/headshot-mobile.png' });
  });

  test('desktop — headshot is circular with correct border', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE);
    await waitForReveal(page);

    const img = page.locator('.notary-mini picture img');
    const styles = await img.evaluate((el: HTMLImageElement) => {
      const cs = getComputedStyle(el);
      return {
        borderRadius: cs.borderRadius,
        objectFit: cs.objectFit,
        width: parseFloat(cs.width),
        height: parseFloat(cs.height),
      };
    });

    expect(styles.objectFit).toBe('cover');
    expect(styles.width).toBeGreaterThanOrEqual(68);
    expect(styles.height).toBeGreaterThanOrEqual(68);
    // Should be circular — border-radius is 50% (Chrome returns the percentage string)
    expect(styles.borderRadius).toMatch(/^50%/);
  });

  test('desktop — appointment card avatar also loads', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE);
    await page.waitForTimeout(2000);

    const avatarImg = page.locator('.appt-avatar picture img');
    const loaded = await avatarImg.evaluate((el: HTMLImageElement) =>
      el.complete && el.naturalWidth > 0
    );
    expect(loaded).toBe(true);
  });

  test('desktop — full hero screenshot', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(BASE);
    await waitForReveal(page);
    await page.waitForTimeout(500);
    await page.locator('.hero').screenshot({ path: 'test-results/hero-desktop.png' });
  });

  test('mobile — full hero screenshot', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(BASE);
    await waitForReveal(page);
    await page.waitForTimeout(500);
    await page.locator('.hero').screenshot({ path: 'test-results/hero-mobile.png' });
  });
});
