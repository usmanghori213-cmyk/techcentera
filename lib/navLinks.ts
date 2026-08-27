export interface ResolvedNavLink {
  label: string;
  href: string;
  newTab: boolean;
}

export interface ResolvedNavItem {
  kind: 'link' | 'services';
  label: string;
  mobileLabel: string;
  /** null for the services dropdown, which has no destination of its own. */
  href: string | null;
  newTab: boolean;
}

type RawNavItem = {
  label: string;
  mobileLabel?: string | null;
  itemType: 'link' | 'services';
  linkType?: ('page' | 'custom') | null;
  page?: number | { slug?: string | null } | null;
  url?: string | null;
  openInNewTab?: boolean | null;
};

/**
 * Turns the CMS nav list into render-ready items, preserving the editor's order.
 * Link rows whose target no longer resolves (deleted page, blank URL) are
 * dropped so the menu never renders a link to nowhere.
 */
export function resolveNavItems(items: RawNavItem[] | null | undefined): ResolvedNavItem[] {
  if (!items?.length) return [];

  return items.flatMap((item): ResolvedNavItem[] => {
    const mobileLabel = item.mobileLabel?.trim() || item.label;

    if (item.itemType === 'services') {
      return [{ kind: 'services', label: item.label, mobileLabel, href: null, newTab: false }];
    }

    let href: string | null = null;
    if (item.linkType === 'page') {
      if (item.page && typeof item.page === 'object' && item.page.slug) {
        href = `/${item.page.slug}`;
      }
    } else if (item.url) {
      href = item.url;
    }

    if (!href) return [];
    return [{ kind: 'link', label: item.label, mobileLabel, href, newTab: !!item.openInNewTab }];
  });
}

type RawNavLink = {
  label: string;
  linkType: 'page' | 'custom';
  page?: number | { slug?: string | null } | null;
  url?: string | null;
  openInNewTab?: boolean | null;
};

/**
 * Rows whose target no longer resolves (a deleted Page, or a page relationship
 * that came back as a bare ID because depth was 0) are dropped rather than
 * rendering a link to nowhere.
 */
export function resolveNavLinks(links: RawNavLink[] | null | undefined): ResolvedNavLink[] {
  if (!links?.length) return [];

  return links.flatMap((link) => {
    let href: string | null = null;

    if (link.linkType === 'page') {
      if (link.page && typeof link.page === 'object' && link.page.slug) {
        href = `/${link.page.slug}`;
      }
    } else if (link.url) {
      href = link.url;
    }

    if (!href) return [];
    return [{ label: link.label, href, newTab: !!link.openInNewTab }];
  });
}
