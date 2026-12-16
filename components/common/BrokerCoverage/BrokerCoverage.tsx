'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Building2, Compass, Layers } from 'lucide-react';
import type { BrokerExpertise } from '@/types/consultant';
import Container from '@/components/common/Container/Container';
import Reveal from '@/components/common/Reveal/Reveal';
import './BrokerCoverage.css';

interface BrokerCoverageProps {
  expertise: BrokerExpertise;
  variant?: 'home' | 'about';
}

type CoverageTab = 'all' | 'locations' | 'properties' | 'builders';

export default function BrokerCoverage({
  expertise,
  variant = 'home',
}: BrokerCoverageProps) {
  const [activeTab, setActiveTab] = useState<CoverageTab>('all');

  const showLocations = activeTab === 'all' || activeTab === 'locations';
  const showProperties = activeTab === 'all' || activeTab === 'properties';
  const showBuilders = activeTab === 'all' || activeTab === 'builders';

  return (
    <section
      id="broker-coverage"
      className={`ep-coverage ep-coverage--${variant}`}
      aria-label="Broker Locations, Property Types and Builder Projects"
    >
      <Container>
        <div className="ep-coverage__masthead">
          <div className="ep-coverage__masthead-left">
            <span className="editorial-label">{expertise.sectionEyebrow}</span>
            <h2 className="ep-coverage__title">{expertise.sectionTitle}</h2>
          </div>

          <div className="ep-coverage__masthead-right">
            <p className="ep-coverage__subtitle">{expertise.sectionSubtitle}</p>
            <div className="ep-coverage__nav-row">
              <div className="ep-coverage__tabs" role="tablist" aria-label="Filter broker coverage">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'all'}
                  onClick={() => setActiveTab('all')}
                  className={`ep-coverage__tab ${activeTab === 'all' ? 'ep-coverage__tab--active' : ''}`}
                >
                  All Mandates
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'locations'}
                  onClick={() => setActiveTab('locations')}
                  className={`ep-coverage__tab ${
                    activeTab === 'locations' ? 'ep-coverage__tab--active' : ''
                  }`}
                >
                  01 Locations
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'properties'}
                  onClick={() => setActiveTab('properties')}
                  className={`ep-coverage__tab ${
                    activeTab === 'properties' ? 'ep-coverage__tab--active' : ''
                  }`}
                >
                  02 Typologies
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'builders'}
                  onClick={() => setActiveTab('builders')}
                  className={`ep-coverage__tab ${
                    activeTab === 'builders' ? 'ep-coverage__tab--active' : ''
                  }`}
                >
                  03 Builders
                </button>
              </div>
              <span className="demo-tag">{expertise.demoLabel}</span>
            </div>
          </div>
        </div>

        <div className="ep-coverage__atelier">
          {/* 01 — OPERATING LOCATIONS: Asymmetric Charcoal Anchor + Numbered Editorial Ledger */}
          {showLocations && (
            <Reveal className="ep-coverage__corridor-band">
              <aside className="ep-coverage__corridor-anchor">
                <span className="ep-coverage__chapter-num">01</span>
                <div className="ep-coverage__anchor-meta">
                  <span className="ep-coverage__anchor-eyebrow">
                    <Compass size={14} aria-hidden="true" />
                    Operating Corridors
                  </span>
                  <h3>Active Markets</h3>
                  <p>
                    Focused hyper-local representation across prime residential enclaves and
                    coastal villa markets.
                  </p>
                </div>
                <span className="ep-coverage__anchor-count">
                  {String(expertise.primaryLocations.length).padStart(2, '0')} Corridors
                </span>
              </aside>

              <div className="ep-coverage__corridor-ledger">
                {expertise.primaryLocations.map((loc, idx) => (
                  <article key={loc.id} className="ep-coverage__ledger-item">
                    <span className="ep-coverage__ledger-idx">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="ep-coverage__ledger-body">
                      <div className="ep-coverage__ledger-head">
                        <h4>{loc.name}</h4>
                        <span className="ep-coverage__ledger-city">{loc.city}</span>
                      </div>
                      <p>{loc.specialty}</p>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          )}

          {/* 02 — PROPERTY TYPES: Open Architectural Lookbook Columns */}
          {showProperties && (
            <Reveal delay={0.05} className="ep-coverage__typology-band">
              <div className="ep-coverage__band-head">
                <div className="ep-coverage__band-title-wrap">
                  <span className="ep-coverage__chapter-num ep-coverage__chapter-num--dark">
                    02
                  </span>
                  <div>
                    <span className="ep-coverage__band-eyebrow">
                      <Layers size={14} aria-hidden="true" />
                      Asset Classes
                    </span>
                    <h3>Property Types We Deal In</h3>
                  </div>
                </div>
                <p className="ep-coverage__band-note">
                  Curated mandates for end-use families, NRIs, and private capital.
                </p>
              </div>

              <div className="ep-coverage__typology-grid">
                {expertise.propertyTypesDealt.map((type, idx) => (
                  <article key={type.id} className="ep-coverage__typology-col">
                    <div className="ep-coverage__typology-meta">
                      <span className="ep-coverage__typology-idx">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="ep-coverage__typology-tag">{type.tag}</span>
                    </div>
                    <h4>{type.name}</h4>
                    <p>{type.description}</p>
                  </article>
                ))}
              </div>
            </Reveal>
          )}

          {/* 03 — BUILDER MANDATES: Dark Immersive Architectural Gallery */}
          {showBuilders && (
            <Reveal delay={0.09} className="ep-coverage__builder-gallery">
              <div className="ep-coverage__builder-head">
                <div className="ep-coverage__builder-head-left">
                  <span className="ep-coverage__chapter-num ep-coverage__chapter-num--bronze">
                    03
                  </span>
                  <div>
                    <span className="ep-coverage__builder-eyebrow">
                      <Building2 size={14} aria-hidden="true" />
                      Developer Ecosystems
                    </span>
                    <h3>Builder &amp; Project Mandates</h3>
                  </div>
                </div>
                <p className="ep-coverage__builder-sub">
                  Selected marquee developers and signature residential addresses actively advised.
                </p>
              </div>

              <div className="ep-coverage__builder-matrix">
                {expertise.builderProjects.map((builder, idx) => (
                  <article key={builder.id} className="ep-coverage__builder-cell">
                    <div className="ep-coverage__builder-cell-top">
                      <span className="ep-coverage__builder-idx">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="ep-coverage__builder-market">{builder.microMarket}</span>
                    </div>

                    <h4 className="ep-coverage__builder-name">{builder.builderName}</h4>
                    <span className="ep-coverage__builder-seg">{builder.segment}</span>

                    <ul className="ep-coverage__builder-projects">
                      {builder.notableProjects.map((project) => (
                        <li key={project}>{project}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div className="ep-coverage__gallery-foot">
                <p>
                  Seeking unlisted developer inventory or resale access in any of these addresses?
                </p>
                <Link href="/contact#appointment" className="ep-coverage__cta">
                  <span>Request Private Inventory</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
