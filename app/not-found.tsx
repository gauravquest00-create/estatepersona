import { ArrowLeft } from 'lucide-react';
import Container from '@/components/common/Container/Container';
import Button from '@/components/common/Button/Button';
import './not-found.css';

export default function NotFound() {
  return (
    <section className="ep-not-found" aria-label="Page Not Found">
      <Container size="narrow">
        <div className="ep-not-found__inner">
          <span className="editorial-label">Error 404</span>
          <h1 className="ep-not-found__title">Residence or Page Not Found</h1>
          <p className="ep-not-found__desc">
            The listing or page you requested may have been privately concluded or moved.
            Explore the active curated portfolio or return to the homepage.
          </p>
          <div className="ep-not-found__actions">
            <Button href="/" variant="primary" size="md">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Return Home</span>
            </Button>
            <Button href="/properties" variant="outline" size="md">
              <span>Browse Properties</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
