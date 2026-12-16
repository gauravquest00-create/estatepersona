'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { ChevronDown, ChevronUp, MapPin, RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { SoldProperty } from '@/types/property';
import Reveal from '@/components/common/Reveal/Reveal';
import './SoldPortfolioBrowser.css';

interface SoldPortfolioBrowserProps {
  items: SoldProperty[];
}

export default function SoldPortfolioBrowser({ items }: SoldPortfolioBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map((item) => item.category)))],
    [items]
  );

  const locations = useMemo(
    () => ['All', ...Array.from(new Set(items.map((item) => item.location)))],
    [items]
  );

  const activeCount =
    (selectedCategory !== 'All' ? 1 : 0) + (selectedLocation !== 'All' ? 1 : 0);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (selectedLocation !== 'All' && item.location !== selectedLocation) return false;
      return true;
    });
  }, [items, selectedCategory, selectedLocation]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedLocation('All');
  };

  return (
    <div className="ep-sold-browser">
      <div className="ep-sold-browser__filter-shell">
        <div className="ep-sold-browser__bar-top">
          <div className="ep-sold-browser__title-wrap">
            <SlidersHorizontal size={15} aria-hidden="true" />
            <span>Filter Sold Mandates</span>
          </div>

          <button
            type="button"
            className="ep-sold-browser__mobile-toggle"
            onClick={() => setMobileExpanded((prev) => !prev)}
            aria-expanded={mobileExpanded}
            aria-controls="ep-sold-filters-panel"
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

          <div className="ep-sold-browser__status">
            <span className="ep-sold-browser__count" aria-live="polite">
              Showing <strong>{filtered.length}</strong> of {items.length} mandates
            </span>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="ep-sold-browser__clear-btn"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        <div
          id="ep-sold-filters-panel"
          className={`ep-sold-browser__controls ${
            mobileExpanded ? 'ep-sold-browser__controls--mobile-open' : ''
          }`}
        >
          <div className="ep-sold-browser__pills" role="group" aria-label="Filter by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`ep-sold-browser__pill ${
                  selectedCategory === cat ? 'ep-sold-browser__pill--active' : ''
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="ep-sold-browser__select-wrap">
            <label htmlFor="sold-location-filter">Location</label>
            <select
              id="sold-location-filter"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="ep-sold-browser__empty">
          <p>No sample sold mandates match that combination.</p>
          <button
            type="button"
            className="ep-sold-browser__reset"
            onClick={resetFilters}
          >
            Show All Sold Mandates
          </button>
        </div>
      ) : (
        <div className="ep-sold-browser__list">
          {filtered.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <article
                className={`ep-sold-row ${idx % 2 === 1 ? 'ep-sold-row--reversed' : ''}`}
              >
                <div className="ep-sold-row__media">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 900px) 100vw, 52vw"
                    className="ep-sold-row__img"
                  />
                  <span className="ep-sold-row__stamp">SOLD</span>
                </div>

                <div className="ep-sold-row__content">
                  <div className="ep-sold-row__top-meta">
                    <span className="editorial-label">{item.transactionLabel}</span>
                    <span className="demo-tag">{item.demoLabel}</span>
                  </div>
                  <h2 className="ep-sold-row__title">{item.title}</h2>
                  <p className="ep-sold-row__location">
                    <MapPin size={15} aria-hidden="true" />
                    <span>{item.location}</span>
                  </p>
                  <p className="ep-sold-row__desc">{item.description}</p>

                  <dl className="ep-sold-row__facts">
                    <div>
                      <dt>Property Type</dt>
                      <dd>{item.propertyType}</dd>
                    </div>
                    <div>
                      <dt>Indicative Area</dt>
                      <dd>{item.area}</dd>
                    </div>
                    <div>
                      <dt>Completion</dt>
                      <dd>{item.completionDate}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
