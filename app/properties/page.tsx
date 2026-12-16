import type { Metadata } from 'next';
import { getAllProperties } from '@/lib/properties';
import { createPageMetadata } from '@/lib/seo';
import Container from '@/components/common/Container/Container';
import Breadcrumbs from '@/components/common/Breadcrumbs/Breadcrumbs';
import PropertyGrid from '@/components/property/PropertyGrid/PropertyGrid';
import ContactCTA from '@/components/home/ContactCTA/ContactCTA';
import './page.css';

export const metadata: Metadata = createPageMetadata({
  title: 'Curated Properties',
  description:
    'Browse EstatePersona’s curated portfolio of luxury penthouses, courtyard villas, duplexes, and private estates across Gurugram, South Delhi, North Goa, and Alibaug.',
  path: '/properties',
});

export default function PropertiesPage() {
  const properties = getAllProperties();

  return (
    <div className="ep-properties-page">
      <section className="ep-properties-page__hero">
        <Container>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Properties' }]} />
          <div className="ep-properties-page__header">
            <div>
              <span className="editorial-label">Curated Portfolio</span>
              <h1 className="ep-properties-page__title">Available Residences</h1>
            </div>
            <div className="ep-properties-page__header-right">
              <p className="ep-properties-page__subtitle">
                A deliberately focused selection of architectural homes. Filter by category,
                location, typology, or indicative budget to inspect each residence in detail.
              </p>
              <span className="demo-tag">Sample Concept Listings · Indicative Demo Pricing</span>
            </div>
          </div>
        </Container>
      </section>

      <section className="ep-properties-page__body">
        <Container>
          <PropertyGrid properties={properties} />
        </Container>
      </section>

      <ContactCTA
        eyebrow="Off-Market Representation"
        headline="Seeking Something Quietly Held?"
        description="A meaningful share of premier residences are never listed publicly. Share your architectural brief for confidential off-market sourcing."
      />
    </div>
  );
}
