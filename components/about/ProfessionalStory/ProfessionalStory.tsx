import type { ConsultantProfile } from '@/types/consultant';
import Container from '@/components/common/Container/Container';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import Reveal from '@/components/common/Reveal/Reveal';
import './ProfessionalStory.css';

interface ProfessionalStoryProps {
  consultant: ConsultantProfile;
}

export default function ProfessionalStory({ consultant }: ProfessionalStoryProps) {
  return (
    <section className="ep-prof-story" aria-label="Personal Story and Advisory Philosophy">
      <Container>
        <div className="ep-prof-story__bio-grid">
          <Reveal className="ep-prof-story__bio-left">
            <SectionHeading
              eyebrow="Personal Story"
              title="Why I Work Independently"
            />
          </Reveal>
          <Reveal delay={0.1} className="ep-prof-story__bio-right">
            {consultant.biography.map((paragraph, idx) => (
              <p key={idx} className="ep-prof-story__paragraph">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        <div className="ep-prof-story__pillars-wrap">
          <SectionHeading
            eyebrow="Real Estate Philosophy"
            title={consultant.philosophy.headline}
          />
          <div className="ep-prof-story__pillars">
            {consultant.philosophy.pillars.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.08} className="ep-prof-story__pillar">
                <span className="ep-prof-story__pillar-num">{pillar.number}</span>
                <h3 className="ep-prof-story__pillar-title">{pillar.title}</h3>
                <p className="ep-prof-story__pillar-desc">{pillar.description}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="ep-prof-story__timeline-wrap">
          <div className="ep-prof-story__timeline-header">
            <SectionHeading
              eyebrow="Professional Experience"
              title="Advisory Trajectory"
            />
            <span className="demo-tag">Illustrative Demo Timeline</span>
          </div>

          <ol className="ep-prof-story__timeline">
            {consultant.experienceTimeline.map((item, idx) => (
              <Reveal key={item.period} delay={idx * 0.08}>
                <li className="ep-prof-story__timeline-row">
                  <span className="ep-prof-story__period">{item.period}</span>
                  <div className="ep-prof-story__role-block">
                    <h3 className="ep-prof-story__role">{item.role}</h3>
                    <p className="ep-prof-story__focus">{item.focus}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
