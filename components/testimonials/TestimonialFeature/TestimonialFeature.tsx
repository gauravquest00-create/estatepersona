import type { Testimonial } from '@/types/testimonial';
import Container from '@/components/common/Container/Container';
import Reveal from '@/components/common/Reveal/Reveal';
import './TestimonialFeature.css';

interface TestimonialFeatureProps {
  testimonial: Testimonial;
}

export default function TestimonialFeature({ testimonial }: TestimonialFeatureProps) {
  return (
    <section className="ep-test-feature" aria-label="Featured Client Reflection">
      <Container size="narrow">
        <Reveal className="ep-test-feature__frame">
          <div className="ep-test-feature__top">
            <span className="editorial-label">Featured Client Note</span>
            <span className="demo-tag demo-tag--dark">{testimonial.demoLabel}</span>
          </div>

          <blockquote className="ep-test-feature__quote">
            &ldquo;{testimonial.feedback}&rdquo;
          </blockquote>

          <div className="ep-test-feature__footer">
            <div>
              <cite className="ep-test-feature__name">{testimonial.clientName}</cite>
              <p className="ep-test-feature__role">{testimonial.clientRole}</p>
            </div>
            <div className="ep-test-feature__meta">
              <span>{testimonial.location}</span>
              {testimonial.propertyReference && (
                <small>{testimonial.propertyReference}</small>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
