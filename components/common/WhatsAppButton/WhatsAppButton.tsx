'use client';

import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';
import './WhatsAppButton.css';

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  floating?: boolean;
  variant?: 'dark' | 'light' | 'bronze';
  className?: string;
}

export default function WhatsAppButton({
  label = 'Chat on WhatsApp',
  message,
  floating = false,
  variant = 'dark',
  className,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  if (floating) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="ep-wa-floating"
        aria-label="Chat with consultant on WhatsApp"
      >
        <MessageCircle size={20} strokeWidth={1.75} aria-hidden="true" />
        <span className="ep-wa-floating__text">WhatsApp</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn('ep-wa-btn', `ep-wa-btn--${variant}`, className)}
    >
      <MessageCircle size={16} strokeWidth={1.75} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
