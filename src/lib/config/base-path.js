/** @param {string | undefined} value @returns {'' | `/${string}`} */
export function normalizeBasePath(value) {
  if (value === undefined || value === '' || value === '/') return '';

  const segments = value.slice(1).split('/');
  if (
    !/^\/[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)*$/.test(value) ||
    segments.some((segment) => segment === '.' || segment === '..')
  ) {
    throw new Error(
      'BASE_PATH must be empty or a path such as /kai-chocolate without a trailing slash.',
    );
  }

  return /** @type {`/${string}`} */ (value);
}
