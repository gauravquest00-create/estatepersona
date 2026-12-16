import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { SoldProperty } from '@/types/property';
import { getSiteConfig } from '@/lib/config';
import Container from '@/components/common/Container/Container';
import './SoldPortfolio.css';

interface SoldPortfolioProps {
  items: SoldProperty[];
}

export default function SoldPortfolio({ items }: SoldPortfolioProps) {
  const site = getSiteConfig();
  const stripItems = items.slice(0, 4);
  if (!stripItems.length) return null;

  return (
    <section className="ep-sold-home" aria-label="Sold Portfolio Showcase">
      <Container>
        <div className="ep-sold-home__band">
          <div className="ep-sold-home__copy">
            <span className="editorial-label ep-sold-home__eyebrow">
              {site.homepage.soldEyebrow}
            </span>
            <h2 className="ep-sold-home__heading">{site.homepage.soldTitle}</h2>
            <p className="ep-sold-home__subtitle">{site.homepage.soldSubtitle}</p>

            <Link href="/sold-properties" className="ep-sold-home__cta">
              <span>{site.homepage.soldCtaLabel}</span>
              <span className="ep-sold-home__cta-circle" aria-hidden="true">
                <ArrowRight size={14} strokeWidth={1.6} />
              </span>
            </Link>

            <span className="demo-tag demo-tag--dark ep-sold-home__demo">
              Illustrative Demo Mandates
            </span>
          </div>

          <div className="ep-sold-home__gallery">
            <span className="ep-sold-home__sold-ribbon" aria-hidden="true">
              SOLD
            </span>

            <div className="ep-sold-home__slanted-strip">
              {stripItems.map((item) => (
                <Link
                  key={item.id}
                  href="/sold-properties"
                  className="ep-sold-home__slice"
                  aria-label={`${item.title} — ${item.location} (Sold)`}
                >
                  <div className="ep-sold-home__slice-inner">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 900px) 50vw, 20vw"
                      className="ep-sold-home__slice-img"
                    />
                  </div>
                </Link>
              ))}
            </div>

            <Link href="/sold-properties" className="ep-sold-home__note-card">
              <p>{site.homepage.soldCardNote}</p>
              <span className="ep-sold-home__note-arrow" aria-hidden="true">
                <span className="ep-sold-home__note-line" />
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
