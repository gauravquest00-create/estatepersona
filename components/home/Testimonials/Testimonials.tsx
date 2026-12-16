'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Testimonial } from '@/types/testimonial';
import { getSiteConfig } from '@/lib/config';
import Container from '@/components/common/Container/Container';
import './Testimonials.css';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

const FAN_IMAGES = [
  {
    src: '/images/properties/veranda-villa.jpg',
    alt: 'Contemporary courtyard residence at golden hour',
  },
  {
    src: '/images/properties/fairway-sky-residence.jpg',
    alt: 'Luxury sky terrace overlooking lush fairways',
  },
  {
    src: '/images/properties/aurelia-penthouse.jpg',
    alt: 'Warm minimalist travertine residence salon',
  },
];

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const site = getSiteConfig();
  const [active, setActive] = useState(0);
  const prefersReduced = useReducedMotion();

  if (!testimonials.length) return null;

  const current = testimonials[active];
  const total = testimonials.length;

  const prev = () => setActive((i) => (i === 0 ? total - 1 : i - 1));
  const next = () => setActive((i) => (i === total - 1 ? 0 : i + 1));

  return (
    <section className="ep-test-home" aria-label="Client Testimonials">
      <Container>
        <div className="ep-test-home__grid">
          <div className="ep-test-home__intro">
            <span className="editorial-label">{site.homepage.testimonialsEyebrow}</span>
            <h2 className="ep-test-home__heading">{site.homepage.testimonialsTitle}</h2>
            <p className="ep-test-home__sub">{site.homepage.testimonialsSubtitle}</p>

            <div className="ep-test-home__controls">
              <button
                type="button"
                onClick={prev}
                className="ep-test-home__arrow"
                aria-label="Previous testimonial"
              >
                <ArrowLeft size={14} strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={next}
                className="ep-test-home__arrow"
                aria-label="Next testimonial"
              >
                <ArrowRight size={14} strokeWidth={1.6} />
              </button>
              <span className="demo-tag">Sample Note</span>
            </div>
          </div>

          <div className="ep-test-home__quote-wrap">
            <div className="ep-test-home__diamond" aria-hidden="true">
              <span>✦</span>
            </div>

            <div className="ep-test-home__quote-box">
              <span className="ep-test-home__glyph" aria-hidden="true">
                &ldquo;
              </span>
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={current.id}
                  className="ep-test-home__blockquote"
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="ep-test-home__text">{current.feedback}</p>
                  <footer className="ep-test-home__author">
                    — <strong>{current.clientName}</strong>, {current.location}
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </div>

          <div className="ep-test-home__fan" aria-hidden="true">
            {FAN_IMAGES.map((img, idx) => (
              <div
                key={img.src}
                className={`ep-test-home__fan-card ep-test-home__fan-card--${idx + 1}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="180px"
                  className="ep-test-home__fan-img"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
