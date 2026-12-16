export interface SocialLink {
  platform: string;
  label: string;
  url: string;
}

export interface HomepageConfig {
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubtitle: string;
  heroPrimaryCtaLabel: string;
  heroSecondaryCtaLabel: string;
  heroImage: string;
  featuredTitle: string;
  featuredSubtitle: string;
  featuredArchImage: string;
  achievementCenterMotto: string;
  soldEyebrow: string;
  soldTitle: string;
  soldSubtitle: string;
  soldCtaLabel: string;
  soldCardNote: string;
  testimonialsEyebrow: string;
  testimonialsTitle: string;
  testimonialsSubtitle: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
  ctaImage: string;
}

export interface SiteConfig {
  brandName: string;
  monogram: string;
  brandWatermark: string;
  websiteUrl: string;
  tagline: string;
  shortSlogan: string;
  logo: string;
  favicon: string;
  consultantDesignation: string;
  phone: string;
  phoneHref: string;
  email: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  officeLocation: string;
  workingHours: string;
  currency: {
    code: string;
    symbol: string;
    locale: string;
  };
  language: string;
  homepage: HomepageConfig;
  socialLinks: SocialLink[];
  features: {
    showAchievements: boolean;
    showSoldPortfolio: boolean;
    showTestimonials: boolean;
    showConsultantStory: boolean;
    showWhatsAppFloating: boolean;
    showDemoNotice: boolean;
  };
  legal: {
    copyrightHolder: string;
    designerCredit: string;
    designerUrl: string;
    demoDisclaimer: string;
  };
}

export interface IntegrationsConfig {
  googleSheets: {
    enabled: boolean;
    webhookUrl: string;
    sheetName: string;
    notes?: string;
  };
}

export interface ThemeConfig {
  palette: {
    ivory: string;
    charcoal: string;
    beige: string;
    bronze: string;
    warmWhite: string;
    mutedText: string;
    charcoalSoft: string;
    borderLight: string;
    borderDark: string;
  };
  typography: {
    serifFamily: string;
    sansFamily: string;
    displayTracking: string;
    labelTracking: string;
  };
  layout: {
    containerMax: string;
    containerNarrow: string;
    sectionSpaceLg: string;
    sectionSpaceMd: string;
    borderWidth: string;
  };
  animation: {
    enabled: boolean;
    duration: number;
    ease: [number, number, number, number];
  };
}

export interface NavItem {
  label: string;
  href: string;
  visible: boolean;
}

export interface NavigationConfig {
  primaryLinks: NavItem[];
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    type: 'whatsapp' | 'link';
    href?: string;
  };
}

export interface SeoConfig {
  defaultTitle: string;
  titleTemplate: string;
  description: string;
  websiteUrl: string;
  ogImage: string;
  twitterHandle: string;
  robots: {
    index: boolean;
    follow: boolean;
  };
  keywords: string[];
}

export interface ServiceLocation {
  id: string;
  name: string;
  region: string;
  focus: string;
}
