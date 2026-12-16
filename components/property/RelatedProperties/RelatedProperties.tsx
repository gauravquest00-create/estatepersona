import type { Property } from '@/types/property';
import Container from '@/components/common/Container/Container';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import PropertyCard from '@/components/property/PropertyCard/PropertyCard';
import './RelatedProperties.css';

interface RelatedPropertiesProps {
  properties: Property[];
}

export default function RelatedProperties({ properties }: RelatedPropertiesProps) {
  if (!properties.length) return null;

  return (
    <section className="ep-related" aria-label="Related Properties">
      <Container>
        <SectionHeading
          eyebrow="Further Exploration"
          title="Related Residences"
        />

        <div className="ep-related__grid">
          {properties.map((property, idx) => (
            <PropertyCard
              key={property.id}
              property={property}
              layoutVariant="standard"
              index={idx}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
