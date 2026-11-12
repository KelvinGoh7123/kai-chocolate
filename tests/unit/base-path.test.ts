import { describe, expect, it } from 'vitest';
import { normalizeBasePath } from '../../src/lib/config/base-path.js';

describe('deployment base paths', () => {
  it.each([undefined, '', '/'])('uses the local root for %s', (input) => {
    expect(normalizeBasePath(input)).toBe('');
  });

  it.each(['/kai-chocolate', '/portfolio/kai-chocolate', '/kai.chocolate'])(
    'preserves the deployment prefix %s',
    (input) => {
      expect(normalizeBasePath(input)).toBe(input);
    },
  );

  it.each([
    'kai-chocolate',
    'https://example.com/kai',
    '//example.com',
    '/kai/',
    '/kai//chocolate',
    '/../kai',
    '/kai/./chocolate',
    '/kai?preview=true',
    '/kai#intro',
    '/kai%2Fchocolate',
    '/kai\\chocolate',
    ' /kai',
  ])('rejects ambiguous or unsafe prefix %s', (input) => {
    expect(() => normalizeBasePath(input)).toThrow('BASE_PATH');
  });
});
