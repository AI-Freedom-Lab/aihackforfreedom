import { event } from './event';

export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface NavCta {
  label: string;
  href: string;
  disabled?: boolean;
}

/**
 * The site links, on every page. On the home page the section links are bare
 * fragments, so the browser scrolls in place (smoothly, and clear of the
 * navbar: see html in styles/global.css).
 */
export function siteLinks({ onHome = false, active }: { onHome?: boolean; active?: 'winners' } = {}): NavLink[] {
  const home = onHome ? '' : '/';
  return [
    { label: 'Home', href: onHome ? '#top' : '/' },
    { label: 'Build the Future', href: `${home}#info` },
    { label: 'In the Press', href: `${home}#press` },
    { label: 'Past Winners', href: '/winners', active: active === 'winners' },
  ];
}

// The APPLY buttons that lead to /apply (navbar, home hero, home call to action)
// follow event.applicationsOpen.
export const applyCta: NavCta = { label: 'Apply Here', href: '/apply', disabled: !event.applicationsOpen };
