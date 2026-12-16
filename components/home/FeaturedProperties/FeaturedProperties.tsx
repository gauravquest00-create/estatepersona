'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Property } from '@/types/property';
import { getSiteConfig } from '@/lib/config';
import { formatIndexNumber } from '@/lib/formatters';
import Container from '@/components/common/Container/Container';
import './FeaturedProperties.css';

interface FeaturedPropertiesProps {
  properties: Property[];
}

export default function FeaturedProperties({ properties }: FeaturedPropertiesProps) {
  const site = getSiteConfig();
  const [startIndex, setStartIndex] = useState(0);

  if (!properties.length) return null;

  const total = properties.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const visibleCount = Math.min(3, total);
  const visibleCards = Array.from({ length: visibleCount }, (_, offset) => {
    return properties[(startIndex + offset) % total];
  });

  return (
    <section
      id="featured-properties"
      className="ep-featured"
      aria-label="Featured Properties Gallery"
    >
      <Container>
        <div className="ep-featured__shell">
          <div className="ep-featured__arch-col">
            <div className="ep-featured__arch-outline" aria-hidden="true" />
            <div className="ep-featured__arch-frame">
              <Image
                src={site.homepage.featuredArchImage}
                alt="Luxury double-height architectural residence interior framed through a Roman arch"
                fill
                sizes="(max-width: 1080px) 100vw, 30vw"
                className="ep-featured__arch-img"
              />
            </div>
            <div className="ep-featured__medallion" aria-hidden="true">
              <span>{site.monogram}</span>
            </div>
          </div>

          <div className="ep-featured__content-col">
            <div className="ep-featured__header">
              <div className="ep-featured__heading-block">
                <h2 className="ep-featured__heading">{site.homepage.featuredTitle}</h2>
                <p className="ep-featured__subtitle">{site.homepage.featuredSubtitle}</p>
              </div>

              <div className="ep-featured__nav-wrap">
                <span className="ep-featured__counter" aria-live="polite">
                  <strong>{formatIndexNumber(startIndex)}</strong>
                  <span>/</span>
                  <span>{formatIndexNumber(total - 1)}</span>
                </span>
                <span className="ep-featured__counter-line" aria-hidden="true" />
                <div className="ep-featured__arrows">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="ep-featured__arrow-btn"
                    aria-label="Previous featured property"
                  >
                    <ArrowLeft size={15} strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="ep-featured__arrow-btn"
                    aria-label="Next featured property"
                  >
                    <ArrowRight size={15} strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </div>

            <div className="ep-featured__cards">
              {visibleCards.map((property) => (
                <article key={property.id} className="ep-featured__card">
                  <Link
                    href={`/properties/${property.slug}`}
                    className="ep-featured__card-media"
                  >
                    <Image
                      src={property.images[0].src}
                      alt={property.images[0].alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 22vw"
                      className="ep-featured__card-img"
                    />
                  </Link>

                  <div className="ep-featured__card-body">
                    <div className="ep-featured__card-text">
                      <h3 className="ep-featured__card-title">
                        <Link href={`/properties/${property.slug}`}>{property.title}</Link>
                      </h3>
                      <p className="ep-featured__card-loc">{property.location}</p>
                      <p className="ep-featured__card-price">{property.priceLabel}</p>
                    </div>

                    <Link
                      href={`/properties/${property.slug}`}
                      className="ep-featured__card-go"
                      aria-label={`Inspect ${property.title}`}
                    >
                      <ArrowRight size={14} strokeWidth={1.6} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="ep-featured__bottom-row">
              <span className="demo-tag demo-tag--dark">Illustrative Sample Listings</span>
              <Link href="/properties" className="ep-featured__all-link">
                <span>Explore All Properties</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
