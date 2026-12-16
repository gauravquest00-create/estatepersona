import { Check, MapPin } from 'lucide-react';
import type { Property } from '@/types/property';
import './PropertySpecifications.css';

interface PropertySpecificationsProps {
  property: Property;
}

export default function PropertySpecifications({
  property,
}: PropertySpecificationsProps) {
  return (
    <div className="ep-prop-specs">
      <div className="ep-prop-specs__section">
        <span className="editorial-label">Architectural Narrative</span>
        <h2 className="ep-prop-specs__heading">Residence Overview</h2>
        <div className="ep-prop-specs__prose">
          {property.description.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>

      <div className="ep-prop-specs__section">
        <span className="editorial-label">Key Parameters</span>
        <h2 className="ep-prop-specs__heading">Specifications</h2>
        <dl className="ep-prop-specs__dl">
          {property.specifications.map((spec) => (
            <div key={spec.label} className="ep-prop-specs__row">
              <dt>{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="ep-prop-specs__section">
        <span className="editorial-label">Curated Features</span>
        <h2 className="ep-prop-specs__heading">Amenities & Finishes</h2>
        <ul className="ep-prop-specs__amenities">
          {property.amenities.map((item) => (
            <li key={item}>
              <Check size={15} className="ep-prop-specs__check" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="ep-prop-specs__section">
        <span className="editorial-label">Neighborhood Context</span>
        <h2 className="ep-prop-specs__heading">Location Highlights</h2>
        <ul className="ep-prop-specs__loc-list">
          {property.locationHighlights.map((highlight) => (
            <li key={highlight}>
              <MapPin size={15} className="ep-prop-specs__check" aria-hidden="true" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
