import { MapPin, ShieldCheck } from 'lucide-react';
import type { ConsultantProfile } from '@/types/consultant';
import type { ServiceLocation } from '@/types/site';
import Container from '@/components/common/Container/Container';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import Reveal from '@/components/common/Reveal/Reveal';
import './Specializations.css';

interface SpecializationsProps {
  consultant: ConsultantProfile;
  locations: ServiceLocation[];
}

export default function Specializations({
  consultant,
  locations,
}: SpecializationsProps) {
  return (
    <section className="ep-specs-sec" aria-label="Specializations, Locations and Credentials">
      <Container>
        <div className="ep-specs-sec__block">
          <SectionHeading
            eyebrow="Advisory Practice"
            title="Areas of Specialization"
          />
          <div className="ep-specs-sec__cards">
            {consultant.specializations.map((spec, idx) => (
              <Reveal key={spec.id} delay={idx * 0.08} className="ep-specs-sec__item">
                <span className="ep-specs-sec__num">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="ep-specs-sec__title">{spec.title}</h3>
                <p className="ep-specs-sec__desc">{spec.description}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="ep-specs-sec__split">
          <Reveal className="ep-specs-sec__locations">
            <span className="editorial-label">Service Locations</span>
            <h2 className="ep-specs-sec__subhead">Primary Advisory Corridors</h2>
            <ul className="ep-specs-sec__loc-list">
              {locations.map((loc) => (
                <li key={loc.id} className="ep-specs-sec__loc-item">
                  <div className="ep-specs-sec__loc-head">
                    <MapPin size={15} className="ep-specs-sec__icon" aria-hidden="true" />
                    <strong>{loc.name}</strong>
                    <span>{loc.region}</span>
                  </div>
                  <p>{loc.focus}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="ep-specs-sec__credentials">
            <span className="editorial-label">Credentials & Governance</span>
            <h2 className="ep-specs-sec__subhead">Illustrative Practice Records</h2>
            <p className="ep-specs-sec__cred-note">
              Concept portfolio placeholders below demonstrate where verified RERA registration
              and professional credentials appear for a live independent advisor.
            </p>
            <ul className="ep-specs-sec__cred-list">
              {consultant.credentials.map((cred) => (
                <li key={cred.title} className="ep-specs-sec__cred-item">
                  <ShieldCheck size={16} className="ep-specs-sec__icon" aria-hidden="true" />
                  <div>
                    <h3>{cred.title}</h3>
                    <p>{cred.issuer}</p>
                    <span>{cred.year}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
