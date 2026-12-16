'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { PropertyFilterState } from '@/types/property';
import './PropertyFilters.css';

interface PropertyFiltersProps {
  filters: PropertyFilterState;
  onChange: (next: PropertyFilterState) => void;
  onReset: () => void;
  categories: string[];
  locations: string[];
  propertyTypes: string[];
  bedroomOptions: number[];
  resultCount: number;
  totalCount: number;
}

export default function PropertyFilters({
  filters,
  onChange,
  onReset,
  categories,
  locations,
  propertyTypes,
  bedroomOptions,
  resultCount,
  totalCount,
}: PropertyFiltersProps) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const activeCount = Object.values(filters).filter(Boolean).length;
  const hasActiveFilters = activeCount > 0;

  const updateField = (field: keyof PropertyFilterState, value: string) => {
    onChange({ ...filters, [field]: value });
  };

  return (
    <section className="ep-filters" aria-label="Filter Properties">
      <div className="ep-filters__bar-top">
        <div className="ep-filters__title-wrap">
          <SlidersHorizontal size={15} aria-hidden="true" />
          <span>Refine Curated Portfolio</span>
        </div>

        <button
          type="button"
          className="ep-filters__mobile-toggle"
          onClick={() => setMobileExpanded((prev) => !prev)}
          aria-expanded={mobileExpanded}
          aria-controls="ep-filters-panel"
        >
          <SlidersHorizontal size={15} aria-hidden="true" />
          <span>
            {mobileExpanded ? 'Hide Filters' : 'Filters'}
            {activeCount > 0 ? ` (${activeCount})` : ''}
          </span>
          {mobileExpanded ? (
            <ChevronUp size={15} aria-hidden="true" />
          ) : (
            <ChevronDown size={15} aria-hidden="true" />
          )}
        </button>

        <div className="ep-filters__status">
          <span className="ep-filters__count" aria-live="polite">
            Showing <strong>{resultCount}</strong> of {totalCount} residences
          </span>
          {hasActiveFilters && (
            <button type="button" onClick={onReset} className="ep-filters__reset">
              <RotateCcw size={13} aria-hidden="true" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>
      </div>

      <div
        id="ep-filters-panel"
        className={`ep-filters__grid ${
          mobileExpanded ? 'ep-filters__grid--mobile-open' : ''
        }`}
      >
        <div className="ep-filters__field">
          <label htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(e) => updateField('category', e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="ep-filters__field">
          <label htmlFor="filter-location">Location</label>
          <select
            id="filter-location"
            value={filters.location}
            onChange={(e) => updateField('location', e.target.value)}
          >
            <option value="">All Locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div className="ep-filters__field">
          <label htmlFor="filter-type">Property Type</label>
          <select
            id="filter-type"
            value={filters.propertyType}
            onChange={(e) => updateField('propertyType', e.target.value)}
          >
            <option value="">All Types</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="ep-filters__field">
          <label htmlFor="filter-min-price">Min Price (Cr)</label>
          <input
            id="filter-min-price"
            type="number"
            min="0"
            step="1"
            placeholder="e.g. 12"
            value={filters.minPrice}
            onChange={(e) => updateField('minPrice', e.target.value)}
          />
        </div>

        <div className="ep-filters__field">
          <label htmlFor="filter-max-price">Max Price (Cr)</label>
          <input
            id="filter-max-price"
            type="number"
            min="0"
            step="1"
            placeholder="e.g. 25"
            value={filters.maxPrice}
            onChange={(e) => updateField('maxPrice', e.target.value)}
          />
        </div>

        <div className="ep-filters__field">
          <label htmlFor="filter-bedrooms">Min Bedrooms</label>
          <select
            id="filter-bedrooms"
            value={filters.bedrooms}
            onChange={(e) => updateField('bedrooms', e.target.value)}
          >
            <option value="">Any Bedrooms</option>
            {bedroomOptions.map((beds) => (
              <option key={beds} value={String(beds)}>
                {beds}+ Bedrooms
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
