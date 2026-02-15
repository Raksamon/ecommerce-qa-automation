import { expect } from '@playwright/test';

export async function expectText(
  locator: any,
  expected: string
) {
  await expect(locator).toHaveText(expected);
}
