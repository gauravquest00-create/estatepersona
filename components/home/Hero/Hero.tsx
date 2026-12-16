'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Play, X } from 'lucide-react';
import { getConsultant, getSiteConfig } from '@/lib/config';
import Container from '@/components/common/Container/Container';
import './Hero.css';

export default function Hero() {
  const site = getSiteConfig();
  const consultant = getConsultant();
  const prefersReduced = useReducedMotion();
  const [introOpen, setIntroOpen] = useState(false);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section className="ep-hero" aria-label="Introduction">
      <div className="ep-hero__watermark" aria-hidden="true">
        {site.brandWatermark}
      </div>

      {/* Sweeping architectural visual stage on the right */}
      <div className="ep-hero__backdrop-stage" aria-hidden="true">
        <div className="ep-hero__curved-mask">
          <Image
            src={site.homepage.heroImage}
            alt="Contemporary luxury glass and limestone residence glowing at twilight over a tranquil infinity pool"
            fill
            priority
            sizes="(max-width: 980px) 100vw, 62vw"
            className="ep-hero__villa-img"
          />
          <div className="ep-hero__villa-vignette" />
        </div>
      </div>

      <Container className="ep-hero__container">
        <div className="ep-hero__layout">
          <div className="ep-hero__editorial">
            <motion.span
              className="editorial-label ep-hero__eyebrow"
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              {site.homepage.heroEyebrow}
            </motion.span>

            <motion.h1
              className="ep-hero__headline"
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease }}
            >
              <span className="ep-hero__headline-line">{site.homepage.heroTitleLine1}</span>
              <span className="ep-hero__headline-line">{site.homepage.heroTitleLine2}</span>
            </motion.h1>

            <motion.p
              className="ep-hero__subline"
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease }}
            >
              {site.homepage.heroSubtitle}
            </motion.p>

            <motion.div
              className="ep-hero__cta-row"
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease }}
            >
              <Link href="/properties" className="ep-hero__primary-btn">
                <span>{site.homepage.heroPrimaryCtaLabel}</span>
                <span className="ep-hero__btn-circle" aria-hidden="true">
                  <ArrowRight size={14} strokeWidth={1.75} />
                </span>
              </Link>

              <button
                type="button"
                className="ep-hero__intro-btn"
                onClick={() => setIntroOpen(true)}
              >
                <span className="ep-hero__play-circle" aria-hidden="true">
                  <Play size={13} fill="currentColor" strokeWidth={1.5} />
                </span>
                <span>{site.homepage.heroSecondaryCtaLabel}</span>
              </button>
            </motion.div>
          </div>

          <div className="ep-hero__card-col">
            <motion.aside
              className="ep-hero__consultant-card"
              aria-label="Consultant profile summary"
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.34, ease }}
            >
              <div className="ep-hero__portrait-box">
                <Image
                  src={consultant.portrait}
                  alt={consultant.portraitAlt}
                  fill
                  sizes="190px"
                  className="ep-hero__portrait-img"
                />
              </div>

              <div className="ep-hero__card-info">
                <h2 className="ep-hero__card-name">{consultant.name}</h2>
                <p className="ep-hero__card-role">{site.consultantDesignation}</p>
              </div>

              <div className="ep-hero__card-divider" />

              <div className="ep-hero__card-exp">
                <strong>10+ Years</strong>
                <span>Experience</span>
              </div>

              <div className="ep-hero__signature" aria-label={`Signature of ${consultant.name}`}>
                <svg viewBox="0 0 210 52" fill="none" className="ep-hero__signature-svg">
                  <path
                    d="M12 38C18 22 28 10 35 12C41 14 25 28 24 34C23 39 38 25 46 24C52 23 48 34 55 34C62 34 70 18 76 16C80 15 71 34 79 34C87 34 96 24 103 24C108 24 104 33 112 33C122 33 132 14 140 13C146 12 135 35 144 35C153 35 162 23 170 24C178 25 174 33 185 31C192 29 198 25 202 22"
                    stroke="#C4A47C"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M28 43C68 39 124 37 188 39"
                    stroke="rgba(196,164,124,0.45)"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <Link href="/about" className="ep-hero__card-overlay-link" aria-label={`Read full profile of ${consultant.name}`} />
            </motion.aside>
          </div>
        </div>
      </Container>

      {introOpen && (
        <div
          className="ep-intro-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ep-intro-modal-title"
          onClick={() => setIntroOpen(false)}
        >
          <div className="ep-intro-modal__panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ep-intro-modal__close"
              onClick={() => setIntroOpen(false)}
              aria-label="Close introduction"
            >
              <X size={18} />
            </button>
            <div className="ep-intro-modal__grid">
              <div className="ep-intro-modal__photo">
                <Image
                  src={consultant.portrait}
                  alt={consultant.portraitAlt}
                  fill
                  sizes="320px"
                  className="ep-intro-modal__img"
                />
              </div>
              <div className="ep-intro-modal__copy">
                <span className="editorial-label">Personal Introduction</span>
                <h2 id="ep-intro-modal-title">{consultant.name}</h2>
                <p className="ep-intro-modal__lead">{consultant.shortIntroduction}</p>
                <p className="ep-intro-modal__body">{consultant.biography[0]}</p>
                <div className="ep-intro-modal__actions">
                  <Link href="/about" className="ep-hero__primary-btn" onClick={() => setIntroOpen(false)}>
                    <span>Read Full Story</span>
                    <span className="ep-hero__btn-circle" aria-hidden="true">
                      <ArrowRight size={14} />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
