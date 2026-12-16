'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Testimonial } from '@/types/testimonial';
import { formatIndexNumber } from '@/lib/formatters';
import Container from '@/components/common/Container/Container';
import './TestimonialSlider.css';

interface TestimonialSliderProps {
  testimonials: Testimonial[];
}

export default function TestimonialSlider({ testimonials }: TestimonialSliderProps) {
  const [selected, setSelected] = useState(0);

  if (!testimonials.length) return null;

  const prev = () => setSelected((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setSelected((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className="ep-test-collection" aria-label="Client Reflections Archive">
      <Container>
        <div className="ep-test-collection__top">
          <div>
            <span className="editorial-label">Client Ledger</span>
            <h2 className="ep-test-collection__title">Selected Advisory Notes</h2>
          </div>

          <div className="ep-test-collection__controls">
            <button
              type="button"
              onClick={prev}
              className="ep-test-collection__btn"
              aria-label="Highlight previous testimonial"
            >
              <ArrowLeft size={15} />
            </button>
            <span className="ep-test-collection__index">
              {formatIndexNumber(selected)} / {formatIndexNumber(testimonials.length - 1)}
            </span>
            <button
              type="button"
              onClick={next}
              className="ep-test-collection__btn"
              aria-label="Highlight next testimonial"
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="ep-test-collection__list">
          {testimonials.map((item, idx) => (
            <article
              key={item.id}
              onClick={() => setSelected(idx)}
              className={`ep-test-collection__item ${
                idx === selected ? 'ep-test-collection__item--active' : ''
              }`}
            >
              <div className="ep-test-collection__item-meta">
                <span className="ep-test-collection__num">{formatIndexNumber(idx)}</span>
                <span className="demo-tag">{item.demoLabel}</span>
              </div>

              <blockquote className="ep-test-collection__quote">
                &ldquo;{item.feedback}&rdquo;
              </blockquote>

              <div className="ep-test-collection__author">
                <strong>{item.clientName}</strong>
                <span>{item.clientRole}</span>
                <span className="ep-test-collection__loc">{item.location}</span>
                {item.propertyReference && (
                  <span className="ep-test-collection__ref">{item.propertyReference}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
