'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/ui/Button';
import { ChevronDown, Menu, X, ArrowUpRight, ChevronRight } from 'lucide-react';
import type { ResolvedNavItem } from '@/lib/navLinks';

export interface ServiceNavItem {
  title: string;
  slug: string;
  description: string;
}

export interface HeaderProps {
  brandName: string;
  brandInitials: string;
  phone: string;
  email: string;
  addressLine: string;
  services: ServiceNavItem[];
  navItems: ResolvedNavItem[];
  servicesCountSuffix: string;
  hubBadgeLabel: string;
  hubTitle: string;
  hubDescription: string;
  ctaLabel: string;
  ctaLabelShort: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export function Header({
  brandName,
  brandInitials,
  phone,
  email,
  addressLine,
  services,
  navItems,
  servicesCountSuffix,
  hubBadgeLabel,
  hubTitle,
  hubDescription,
  ctaLabel,
  ctaLabelShort,
  openMenuLabel,
  closeMenuLabel,
}: HeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [servicesOpen, setServicesOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = React.useState(true);
  const dropdownContainerRef = React.useRef<HTMLDivElement>(null);

  const servicesNav = React.useMemo(
    () => [
      { title: hubTitle, href: '/services', description: hubDescription, isHub: true },
      ...services.map(s => ({ title: s.title, href: `/services/${s.slug}`, description: s.description, isHub: false })),
    ],
    [services, hubTitle, hubDescription]
  );

  // "/" only matches exactly; every other path also matches its children so
  // e.g. /blog/some-post still highlights the Blog item.
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  // Close menus on path change
  const [prevPath, setPrevPath] = React.useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setServicesOpen(false);
    setMobileMenuOpen(false);
  }

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lock body scroll when mobile menu open
  React.useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'py-3 bg-surface/95 backdrop-blur-md border-b border-border shadow-lg shadow-black/40'
            : 'py-5 bg-gradient-to-b from-surface/80 to-transparent backdrop-blur-sm'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-tight text-ink group focus:outline-none shrink-0"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white font-black text-sm shadow-md shadow-accent/20 group-hover:scale-105 transition-transform">
              {brandInitials}
            </span>
            <span className="flex items-center gap-1">
              {brandName}
              <span className="h-1.5 w-1.5 rounded-full bg-accent inline-block ml-0.5 animate-pulse" />
            </span>
          </Link>

          {/* Desktop Navigation (visible on lg and above: ≥ 1024px) — order comes from the CMS */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2" aria-label="Main Navigation">
            {navItems.map((item, idx) => {
              if (item.kind === 'services') {
                return (
                  /* Services Dropdown (Wrapped with Hover Bridge + Click Toggle) */
                  <div
                    key={`services-${idx}`}
                    ref={dropdownContainerRef}
                    className="relative group/nav"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setServicesOpen((prev) => !prev);
                      }}
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      className={cn(
                        'flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer',
                        pathname.startsWith('/services') || servicesOpen
                          ? 'text-white bg-white/[0.08]'
                          : 'text-ink-muted hover:text-white hover:bg-white/[0.05]'
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 transition-transform duration-200 text-ink-muted',
                          servicesOpen && 'rotate-180 text-accent'
                        )}
                      />
                    </button>

                    {/* Seamless dropdown with invisible top padding bridge */}
                    <div
                      className={cn(
                        'absolute top-full left-0 pt-2 w-92 z-50 transition-all duration-200',
                        servicesOpen
                          ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                          : 'opacity-0 invisible -translate-y-2 pointer-events-none group-hover/nav:opacity-100 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:pointer-events-auto'
                      )}
                    >
                      <div className="rounded-2xl border border-border bg-surface-raised/98 backdrop-blur-2xl p-2.5 shadow-2xl shadow-black/80 space-y-1">
                        {servicesNav.map((navLink) => (
                          <Link
                            key={navLink.href}
                            href={navLink.href}
                            onClick={() => setServicesOpen(false)}
                            className={cn(
                              'block rounded-xl p-3 transition-all duration-150 group',
                              navLink.isHub
                                ? 'bg-accent/10 border border-accent/25 mb-1.5 hover:bg-accent/20'
                                : 'hover:bg-surface-card hover:border-border/60 border border-transparent',
                              pathname === navLink.href && 'bg-surface-card border-accent/40'
                            )}
                          >
                            <div className="flex items-center justify-between">
                              <span
                                className={cn(
                                  'text-sm font-semibold transition-colors',
                                  navLink.isHub ? 'text-accent' : 'text-ink group-hover:text-accent',
                                  pathname === navLink.href && 'text-accent'
                                )}
                              >
                                {navLink.title}
                              </span>
                              {navLink.isHub ? (
                                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-accent text-white font-mono">
                                  {hubBadgeLabel}
                                </span>
                              ) : (
                                <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle opacity-0 group-hover:opacity-100 group-hover:text-accent transition-all" />
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-ink-muted leading-relaxed line-clamp-1">
                              {navLink.description}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={`${item.href}-${idx}`}
                  href={item.href!}
                  {...(item.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={cn(
                    'px-3.5 py-2 text-sm font-medium rounded-xl transition-all duration-200',
                    isActive(item.href!)
                      ? 'text-white bg-white/[0.08]'
                      : 'text-ink-muted hover:text-white hover:bg-white/[0.05]'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link href="/contact">
              <Button variant="accent" size="sm" className="rounded-xl font-semibold shadow-md whitespace-nowrap">
                {ctaLabel}
              </Button>
            </Link>
          </div>

          {/* Tablet/Mobile Hamburger Toggle (visible on < lg: 1024px) */}
          <div className="flex lg:hidden items-center gap-2.5">
            <Link href="/contact" className="hidden sm:inline-block">
              <Button variant="accent" size="sm" className="text-xs py-1.5 px-3 rounded-lg whitespace-nowrap">
                {ctaLabelShort}
              </Button>
            </Link>

            <button
              type="button"
              id="mobile-menu-toggle-btn"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setMobileMenuOpen(prev => !prev);
              }}
              aria-label={mobileMenuOpen ? closeMenuLabel : openMenuLabel}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-raised text-ink cursor-pointer hover:border-white/30 hover:text-white transition-colors focus:outline-none z-50 select-none"
            >
              {mobileMenuOpen ? <X className="h-5 w-5 pointer-events-none" /> : <Menu className="h-5 w-5 pointer-events-none" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Independent Mobile Overlay (Immune to parent backdrop-filter trapping) */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-overlay"
          className="fixed inset-0 z-[99999] bg-surface/98 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-8 overflow-y-auto"
        >
          {/* Top Bar inside Overlay */}
          <div className="flex items-center justify-between pb-6 border-b border-border/80">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 text-lg font-bold text-ink"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white font-black text-sm shadow-md shadow-accent/20">
                {brandInitials}
              </span>
              <span>{brandName}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label={closeMenuLabel}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-raised text-ink hover:border-white/30 hover:text-white cursor-pointer select-none"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation Links inside Drawer — same CMS order as desktop */}
          <div className="py-6 space-y-3">
            {navItems.map((item, idx) => {
              if (item.kind === 'services') {
                return (
                  /* Mobile Services Accordion */
                  <div key={`services-${idx}`} className="rounded-xl border border-border/60 bg-surface-raised/60 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setMobileServicesExpanded(!mobileServicesExpanded)}
                      className="flex w-full items-center justify-between px-4 py-3.5 text-base font-bold text-ink cursor-pointer hover:text-accent transition-colors select-none"
                    >
                      <span className="flex items-center gap-2">
                        <span>{item.mobileLabel}</span>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-accent text-white font-mono">
                          {services.length} {servicesCountSuffix}
                        </span>
                      </span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 transition-transform duration-200 text-ink-muted',
                          mobileServicesExpanded && 'rotate-180 text-accent'
                        )}
                      />
                    </button>

                    {mobileServicesExpanded && (
                      <div className="px-3 pb-3 space-y-1.5 border-t border-border/40 pt-2 bg-surface-card/40">
                        {servicesNav.map((navLink) => (
                          <Link
                            key={navLink.href}
                            href={navLink.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={cn(
                              'block px-3 py-2.5 text-sm rounded-lg transition-colors',
                              navLink.isHub
                                ? 'bg-accent/15 text-accent font-bold'
                                : pathname === navLink.href
                                ? 'bg-surface-raised text-accent font-semibold'
                                : 'text-ink-muted hover:text-ink hover:bg-surface-raised'
                            )}
                          >
                            <div className="flex items-center justify-between">
                              <span>{navLink.title}</span>
                              {navLink.isHub && (
                                <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-accent text-white">
                                  {hubBadgeLabel}
                                </span>
                              )}
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={`${item.href}-${idx}`}
                  href={item.href!}
                  onClick={() => setMobileMenuOpen(false)}
                  {...(item.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={cn(
                    'flex items-center justify-between px-4 py-3.5 text-base font-bold rounded-xl transition-colors',
                    isActive(item.href!)
                      ? 'bg-accent/15 text-accent border border-accent/30'
                      : 'text-ink hover:bg-surface-raised'
                  )}
                >
                  <span>{item.mobileLabel}</span>
                  <ChevronRight className="h-4 w-4 text-ink-subtle" />
                </Link>
              );
            })}
          </div>

          {/* Bottom Actions inside Drawer */}
          <div className="pt-6 border-t border-border mt-auto space-y-4">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full"
            >
              <Button
                variant="accent"
                size="lg"
                className="w-full justify-center text-sm font-bold shadow-lg shadow-accent/20 whitespace-nowrap"
              >
                {ctaLabel}
              </Button>
            </Link>
            <div className="text-center space-y-1">
              <p className="text-xs font-mono text-ink-muted">
                {phone} · {email}
              </p>
              <p className="text-[10px] text-ink-subtle">
                {addressLine}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
