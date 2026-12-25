import type { BrowserContext, Page } from '@playwright/test';

export const mockApi = async (page: Page): Promise<void> => {
  await page.routeFromHAR('tests/hars/constructor.har', {
    url: '**/api/**',
    notFound: 'abort',
  });
};

export const mockAuth = async (page: Page, context: BrowserContext): Promise<void> => {
  await context.addCookies([
    { name: 'accessToken', value: 'test-access-token', url: 'http://localhost:4000' },
  ]);
  await page.addInitScript(() => {
    localStorage.setItem('refreshToken', 'test-refresh-token');
  });
};
