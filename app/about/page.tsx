import type { Metadata } from 'next';
import { getBrokerExpertise, getConsultant, getLocations } from '@/lib/config';
import { createPageMetadata } from '@/lib/seo';
import ConsultantProfile from '@/components/about/ConsultantProfile/ConsultantProfile';
import ProfessionalStory from '@/components/about/ProfessionalStory/ProfessionalStory';
import BrokerCoverage from '@/components/common/BrokerCoverage/BrokerCoverage';
import Specializations from '@/components/about/Specializations/Specializations';
import ContactCTA from '@/components/home/ContactCTA/ContactCTA';
import './page.css';

export const metadata: Metadata = createPageMetadata({
  title: 'About Rahul Mehta',
  description:
    'Editorial profile, operating locations, property types, builder mandates, and real estate philosophy of independent luxury real estate consultant Rahul Mehta.',
  path: '/about',
});

export default function AboutPage() {
  const consultant = getConsultant();
  const brokerExpertise = getBrokerExpertise();
  const locations = getLocations();

  return (
    <div className="ep-about-page">
      <ConsultantProfile consultant={consultant} />
      <BrokerCoverage expertise={brokerExpertise} variant="about" />
      <ProfessionalStory consultant={consultant} />
      <Specializations consultant={consultant} locations={locations} />
      <ContactCTA
        eyebrow="Work Directly With Me"
        headline="Considering a Private Acquisition or Sale?"
      />
    </div>
  );
}
