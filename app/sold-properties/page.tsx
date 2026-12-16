import type { Metadata } from 'next';
import { getSoldProperties } from '@/lib/config';
import { createPageMetadata } from '@/lib/seo';
import Container from '@/components/common/Container/Container';
import Breadcrumbs from '@/components/common/Breadcrumbs/Breadcrumbs';
import SoldPortfolioBrowser from '@/components/property/SoldPortfolioBrowser/SoldPortfolioBrowser';
import ContactCTA from '@/components/home/ContactCTA/ContactCTA';
import './page.css';

export const metadata: Metadata = createPageMetadata({
  title: 'Sold Portfolio',
  description:
    'Illustrative record of privately concluded luxury residential acquisitions and seller mandates represented through EstatePersona.',
  path: '/sold-properties',
});

export default function SoldPropertiesPage() {
  const soldItems = getSoldProperties();

  return (
    <div className="ep-sold-page">
      <section className="ep-sold-page__hero">
        <Container>
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Sold Portfolio' }]}
          />
          <div className="ep-sold-page__header">
            <div>
              <span className="editorial-label">Track Record Archive</span>
              <h1 className="ep-sold-page__title">Sold Portfolio</h1>
            </div>
            <div className="ep-sold-page__right">
              <p className="ep-sold-page__subtitle">
                Every completed mandate represents a quiet alignment of architecture, valuation
                clarity, and client discretion.
              </p>
              <span className="demo-tag">
                Illustrative Demo Transactions · Concept Portfolio Data
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="ep-sold-page__body">
        <Container>
          <SoldPortfolioBrowser items={soldItems} />
        </Container>
      </section>

      <ContactCTA
        eyebrow="Discreet Seller Representation"
        headline="Considering Selling a Distinguished Property?"
        description="Discuss confidential valuation positioning and private buyer qualification with zero portal noise."
      />
    </div>
  );
}
