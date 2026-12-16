'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Calendar } from 'lucide-react';
import { getNavigationConfig, getSiteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';
import MobileMenu from '@/components/layout/MobileMenu/MobileMenu';
import './Header.css';

export default function Header() {
  const pathname = usePathname();
  const site = getSiteConfig();
  const nav = getNavigationConfig();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleLinks = nav.primaryLinks.filter((item) => item.visible);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isRouteActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={cn(
          'ep-header',
          scrolled && 'ep-header--scrolled',
          mobileOpen && 'ep-header--menu-open'
        )}
      >
        <div className="ep-header__inner">
          <Link href="/" className="ep-header__brand" aria-label={`${site.brandName} Home`}>
            <span className="ep-header__monogram" aria-hidden="true">
              {site.monogram}
            </span>
            <span className="ep-header__brand-name">{site.brandName}</span>
          </Link>

          <nav className="ep-header__nav" aria-label="Primary navigation">
            <ul className="ep-header__nav-list">
              {visibleLinks.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <li key={item.href} className="ep-header__nav-item">
                    <Link
                      href={item.href}
                      className={cn('ep-header__nav-link', active && 'ep-header__nav-link--active')}
                      aria-current={active ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ep-header__actions">
            <Link href={nav.primaryCta.href} className="ep-header__cta">
              <Calendar size={14} strokeWidth={1.6} aria-hidden="true" />
              <span>{nav.primaryCta.label}</span>
              <span className="ep-header__cta-arrow" aria-hidden="true">
                <ArrowRight size={13} strokeWidth={1.75} />
              </span>
            </Link>

            <button
              type="button"
              className={cn('ep-header__burger', mobileOpen && 'ep-header__burger--open')}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="ep-mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <span className="ep-header__burger-line" />
              <span className="ep-header__burger-line" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={visibleLinks}
        currentPath={pathname}
      />
    </>
  );
}
