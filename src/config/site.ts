import type { SidebarNavItem, SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'Shueny',
  description: 'Shueny Wang | Fullstack Product Engineer · AI Solutions Builder',
  url: 'https://shueny.github.io/',
  ogImage: 'https://shueny.github.io/og-image.png',
  author: 'Shueny Wang',
  twitter: '@shueny',
  locale: 'zh_TW',
  links: {
    instagram: 'https://www.instagram.com/shueny_wang/',
    github: 'https://github.com/shueny',
    linkedin: 'https://www.linkedin.com/in/shueny-wang/',
  },
};

/**
 * Pages left over from the starter template (demo docs, sample releases,
 * placeholder guides, waitlist). They stay reachable but are kept out of the
 * sitemap and marked noindex so they don't dilute the portfolio in search.
 */
export const NOINDEX_PATH_PREFIXES = [
  '/landing',
  '/waitlist',
  '/releases',
  '/guides',
  '/docs/documentation',
  '/docs/getting-started',
  '/docs/in-progress',
];

export function isNoindexPath(pathname: string): boolean {
  return NOINDEX_PATH_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export const footerLinks: SidebarNavItem[] = [
  {
    title: 'Portfolio',
    href: '#',
  },
  {
    title: 'Blogger',
    href: '#',
    // items: [
    // 	{title: 'Security', href: '#'},
    // 	{title: 'Customization', href: '#'},
    // 	{title: 'Customers', href: '#'},
    // 	{title: 'Changelog', href: '#'},
    // ],
  },
  // {
  // 	title: 'Docs',
  // 	items: [
  // 		{title: 'Introduction', href: '#'},
  // 		{title: 'Installation', href: '#'},
  // 		{title: 'Components', href: '#'},
  // 		{title: 'Code Blocks', href: '#'},
  // 	],
  // },
];
