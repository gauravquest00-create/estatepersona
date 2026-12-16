import type { Metadata } from 'next';
import { getTestimonials } from '@/lib/config';
import { createPageMetadata } from '@/lib/seo';
import Container from '@/components/common/Container/Container';
import Breadcrumbs from '@/components/common/Breadcrumbs/Breadcrumbs';
import TestimonialFeature from '@/components/testimonials/TestimonialFeature/TestimonialFeature';
import TestimonialSlider from '@/components/testimonials/TestimonialSlider/TestimonialSlider';
import ContactCTA from '@/components/home/ContactCTA/ContactCTA';
import './page.css';

export const metadata: Metadata = createPageMetadata({
  title: 'Client Testimonials',
  description:
    'Illustrative client reflections demonstrating how EstatePersona presents trust signals for independent luxury real estate consultants.',
  path: '/testimonials',
});

export default function TestimonialsPage() {
  const testimonials = getTestimonials();
  const featured = testimonials.find((t) => t.featured) || testimonials[0];

  return (
    <div className="ep-testimonials-page">
      <section className="ep-testimonials-page__hero">
        <Container>
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Testimonials' }]}
          />
          <div className="ep-testimonials-page__header">
            <div>
              <span className="editorial-label">Client Perspectives</span>
              <h1 className="ep-testimonials-page__title">Words of Trust</h1>
            </div>
            <div className="ep-testimonials-page__right">
              <p className="ep-testimonials-page__subtitle">
                Independent advisory endures on reputation and referrals. Below are sample
                testimonial layouts illustrating how verified client feedback is presented.
              </p>
              <span className="demo-tag">
                Sample Content · Never Misrepresented as Real Client Reviews
              </span>
            </div>
          </div>
        </Container>
      </section>

      {featured && <TestimonialFeature testimonial={featured} />}
      <TestimonialSlider testimonials={testimonials} />
      <ContactCTA
        eyebrow="Begin Your Journey"
        headline="Experience Personal Real Estate Counsel."
      />
    </div>
  );
}
