export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface NavCta {
  label: string;
  href: string;
}

/**
 * The standard site links. On the home page the section links are bare
 * fragments so the home page script can smooth-scroll to them.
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

export const applyCta: NavCta = { label: 'Apply Here', href: '/apply' };
