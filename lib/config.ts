import siteConfigRaw from '@/config/site.config.json';
import themeConfigRaw from '@/config/theme.config.json';
import navigationConfigRaw from '@/config/navigation.config.json';
import seoConfigRaw from '@/config/seo.config.json';
import integrationsConfigRaw from '@/config/integrations.config.json';
import consultantRaw from '@/data/consultant.json';
import brokerExpertiseRaw from '@/data/broker-expertise.json';
import achievementsRaw from '@/data/achievements.json';
import testimonialsRaw from '@/data/testimonials.json';
import locationsRaw from '@/data/locations.json';
import soldPropertiesRaw from '@/data/sold-properties.json';

import type {
  SiteConfig,
  ThemeConfig,
  NavigationConfig,
  SeoConfig,
  IntegrationsConfig,
  ServiceLocation,
} from '@/types/site';
import type { BrokerExpertise, ConsultantProfile } from '@/types/consultant';
import type { Achievement, Testimonial } from '@/types/testimonial';
import type { SoldProperty } from '@/types/property';

function assertRequired(value: unknown, keyPath: string): void {
  if (value === undefined || value === null || value === '') {
    throw new Error(`[EstatePersona Config Error] Missing required configuration field: "${keyPath}"`);
  }
}

export function getSiteConfig(): SiteConfig {
  const cfg = siteConfigRaw as SiteConfig;
  assertRequired(cfg.brandName, 'site.config.json -> brandName');
  assertRequired(cfg.websiteUrl, 'site.config.json -> websiteUrl');
  assertRequired(cfg.phone, 'site.config.json -> phone');
  assertRequired(cfg.email, 'site.config.json -> email');
  assertRequired(cfg.whatsappNumber, 'site.config.json -> whatsappNumber');
  return cfg;
}

export function getIntegrationsConfig(): IntegrationsConfig {
  return integrationsConfigRaw as IntegrationsConfig;
}

export function getThemeConfig(): ThemeConfig {
  const cfg = themeConfigRaw as ThemeConfig;
  assertRequired(cfg.palette?.ivory, 'theme.config.json -> palette.ivory');
  assertRequired(cfg.palette?.charcoal, 'theme.config.json -> palette.charcoal');
  return cfg;
}

export function getNavigationConfig(): NavigationConfig {
  const cfg = navigationConfigRaw as NavigationConfig;
  if (!Array.isArray(cfg.primaryLinks) || cfg.primaryLinks.length === 0) {
    throw new Error('[EstatePersona Config Error] navigation.config.json must include primaryLinks.');
  }
  return cfg;
}

export function getSeoConfig(): SeoConfig {
  const cfg = seoConfigRaw as SeoConfig;
  assertRequired(cfg.defaultTitle, 'seo.config.json -> defaultTitle');
  assertRequired(cfg.websiteUrl, 'seo.config.json -> websiteUrl');
  return cfg;
}

export function getConsultant(): ConsultantProfile {
  const profile = consultantRaw as ConsultantProfile;
  assertRequired(profile.name, 'consultant.json -> name');
  assertRequired(profile.designation, 'consultant.json -> designation');
  return profile;
}

export function getBrokerExpertise(): BrokerExpertise {
  const data = brokerExpertiseRaw as BrokerExpertise;
  assertRequired(data.sectionTitle, 'broker-expertise.json -> sectionTitle');
  return data;
}

export function getAchievements(): Achievement[] {
  return achievementsRaw as Achievement[];
}

export function getTestimonials(): Testimonial[] {
  return testimonialsRaw as Testimonial[];
}

export function getLocations(): ServiceLocation[] {
  return locationsRaw as ServiceLocation[];
}

export function getSoldProperties(): SoldProperty[] {
  return soldPropertiesRaw as SoldProperty[];
}

export function getThemeCssVariables(): Record<string, string> {
  const theme = getThemeConfig();
  return {
    '--color-ivory': theme.palette.ivory,
    '--color-charcoal': theme.palette.charcoal,
    '--color-charcoal-soft': theme.palette.charcoalSoft,
    '--color-beige': theme.palette.beige,
    '--color-bronze': theme.palette.bronze,
    '--color-warm-white': theme.palette.warmWhite,
    '--color-muted': theme.palette.mutedText,
    '--border-light': theme.palette.borderLight,
    '--border-dark': theme.palette.borderDark,
    '--container-max': theme.layout.containerMax,
    '--container-narrow': theme.layout.containerNarrow,
    '--section-space-lg': theme.layout.sectionSpaceLg,
    '--section-space-md': theme.layout.sectionSpaceMd,
  };
}
