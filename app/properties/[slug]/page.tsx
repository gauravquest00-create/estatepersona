import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BedDouble, Bath, MapPin, Maximize2 } from 'lucide-react';
import { getConsultant } from '@/lib/config';
import {
  getAllProperties,
  getPropertyBySlug,
  getRelatedProperties,
} from '@/lib/properties';
import { createPageMetadata } from '@/lib/seo';
import Container from '@/components/common/Container/Container';
import Breadcrumbs from '@/components/common/Breadcrumbs/Breadcrumbs';
import PropertyGallery from '@/components/property/PropertyGallery/PropertyGallery';
import PropertySpecifications from '@/components/property/PropertySpecifications/PropertySpecifications';
import PropertyEnquiry from '@/components/property/PropertyEnquiry/PropertyEnquiry';
import RelatedProperties from '@/components/property/RelatedProperties/RelatedProperties';
import './page.css';

interface PropertyDetailPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllProperties().map((property) => ({
    slug: property.slug,
  }));
}

export function generateMetadata({ params }: PropertyDetailPageProps): Metadata {
  const property = getPropertyBySlug(params.slug);
  if (!property) {
    return createPageMetadata({
      title: 'Residence Not Found',
      description: 'The requested property listing could not be found.',
    });
  }

  return createPageMetadata({
    title: property.seoTitle || property.title,
    description: property.seoDescription || property.shortDescription,
    path: `/properties/${property.slug}`,
    image: property.images[0]?.src,
  });
}

export default function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const property = getPropertyBySlug(params.slug);

  if (!property) {
    notFound();
  }

  const consultant = getConsultant();
  const related = getRelatedProperties(property, 3);

  return (
    <div className="ep-prop-detail">
      <section className="ep-prop-detail__header">
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Properties', href: '/properties' },
              { label: property.title },
            ]}
          />

          <div className="ep-prop-detail__title-row">
            <div>
              <div className="ep-prop-detail__kicker-row">
                <span className="editorial-label">
                  {property.category} · {property.propertyType}
                </span>
                <span className="demo-tag">{property.demoLabel}</span>
              </div>
              <h1 className="ep-prop-detail__title">{property.title}</h1>
              <p className="ep-prop-detail__location">
                <MapPin size={16} aria-hidden="true" />
                <span>{property.location}</span>
              </p>
            </div>

            <div className="ep-prop-detail__quick-metrics">
              <div>
                <Maximize2 size={15} aria-hidden="true" />
                <span>{property.area}</span>
              </div>
              <div>
                <BedDouble size={15} aria-hidden="true" />
                <span>{property.bedrooms} Bedrooms</span>
              </div>
              <div>
                <Bath size={15} aria-hidden="true" />
                <span>{property.bathrooms} Bathrooms</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="ep-prop-detail__main">
        <Container>
          <div className="ep-prop-detail__grid">
            <div className="ep-prop-detail__content">
              <PropertyGallery images={property.images} title={property.title} />
              <PropertySpecifications property={property} />
            </div>

            <div className="ep-prop-detail__sidebar">
              <PropertyEnquiry property={property} consultant={consultant} />
            </div>
          </div>
        </Container>
      </section>

      <RelatedProperties properties={related} />
    </div>
  );
}
