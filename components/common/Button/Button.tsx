import Link from 'next/link';
import { cn } from '@/lib/utils';
import './Button.css';

export interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'outline-light' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

export default function Button({
  children,
  href,
  external = false,
  variant = 'primary',
  size = 'md',
  type = 'button',
  onClick,
  className,
  ariaLabel,
  disabled = false,
}: ButtonProps) {
  const classes = cn('ep-btn', `ep-btn--${variant}`, `ep-btn--${size}`, className);

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
