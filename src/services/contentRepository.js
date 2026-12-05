import { parseFrontMatter } from '../utils/frontmatter';
import siteSettingsData from '../../data/site-settings.json';
import navigationData from '../../data/navigation.json';
import servicesData from '../../data/services.json';
import aboutPageData from '../../content/pages/about.json';
import communityPageData from '../../content/pages/community.json';

const rawProductModules = import.meta.glob('/content/products/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const rawPostModules = import.meta.glob('/content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const rawAcademyModules = import.meta.glob('/content/academy/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const rawAnnouncementModules = import.meta.glob('/content/announcements/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function statusToTone(status) {
  switch (status) {
    case 'Live':
      return 'live';
    case 'Beta':
      return 'beta';
    case 'In Development':
      return 'development';
    case 'Concept':
      return 'exploratory';
    default:
      return 'archived';
  }
}

export function formatProductStatusLabel(status) {
  const map = {
    Concept: 'Konsep & eksplorasi',
    'In Development': 'Dalam pengembangan',
    Beta: 'Beta',
    Live: 'Tersedia',
    Archived: 'Diarsipkan',
  };
  return map[status] || status;
}

export function formatPricingLabel(pricingModel) {
  const map = {
    Free: 'Gratis',
    Freemium: 'Freemium',
    Paid: 'Berbayar',
  };
  return map[pricingModel] || pricingModel;
}

export function formatAcademyStatusLabel(status) {
  const map = {
    Planned: 'Disusun bertahap',
    Upcoming: 'Segera dibuka',
    Active: 'Berjalan',
    Completed: 'Selesai',
    Archived: 'Diarsipkan',
  };
  return map[status] || status;
}

function parseCollection(modulesMap) {
  return Object.entries(modulesMap).map(([filePath, raw]) => {
    const { data, body } = parseFrontMatter(raw);
    return {
      ...data,
      body,
      _sourcePath: filePath,
    };
  });
}

const allProducts = parseCollection(rawProductModules)
  .map((item) => ({
    ...item,
    statusType: statusToTone(item.status),
    statusLabel: formatProductStatusLabel(item.status),
    pricingLabel: formatPricingLabel(item.pricingModel),
    platforms: Array.isArray(item.platforms) ? item.platforms : [],
    features: Array.isArray(item.mainFeatures) ? item.mainFeatures : [],
    screenshots: Array.isArray(item.screenshots) ? item.screenshots : [],
    workflowSteps: Array.isArray(item.workflowSteps) ? item.workflowSteps : [],
  }))
  .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

const allPosts = parseCollection(rawPostModules).sort((a, b) =>
  String(b.publicationDate || '').localeCompare(String(a.publicationDate || ''))
);

const allAcademyPrograms = parseCollection(rawAcademyModules).sort(
  (a, b) => (a.order ?? 99) - (b.order ?? 99)
);

const allAnnouncements = parseCollection(rawAnnouncementModules).sort((a, b) =>
  String(b.publicationDate || '').localeCompare(String(a.publicationDate || ''))
);

export function getSiteSettings() {
  return siteSettingsData;
}

export function getNavigation() {
  return navigationData;
}

export function getServicesData() {
  return servicesData;
}

export function getAboutContent() {
  return aboutPageData;
}

export function getCommunityContent() {
  return communityPageData;
}

/**
 * Returns only published, non-archived products for the active public catalog.
 */
export function getPublishedProducts() {
  return allProducts.filter(
    (item) => item.publicationStatus === 'published' && item.status !== 'Archived'
  );
}

export function getFeaturedProducts() {
  const active = getPublishedProducts();
  const featured = active.filter((item) => item.featured);
  return featured.length > 0 ? featured : active;
}

export function getProductBySlug(slug) {
  return (
    allProducts.find(
      (item) => item.slug === slug && item.publicationStatus === 'published'
    ) || null
  );
}

export function getProductFilterOptions() {
  const active = getPublishedProducts();
  const categories = ['Semua', ...Array.from(new Set(active.map((p) => p.category).filter(Boolean)))];
  const platforms = [
    'Semua',
    ...Array.from(new Set(active.flatMap((p) => p.platforms || []).filter(Boolean))),
  ];
  return { categories, platforms };
}

export function getPublishedPosts() {
  return allPosts.filter((post) => post.status === 'published');
}

export function getPostBySlug(slug) {
  return (
    allPosts.find((post) => post.slug === slug && post.status === 'published') || null
  );
}

export function getRelatedPosts(currentPost, limit = 2) {
  if (!currentPost) return [];
  const published = getPublishedPosts().filter((p) => p.slug !== currentPost.slug);
  const sameCategory = published.filter((p) => p.category === currentPost.category);
  const others = published.filter((p) => p.category !== currentPost.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function getPostCategories() {
  const posts = getPublishedPosts();
  return ['Semua', ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean)))];
}

export function getPublishedAcademyPrograms() {
  return allAcademyPrograms.filter(
    (program) => program.publicationStatus === 'published' && program.status !== 'Archived'
  );
}

export function getActiveAnnouncements() {
  const today = new Date().toISOString().slice(0, 10);
  return allAnnouncements.filter((item) => {
    if (item.status !== 'published') return false;
    if (item.expirationDate && item.expirationDate < today) return false;
    return true;
  });
}
