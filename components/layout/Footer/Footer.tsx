'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Instagram, Linkedin, Mail, Phone, Youtube, X } from 'lucide-react';
import { getNavigationConfig, getSiteConfig } from '@/lib/config';
import Container from '@/components/common/Container/Container';
import './Footer.css';

type LegalModalType = 'privacy' | 'terms' | null;

export default function Footer() {
  const site = getSiteConfig();
  const nav = getNavigationConfig();
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);
  const currentYear = new Date().getFullYear();

  const visibleLinks = nav.primaryLinks.filter((item) => item.visible);

  const renderSocialIcon = (platform: string) => {
    const key = platform.toLowerCase();
    if (key.includes('linkedin')) return <Linkedin size={15} aria-hidden="true" />;
    if (key.includes('instagram')) return <Instagram size={15} aria-hidden="true" />;
    if (key.includes('youtube')) return <Youtube size={15} aria-hidden="true" />;
    return <Mail size={15} aria-hidden="true" />;
  };

  return (
    <footer className="ep-footer">
      <Container>
        <div className="ep-footer__center">
          <Link href="/" className="ep-footer__monogram-wrap" aria-label={`${site.brandName} Home`}>
            <span className="ep-footer__monogram">{site.monogram}</span>
            <span className="ep-footer__wordmark">{site.brandName}</span>
            <span className="ep-footer__slogan">{site.shortSlogan}</span>
          </Link>

          <div className="ep-footer__socials">
            {site.socialLinks.map((social) =>
              social.url && social.url.trim().length > 0 ? (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ep-footer__social-btn"
                  aria-label={social.label}
                >
                  {renderSocialIcon(social.platform)}
                </a>
              ) : (
                <span
                  key={social.platform}
                  className="ep-footer__social-btn ep-footer__social-btn--static"
                  aria-label={social.label}
                  title={social.label}
                >
                  {renderSocialIcon(social.platform)}
                </span>
              )
            )}
            <a href={site.phoneHref} className="ep-footer__social-btn" aria-label="Call Consultant">
              <Phone size={15} aria-hidden="true" />
            </a>
            <a href={`mailto:${site.email}`} className="ep-footer__social-btn" aria-label="Email Consultant">
              <Mail size={15} aria-hidden="true" />
            </a>
          </div>

          <nav className="ep-footer__nav" aria-label="Footer navigation">
            <ul>
              {visibleLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="ep-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {site.features.showDemoNotice && (
            <p className="ep-footer__demo-note">{site.legal.demoDisclaimer}</p>
          )}
        </div>

        <div className="ep-footer__bottom">
          <p className="ep-footer__copyright">
            © {currentYear} {site.legal.copyrightHolder}. All rights reserved.{' '}
            <span className="ep-footer__sep">·</span>{' '}
            {site.legal.designerUrl && site.legal.designerUrl.trim().length > 0 ? (
              <a
                href={site.legal.designerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ep-footer__credit"
              >
                {site.legal.designerCredit}
              </a>
            ) : (
              <span className="ep-footer__credit">{site.legal.designerCredit}</span>
            )}
          </p>

          <div className="ep-footer__legal-links">
            <button
              type="button"
              className="ep-footer__legal-btn"
              onClick={() => setLegalModal('privacy')}
            >
              Privacy Policy
            </button>
            <span className="ep-footer__sep" aria-hidden="true">|</span>
            <button
              type="button"
              className="ep-footer__legal-btn"
              onClick={() => setLegalModal('terms')}
            >
              Terms of Service
            </button>
          </div>
        </div>
      </Container>

      {legalModal && (
        <div
          className="ep-legal-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ep-legal-modal-title"
          onClick={() => setLegalModal(null)}
        >
          <div className="ep-legal-modal__panel" onClick={(e) => e.stopPropagation()}>
            <div className="ep-legal-modal__header">
              <h2 id="ep-legal-modal-title" className="ep-legal-modal__title">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h2>
              <button
                type="button"
                className="ep-legal-modal__close"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal notice"
              >
                <X size={18} />
              </button>
            </div>
            <div className="ep-legal-modal__body">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    {site.brandName} operates as a personal-brand advisory website with no public
                    user accounts or automated third-party data brokerage.
                  </p>
                  <p>
                    When you submit an enquiry via WhatsApp, email, or the consultation form, your
                    details are transmitted directly to the consultant and optionally logged to the
                    configured private Google Sheet solely to respond to your consultation request.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All property details, indicative pricing, areas, achievements, and client
                    testimonials displayed in this concept portfolio are illustrative demonstration
                    content unless replaced with verified advisor records in JSON configuration.
                  </p>
                  <p>
                    Submitting an appointment request initiates a private enquiry and does not
                    constitute a confirmed property reservation or binding brokerage mandate.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
