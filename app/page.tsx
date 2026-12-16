import {
  getAchievements,
  getBrokerExpertise,
  getConsultant,
  getSiteConfig,
  getSoldProperties,
  getTestimonials,
} from '@/lib/config';
import { getFeaturedProperties } from '@/lib/properties';
import Hero from '@/components/home/Hero/Hero';
import FeaturedProperties from '@/components/home/FeaturedProperties/FeaturedProperties';
import AchievementStrip from '@/components/home/AchievementStrip/AchievementStrip';
import BrokerCoverage from '@/components/common/BrokerCoverage/BrokerCoverage';
import SoldPortfolio from '@/components/home/SoldPortfolio/SoldPortfolio';
import Testimonials from '@/components/home/Testimonials/Testimonials';
import ConsultantStory from '@/components/home/ConsultantStory/ConsultantStory';
import ContactCTA from '@/components/home/ContactCTA/ContactCTA';
import './page.css';

export default function HomePage() {
  const site = getSiteConfig();
  const consultant = getConsultant();
  const brokerExpertise = getBrokerExpertise();
  const featuredProperties = getFeaturedProperties();
  const achievements = getAchievements();
  const soldProperties = getSoldProperties();
  const testimonials = getTestimonials();

  return (
    <div className="ep-home-page">
      <Hero />
      <FeaturedProperties properties={featuredProperties} />
      {site.features.showAchievements && (
        <AchievementStrip achievements={achievements} />
      )}
      <BrokerCoverage expertise={brokerExpertise} variant="home" />
      {site.features.showSoldPortfolio && (
        <SoldPortfolio items={soldProperties} />
      )}
      {site.features.showTestimonials && (
        <Testimonials testimonials={testimonials} />
      )}
      {site.features.showConsultantStory && (
        <ConsultantStory consultant={consultant} />
      )}
      <ContactCTA />
    </div>
  );
}
