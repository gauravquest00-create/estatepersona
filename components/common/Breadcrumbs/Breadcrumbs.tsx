import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import './Breadcrumbs.css';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  theme?: 'light' | 'dark';
}

export default function Breadcrumbs({ items, theme = 'light' }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={`ep-breadcrumbs ep-breadcrumbs--${theme}`}>
      <ol className="ep-breadcrumbs__list">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="ep-breadcrumbs__item">
              {item.href && !isLast ? (
                <Link href={item.href} className="ep-breadcrumbs__link">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="ep-breadcrumbs__current">
                  {item.label}
                </span>
              )}
              {!isLast && (
                <ChevronRight
                  size={13}
                  className="ep-breadcrumbs__sep"
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
