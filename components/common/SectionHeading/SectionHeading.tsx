import { cn } from '@/lib/utils';
import './SectionHeading.css';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'ep-section-heading',
        `ep-section-heading--${align}`,
        `ep-section-heading--${theme}`,
        className
      )}
    >
      {eyebrow && <span className="ep-section-heading__eyebrow">{eyebrow}</span>}
      <h2 className="ep-section-heading__title">{title}</h2>
      {subtitle && <p className="ep-section-heading__subtitle">{subtitle}</p>}
    </div>
  );
}
