'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PropertyImage } from '@/types/property';
import './PropertyGallery.css';

interface PropertyGalleryProps {
  images: PropertyImage[];
  title: string;
}

export default function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [active, setActive] = useState(0);

  if (!images.length) return null;

  const prev = () => setActive((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setActive((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="ep-gallery" aria-label={`Photo gallery for ${title}`}>
      <div className="ep-gallery__main">
        <Image
          src={images[active].src}
          alt={images[active].alt}
          fill
          priority
          sizes="(max-width: 960px) 100vw, 75vw"
          className="ep-gallery__main-img"
        />

        {images.length > 1 && (
          <div className="ep-gallery__controls">
            <button
              type="button"
              onClick={prev}
              className="ep-gallery__arrow"
              aria-label="Previous image"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="ep-gallery__counter">
              {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={next}
              className="ep-gallery__arrow"
              aria-label="Next image"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="ep-gallery__thumbs" role="tablist" aria-label="Select property photo">
          {images.map((img, idx) => (
            <button
              key={`${img.src}-${idx}`}
              type="button"
              role="tab"
              aria-selected={idx === active}
              onClick={() => setActive(idx)}
              className={`ep-gallery__thumb ${
                idx === active ? 'ep-gallery__thumb--active' : ''
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="160px"
                className="ep-gallery__thumb-img"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
