import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { getConsultant, getLocations, getSiteConfig } from '@/lib/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { createPageMetadata } from '@/lib/seo';
import Container from '@/components/common/Container/Container';
import Breadcrumbs from '@/components/common/Breadcrumbs/Breadcrumbs';
import AppointmentForm from '@/components/forms/AppointmentForm/AppointmentForm';
import './page.css';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact & Consultation',
  description:
    'Connect directly with independent luxury real estate consultant Rahul Mehta via WhatsApp, email, or a private appointment request.',
  path: '/contact',
});

interface ContactPageProps {
  searchParams?: { property?: string };
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  const site = getSiteConfig();
  const consultant = getConsultant();
  const locations = getLocations();
  const initialProperty =
    typeof searchParams?.property === 'string' ? searchParams.property : '';

  return (
    <div className="ep-contact-page">
      <section className="ep-contact-page__hero">
        <Container>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
          <div className="ep-contact-page__header">
            <div className="ep-contact-page__title-col">
              <span className="editorial-label">Private Advisory Desk</span>
              <h1 className="ep-contact-page__title">
                Direct <em>Consultation</em>
              </h1>
            </div>
            <div className="ep-contact-page__subtitle-col">
              <p className="ep-contact-page__subtitle">
                Whether you are exploring a curated residence, seeking off-market sourcing, or
                preparing a discreet sale, reach out directly to {consultant.name}.
              </p>
              <span className="ep-contact-page__desk-pill">
                <span className="ep-contact-page__desk-dot" aria-hidden="true" />
                One-on-One Principal Advisory · WhatsApp &amp; Email Desk
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="ep-contact-page__body">
        <Container>
          <div className="ep-contact-page__grid">
            <aside className="ep-contact-page__info" aria-label="Direct Contact Details">
              <div className="ep-contact-card">
                <div className="ep-contact-card__profile">
                  <div className="ep-contact-card__avatar">
                    <Image
                      src={consultant.portrait}
                      alt={consultant.portraitAlt}
                      fill
                      sizes="76px"
                      className="ep-contact-card__avatar-img"
                    />
                  </div>
                  <div>
                    <span className="ep-contact-card__eyebrow">Principal Advisor</span>
                    <h2 className="ep-contact-card__name">{consultant.name}</h2>
                    <p className="ep-contact-card__role">{site.consultantDesignation}</p>
                  </div>
                </div>

                <div className="ep-contact-card__actions">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ep-contact-channel ep-contact-channel--highlight"
                  >
                    <span className="ep-contact-channel__icon" aria-hidden="true">
                      <MessageCircle size={15} />
                    </span>
                    <div className="ep-contact-channel__text">
                      <span>WhatsApp Direct</span>
                      <strong>Start Immediate Conversation</strong>
                    </div>
                    <ArrowUpRight size={15} className="ep-contact-channel__arrow" aria-hidden="true" />
                  </a>

                  <a href={`mailto:${site.email}`} className="ep-contact-channel">
                    <span className="ep-contact-channel__icon" aria-hidden="true">
                      <Mail size={15} />
                    </span>
                    <div className="ep-contact-channel__text">
                      <span>Email Advisory</span>
                      <strong>{site.email}</strong>
                    </div>
                    <ArrowUpRight size={15} className="ep-contact-channel__arrow" aria-hidden="true" />
                  </a>
                </div>

                <div className="ep-contact-card__meta">
                  <div className="ep-contact-meta-row">
                    <MapPin size={15} aria-hidden="true" />
                    <span>{consultant.contact.studioAddress}</span>
                  </div>
                  <div className="ep-contact-meta-row">
                    <Clock size={15} aria-hidden="true" />
                    <span>{site.workingHours}</span>
                  </div>
                </div>
              </div>

              <div className="ep-contact-locations">
                <span className="editorial-label">Advisory Coverage</span>
                <h3>Active Corridors</h3>
                <ul>
                  {locations.map((loc, idx) => (
                    <li key={loc.id}>
                      <span className="ep-contact-locations__idx">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <strong>{loc.name}</strong>
                      <span className="ep-contact-locations__region">{loc.region}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="ep-contact-page__form-col">
              <AppointmentForm initialProperty={initialProperty} />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
