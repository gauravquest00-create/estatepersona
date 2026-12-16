'use client';

import { useMemo, useState } from 'react';
import type { Property, PropertyFilterState } from '@/types/property';
import { filterProperties, getUniquePropertyFilters } from '@/lib/properties';
import PropertyFilters from '@/components/property/PropertyFilters/PropertyFilters';
import PropertyCard from '@/components/property/PropertyCard/PropertyCard';
import Button from '@/components/common/Button/Button';
import Reveal from '@/components/common/Reveal/Reveal';
import './PropertyGrid.css';

interface PropertyGridProps {
  properties: Property[];
}

const INITIAL_FILTERS: PropertyFilterState = {
  category: '',
  location: '',
  propertyType: '',
  minPrice: '',
  maxPrice: '',
  bedrooms: '',
};

export default function PropertyGrid({ properties }: PropertyGridProps) {
  const [filters, setFilters] = useState<PropertyFilterState>(INITIAL_FILTERS);

  const filterOptions = useMemo(() => getUniquePropertyFilters(properties), [properties]);
  const filtered = useMemo(() => filterProperties(properties, filters), [properties, filters]);

  const getLayoutVariant = (property: Property, idx: number) => {
    if (property.aspectRatio === 'portrait') return 'tall' as const;
    if (idx % 3 === 0) return 'wide' as const;
    return 'standard' as const;
  };

  return (
    <div className="ep-prop-browser">
      <PropertyFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(INITIAL_FILTERS)}
        categories={filterOptions.categories}
        locations={filterOptions.locations}
        propertyTypes={filterOptions.propertyTypes}
        bedroomOptions={filterOptions.bedroomOptions}
        resultCount={filtered.length}
        totalCount={properties.length}
      />

      {filtered.length === 0 ? (
        <div className="ep-prop-empty" role="status">
          <span className="editorial-label">No Exact Match</span>
          <h3 className="ep-prop-empty__title">
            No sample residences match your current criteria.
          </h3>
          <p className="ep-prop-empty__desc">
            Reset the filters to view all curated residences, or reach out directly to enquire
            about private off-market mandates tailored to your brief.
          </p>
          <div className="ep-prop-empty__actions">
            <Button onClick={() => setFilters(INITIAL_FILTERS)} variant="primary" size="md">
              Reset All Filters
            </Button>
            <Button href="/contact#appointment" variant="outline" size="md">
              Share Your Private Brief
            </Button>
          </div>
        </div>
      ) : (
        <div className="ep-prop-grid">
          {filtered.map((property, idx) => {
            const variant = getLayoutVariant(property, idx);
            return (
              <Reveal
                key={property.id}
                delay={(idx % 2) * 0.08}
                className={`ep-prop-grid__slot ep-prop-grid__slot--${variant}`}
              >
                <PropertyCard property={property} layoutVariant={variant} index={idx} />
              </Reveal>
            );
          })}
        </div>
      )}
    </div>
  );
}
