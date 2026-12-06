/*
 * Phase 4E — the public address, supplied at build time once the owner confirms the hosting
 * destination: SITE_URL=https://<host>/<base>/ (with BASE_PATH set to the same <base> for a
 * subdirectory). Nothing is guessed: without SITE_URL no canonical link or og:url is published.
 */
/**
 * @param {string | undefined} value the SITE_URL environment value
 * @param {'' | `/${string}`} base the normalised BASE_PATH
 * @returns {string | null}
 */
export function siteUrlFor(value, base) {
  if (value === undefined || value.trim() === '') return null;
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error('SITE_URL must be a full https address such as https://example.org/.');
  }
  if (url.protocol !== 'https:' || url.search || url.hash || url.username || url.password)
    throw new Error('SITE_URL must be an https address with no query, fragment or credentials.');
  if (url.pathname !== `${base}/`)
    throw new Error(
      `SITE_URL must end in the deployment base followed by a slash (${base || ''}/), so its pages and the built links agree.`,
    );
  return url.href;
}
