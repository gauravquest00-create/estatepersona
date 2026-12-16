import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { getSiteConfig } from '@/lib/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import Container from '@/components/common/Container/Container';
import Reveal from '@/components/common/Reveal/Reveal';
import './ContactCTA.css';

interface ContactCTAProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
}

export default function ContactCTA({
  eyebrow,
  headline,
  description,
}: ContactCTAProps) {
  const site = getSiteConfig();

  return (
    <section className="ep-cta" aria-label="Schedule a Private Consultation">
      <div className="ep-cta__bg" aria-hidden="true">
        <Image
          src={site.homepage.ctaImage}
          alt=""
          fill
          sizes="100vw"
          className="ep-cta__bg-img"
        />
        <div className="ep-cta__scrim" />
      </div>

      <Container className="ep-cta__container">
        <Reveal className="ep-cta__content">
          <span className="editorial-label ep-cta__eyebrow">
            {eyebrow || site.homepage.ctaEyebrow}
          </span>
          <h2 className="ep-cta__headline">{headline || site.homepage.ctaTitle}</h2>
          <p className="ep-cta__desc">{description || site.homepage.ctaSubtitle}</p>
          <div className="ep-cta__actions">
            <Link href="/contact#appointment" className="ep-cta__primary-pill">
              <span>{site.homepage.ctaPrimaryLabel}</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="ep-cta__whatsapp-pill"
            >
              <MessageCircle size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{site.homepage.ctaSecondaryLabel}</span>
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
