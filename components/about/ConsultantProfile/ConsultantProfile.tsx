import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { ConsultantProfile as ConsultantProfileType } from '@/types/consultant';
import Container from '@/components/common/Container/Container';
import Breadcrumbs from '@/components/common/Breadcrumbs/Breadcrumbs';
import Button from '@/components/common/Button/Button';
import WhatsAppButton from '@/components/common/WhatsAppButton/WhatsAppButton';
import Reveal from '@/components/common/Reveal/Reveal';
import './ConsultantProfile.css';

interface ConsultantProfileProps {
  consultant: ConsultantProfileType;
}

export default function ConsultantProfile({ consultant }: ConsultantProfileProps) {
  return (
    <section className="ep-about-hero" aria-label="Consultant Editorial Profile">
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />

        <div className="ep-about-hero__grid">
          <Reveal className="ep-about-hero__editorial">
            <div className="ep-about-hero__top-meta">
              <span className="editorial-label">Editorial Profile</span>
              <span className="demo-tag">{consultant.demoLabel}</span>
            </div>

            <h1 className="ep-about-hero__name">{consultant.name}</h1>
            <p className="ep-about-hero__designation">
              {consultant.designation} — {consultant.subDesignation}
            </p>
            <p className="ep-about-hero__intro">{consultant.shortIntroduction}</p>

            <blockquote className="ep-about-hero__quote">
              &ldquo;{consultant.heroCardQuote}&rdquo;
            </blockquote>

            <div className="ep-about-hero__actions">
              <Button href="/contact#appointment" variant="primary" size="md">
                <span>Schedule a Consultation</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
              <WhatsAppButton label="Direct WhatsApp" variant="bronze" />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="ep-about-hero__visual">
            <div className="ep-about-hero__arch">
              <Image
                src={consultant.portrait}
                alt={consultant.portraitAlt}
                fill
                priority
                sizes="(max-width: 960px) 100vw, 42vw"
                className="ep-about-hero__img"
              />
            </div>
            <div className="ep-about-hero__caption">
              <span>Experience</span>
              <strong>{consultant.experienceYears}</strong>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
