import type { Achievement } from '@/types/testimonial';
import { getSiteConfig } from '@/lib/config';
import Container from '@/components/common/Container/Container';
import Reveal from '@/components/common/Reveal/Reveal';
import './AchievementStrip.css';

interface AchievementStripProps {
  achievements: Achievement[];
}

export default function AchievementStrip({ achievements }: AchievementStripProps) {
  const site = getSiteConfig();
  if (achievements.length < 4) return null;

  const leftItems = achievements.slice(0, 2);
  const rightItems = achievements.slice(2, 4);

  return (
    <section className="ep-achievements" aria-label="Illustrative Practice Milestones">
      <Container>
        <div className="ep-achievements__row">
          {leftItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06} className="ep-achievements__stat">
              <p className="ep-achievements__value">{item.value}</p>
              <h3 className="ep-achievements__label">{item.label}</h3>
            </Reveal>
          ))}

          <div className="ep-achievements__emblem" aria-label={site.homepage.achievementCenterMotto}>
            <div className="ep-achievements__arch-ring">
              <span className="ep-achievements__star" aria-hidden="true">
                ✦
              </span>
              <span className="ep-achievements__motto">
                {site.homepage.achievementCenterMotto}
              </span>
            </div>
          </div>

          {rightItems.map((item, idx) => (
            <Reveal key={item.id} delay={(idx + 2) * 0.06} className="ep-achievements__stat">
              <p className="ep-achievements__value">{item.value}</p>
              <h3 className="ep-achievements__label">{item.label}</h3>
            </Reveal>
          ))}
        </div>

        <div className="ep-achievements__disclosure">
          <span className="demo-tag">Illustrative Demo Figures · Customizable via data/achievements.json</span>
        </div>
      </Container>
    </section>
  );
}
