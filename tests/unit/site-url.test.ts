import { describe, expect, it } from 'vitest';
import { siteUrlFor } from '../../src/lib/config/site-url.js';

// Phase 4E: the public address is supplied at build time and must agree with the base path.
describe('build-time site address', () => {
  it('stays unset without SITE_URL', () => {
    expect(siteUrlFor(undefined, '')).toBeNull();
    expect(siteUrlFor('  ', '/kai-chocolate')).toBeNull();
  });

  it('accepts an https address that ends in the deployment base', () => {
    expect(siteUrlFor('https://example.invalid/', '')).toBe('https://example.invalid/');
    expect(siteUrlFor('https://example.invalid/kai-chocolate/', '/kai-chocolate')).toBe(
      'https://example.invalid/kai-chocolate/',
    );
  });

  it.each([
    ['http://example.invalid/', ''],
    ['https://example.invalid/kai-chocolate', '/kai-chocolate'],
    ['https://example.invalid/', '/kai-chocolate'],
    ['https://example.invalid/kai-chocolate/', ''],
    ['https://example.invalid/?ref=1', ''],
    ['example.invalid', ''],
  ] as const)('refuses %s for base "%s"', (value, base) => {
    expect(() => siteUrlFor(value, base)).toThrow('SITE_URL');
  });
});
