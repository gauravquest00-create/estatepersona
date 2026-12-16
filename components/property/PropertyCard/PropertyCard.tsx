import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BedDouble, MapPin, Maximize2 } from 'lucide-react';
import type { Property } from '@/types/property';
import { cn } from '@/lib/utils';
import './PropertyCard.css';

interface PropertyCardProps {
  property: Property;
  layoutVariant?: 'wide' | 'tall' | 'standard';
  index?: number;
}

export default function PropertyCard({
  property,
  layoutVariant = 'standard',
  index = 0,
}: PropertyCardProps) {
  return (
    <article className={cn('ep-prop-card', `ep-prop-card--${layoutVariant}`)}>
      <Link href={`/properties/${property.slug}`} className="ep-prop-card__media-link">
        <div className="ep-prop-card__media">
          <Image
            src={property.images[0].src}
            alt={property.images[0].alt}
            fill
            sizes="(max-width: 900px) 100vw, 55vw"
            className="ep-prop-card__img"
          />
          <div className="ep-prop-card__badges">
            {property.featured && (
              <span className="ep-prop-card__badge ep-prop-card__badge--featured">
                Featured
              </span>
            )}
            <span className="ep-prop-card__badge">{property.status}</span>
          </div>
          <span className="ep-prop-card__index">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
      </Link>

      <div className="ep-prop-card__body">
        <div className="ep-prop-card__meta-top">
          <span className="ep-prop-card__type">
            {property.category} · {property.propertyType}
          </span>
          <span className="ep-prop-card__price">{property.priceLabel}</span>
        </div>

        <h3 className="ep-prop-card__title">
          <Link href={`/properties/${property.slug}`}>{property.title}</Link>
        </h3>

        <p className="ep-prop-card__location">
          <MapPin size={14} aria-hidden="true" />
          <span>{property.location}</span>
        </p>

        <p className="ep-prop-card__desc">{property.shortDescription}</p>

        <div className="ep-prop-card__footer">
          <div className="ep-prop-card__specs">
            <span>
              <Maximize2 size={13} aria-hidden="true" />
              {property.area}
            </span>
            <span>
              <BedDouble size={13} aria-hidden="true" />
              {property.bedrooms} Beds
            </span>
          </div>

          <Link href={`/properties/${property.slug}`} className="ep-prop-card__cta">
            <span>View Details</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
