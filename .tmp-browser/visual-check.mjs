import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const baseUrl = 'http://127.0.0.1:4173/';
const outputDir = path.resolve('.tmp-browser/shots');
fs.mkdirSync(outputDir, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext();
await context.grantPermissions(['clipboard-read', 'clipboard-write'], {
  origin: 'http://127.0.0.1:4173',
});

const profiles = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'tablet-1024', width: 1024, height: 900 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-320', width: 320, height: 800 },
];

const report = {
  profiles: [],
  interactions: {},
  assets: {},
  reducedMotion: {},
  consoleErrors: [],
};

for (const asset of ['favicon.svg', 'Smit_Gadhiya_Resume.pdf', 'developer-avatar.webp']) {
  const response = await context.request.get(`${baseUrl}${asset}`);
  report.assets[asset] = {
    status: response.status(),
    contentType: response.headers()['content-type'],
  };
}

for (const profile of profiles) {
  const page = await context.newPage();
  await page.setViewportSize({ width: profile.width, height: profile.height });
  page.on('console', (message) => {
    if (message.type() === 'error') {
      report.consoleErrors.push(`${profile.name}: ${message.text()}`);
    }
  });
  page.on('pageerror', (error) => {
    report.consoleErrors.push(`${profile.name}: ${error.message}`);
  });

  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(950);

  const metrics = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('.bento-card')].map((card) => {
      const bounds = card.getBoundingClientRect();
      return {
        className: card.className,
        width: Math.round(bounds.width),
        height: Math.round(bounds.height),
        left: Math.round(bounds.left),
        right: Math.round(bounds.right),
      };
    });

    return {
      title: document.title,
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      horizontalOverflow:
        document.documentElement.scrollWidth > window.innerWidth + 1,
      imageLoaded: Boolean(
        document.querySelector('.avatar-card img')?.complete &&
          document.querySelector('.avatar-card img')?.naturalWidth,
      ),
      cardCount: cards.length,
      offscreenCards: cards.filter(
        (card) => card.left < -1 || card.right > window.innerWidth + 1,
      ),
      cards,
    };
  });

  await page.screenshot({
    path: path.join(outputDir, `${profile.name}-viewport.png`),
    fullPage: false,
  });
  await page.screenshot({
    path: path.join(outputDir, `${profile.name}-full.png`),
    fullPage: true,
  });

  report.profiles.push({ name: profile.name, ...metrics });

  if (profile.name === 'desktop-1440') {
    await page.getByRole('button', { name: 'Next project' }).click();
    report.interactions.nextProject =
      (await page.locator('.project-copy h2').textContent())?.trim() ?? null;

    await page.getByRole('button', { name: 'Read more about Smit' }).click();
    report.interactions.aboutDialogOpened = await page
      .getByRole('dialog')
      .isVisible();
    await page.keyboard.press('Escape');
    report.interactions.aboutDialogClosed =
      (await page.getByRole('dialog').count()) === 0;

    await page.getByRole('button', { name: 'Copy email address' }).click();
    await page.waitForTimeout(100);
    report.interactions.copyToast = (
      await page.locator('.toast').textContent()
    )?.trim();
    report.interactions.clipboard = await page.evaluate(() =>
      navigator.clipboard.readText(),
    );

    report.interactions.links = await page
      .locator('.social-link')
      .evaluateAll((links) =>
        links.map((link) => ({
          label: link.getAttribute('aria-label'),
          href: link.getAttribute('href'),
        })),
      );
  }

  if (profile.name === 'mobile-390') {
    await page.getByRole('button', { name: 'Read more about Smit' }).click();
    await page.waitForTimeout(500);
    const dialog = page.getByRole('dialog');
    report.interactions.mobileDialog = await dialog.evaluate((element) => {
      const bounds = element.getBoundingClientRect();
      return {
        visible: bounds.width > 0 && bounds.height > 0,
        withinViewport:
          bounds.left >= 0 &&
          bounds.right <= window.innerWidth &&
          bounds.top >= 0 &&
          bounds.bottom <= window.innerHeight,
        width: Math.round(bounds.width),
        height: Math.round(bounds.height),
      };
    });
    await page.screenshot({
      path: path.join(outputDir, 'mobile-390-about-modal.png'),
      fullPage: false,
    });
    await page.keyboard.press('Escape');
  }

  await page.close();
}

const reducedPage = await context.newPage();
await reducedPage.setViewportSize({ width: 1440, height: 900 });
await reducedPage.emulateMedia({ reducedMotion: 'reduce' });
await reducedPage.goto(baseUrl, { waitUntil: 'networkidle' });
report.reducedMotion = await reducedPage.evaluate(() => ({
  avatarAnimationDuration: getComputedStyle(
    document.querySelector('.avatar-card img'),
  ).animationDuration,
  stackAnimationDuration: getComputedStyle(
    document.querySelector('.stack-track'),
  ).animationDuration,
  htmlScrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
}));
await reducedPage.close();

await browser.close();
console.log(JSON.stringify(report, null, 2));
