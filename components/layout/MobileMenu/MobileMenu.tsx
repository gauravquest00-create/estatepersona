'use client';

import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { getNavigationConfig, getSiteConfig } from '@/lib/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { NavItem } from '@/types/site';
import { cn } from '@/lib/utils';
import './MobileMenu.css';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavItem[];
  currentPath: string;
}

export default function MobileMenu({
  isOpen,
  onClose,
  links,
  currentPath,
}: MobileMenuProps) {
  const site = getSiteConfig();
  const nav = getNavigationConfig();
  const prefersReduced = useReducedMotion();

  const isRouteActive = (href: string) => {
    if (href === '/') return currentPath === '/';
    return currentPath === href || currentPath.startsWith(`${href}/`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="ep-mobile-menu"
          className="ep-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.35 }}
        >
          <div className="ep-mobile-menu__inner">
            <nav className="ep-mobile-menu__nav" aria-label="Mobile routes">
              <ul className="ep-mobile-menu__list">
                {links.map((item, index) => {
                  const active = isRouteActive(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: prefersReduced ? 0 : 0.06 + index * 0.05,
                        duration: 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          'ep-mobile-menu__link',
                          active && 'ep-mobile-menu__link--active'
                        )}
                      >
                        <span className="ep-mobile-menu__index">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{item.label}</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="ep-mobile-menu__footer">
              <div className="ep-mobile-menu__actions">
                <Link
                  href={nav.primaryCta.href}
                  onClick={onClose}
                  className="ep-mobile-menu__btn ep-mobile-menu__btn--primary"
                >
                  <span>{nav.primaryCta.label}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="ep-mobile-menu__btn ep-mobile-menu__btn--outline"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>{nav.secondaryCta.label}</span>
                </a>
              </div>

              <div className="ep-mobile-menu__meta">
                <a href={site.phoneHref} className="ep-mobile-menu__contact-link">
                  <Phone size={14} aria-hidden="true" />
                  <span>{site.phone}</span>
                </a>
                <p className="ep-mobile-menu__location">{site.officeLocation}</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
