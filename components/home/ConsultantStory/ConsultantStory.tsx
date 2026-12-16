import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { ConsultantProfile } from '@/types/consultant';
import Container from '@/components/common/Container/Container';
import Button from '@/components/common/Button/Button';
import Reveal from '@/components/common/Reveal/Reveal';
import './ConsultantStory.css';

interface ConsultantStoryProps {
  consultant: ConsultantProfile;
}

export default function ConsultantStory({ consultant }: ConsultantStoryProps) {
  return (
    <section
      id="consultant-story"
      className="ep-story"
      aria-label="Consultant Story and Philosophy"
    >
      <Container>
        <div className="ep-story__grid">
          <Reveal className="ep-story__portrait-col">
            <div className="ep-story__frame-backdrop" aria-hidden="true" />
            <div className="ep-story__portrait-frame">
              <Image
                src={consultant.portrait}
                alt={consultant.portraitAlt}
                fill
                sizes="(max-width: 960px) 100vw, 40vw"
                className="ep-story__portrait-img"
              />
            </div>
            <div className="ep-story__portrait-note">
              <span className="ep-story__portrait-name">{consultant.name}</span>
              <span className="ep-story__portrait-exp">{consultant.experienceYears}</span>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="ep-story__content">
            <span className="editorial-label">No. 06 — The Consultant</span>
            <h2 className="ep-story__headline">{consultant.philosophy.headline}</h2>
            <p className="ep-story__lead">{consultant.biography[0]}</p>
            <p className="ep-story__body">{consultant.biography[1]}</p>

            <div className="ep-story__specs">
              <h3 className="ep-story__specs-heading">Areas of Specialization</h3>
              <ul className="ep-story__specs-list">
                {consultant.specializations.map((spec) => (
                  <li key={spec.id} className="ep-story__spec-item">
                    <span className="ep-story__spec-title">{spec.title}</span>
                    <span className="ep-story__spec-desc">{spec.description}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ep-story__cta">
              <Button href="/about" variant="primary" size="lg">
                <span>About {consultant.name}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
