import { getSiteSettings } from './services/contentRepository';

const settings = getSiteSettings();

// Re-export kompatibilitas dari data/site-settings.json (dikelola via Pages CMS).
export const SITE_CONFIG = {
  brandName: settings.brandName,
  positioning: settings.positioning,
  primarySlogan: settings.primarySlogan,
  supportingSlogan: settings.supportingSlogan,
  whatsappNumber: settings.whatsappNumber,
  email: settings.contactEmail,
  location: settings.location,
  socialLinks: settings.socialLinks || {},
  footerDescription: settings.footerDescription,
  defaultSeoTitle: settings.defaultSeoTitle,
  defaultSeoDescription: settings.defaultSeoDescription,
};
