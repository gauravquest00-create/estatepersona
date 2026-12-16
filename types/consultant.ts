export interface PhilosophyPillar {
  number: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  focus: string;
}

export interface Specialization {
  id: string;
  title: string;
  description: string;
}

export interface Credential {
  title: string;
  issuer: string;
  year: string;
}

export interface ConsultantProfile {
  name: string;
  firstName: string;
  designation: string;
  subDesignation: string;
  demoLabel: string;
  portrait: string;
  portraitAlt: string;
  shortIntroduction: string;
  heroCardQuote: string;
  experienceYears: string;
  biography: string[];
  philosophy: {
    headline: string;
    pillars: PhilosophyPillar[];
  };
  experienceTimeline: ExperienceItem[];
  specializations: Specialization[];
  serviceLocations: string[];
  credentials: Credential[];
  contact: {
    phone: string;
    email: string;
    whatsapp: string;
    studioAddress: string;
  };
  socialProfiles: {
    platform: string;
    url: string;
  }[];
}

export interface BrokerLocationItem {
  id: string;
  name: string;
  city: string;
  specialty: string;
}

export interface BrokerPropertyTypeItem {
  id: string;
  name: string;
  tag: string;
  description: string;
}

export interface BrokerBuilderItem {
  id: string;
  builderName: string;
  segment: string;
  microMarket: string;
  notableProjects: string[];
}

export interface BrokerExpertise {
  sectionEyebrow: string;
  sectionTitle: string;
  sectionSubtitle: string;
  demoLabel: string;
  primaryLocations: BrokerLocationItem[];
  propertyTypesDealt: BrokerPropertyTypeItem[];
  builderProjects: BrokerBuilderItem[];
}
