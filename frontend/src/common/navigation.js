export const CONTACT_HREF = '/contact';
export const TERMS_HREF = '/terms-and-conditions';
export const PRIVACY_HREF = '/privacy-policy';
export const ADMIN_HUB_HREF = '/Trace_ExpertCity_admin';

export function getLegacyAdminHref(pathname) {
  const path = pathname.toLowerCase().replace(/\/+$/, '');
  if (path === '/admin' || path === '/events/admin') return `${ADMIN_HUB_HREF}/events`;

  const academy = path.match(/^\/innovation-academy\/admin(?:\/(.*))?$/);
  if (!academy) return null;

  const section = academy[1];
  if (section === 'contact-messages') return `${ADMIN_HUB_HREF}/contact-messages`;

  return section && section !== 'visits' ? `${ADMIN_HUB_HREF}/academy/${section}` : `${ADMIN_HUB_HREF}/academy`;
}
