export const VALID_PRODUCT_STATUSES = [
  'Concept',
  'In Development',
  'Beta',
  'Live',
  'Archived',
];

export const VALID_PRICING_MODELS = ['Free', 'Freemium', 'Paid'];

export const VALID_LICENSE_TYPES = [
  'Free to Download',
  'Free for Personal Use',
  'Free for Commercial Use',
  'Open-Source Software',
  'Proprietary Freeware',
  'Commercial License',
];

export const VALID_PLATFORMS = ['Web', 'Android', 'Windows', 'macOS', 'Linux', 'iOS', 'CLI'];

export const VALID_PUBLICATION_STATUSES = ['draft', 'published'];

export const VALID_JOURNAL_CATEGORIES = [
  'Behind the Build',
  'Code in Practice',
  'Product Journal',
  'From the Field',
];

export const VALID_ACADEMY_STATUSES = ['Planned', 'Upcoming', 'Active', 'Completed', 'Archived'];

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VERSION_RE = /^v?\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)?$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SHA256_RE = /^[a-fA-F0-9]{64}$/;
const BLOCKED_BINARY_EXT_RE = /\.(apk|exe|msi|dmg|pkg|deb|rpm|appimage|zip|7z|tar\.gz)$/i;

export function isSafeHttpUrl(value) {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSafeImagePath(value) {
  if (!value) return true;
  if (BLOCKED_BINARY_EXT_RE.test(value)) return false;
  return value.startsWith('/uploads/') || value.startsWith('/');
}

export function validateProducts(items) {
  const errors = [];
  const seenSlugs = new Set();

  for (const item of items) {
    const label = `Product "${item.slug || item._file || 'unknown'}"`;

    if (!item.name || !String(item.name).trim()) {
      errors.push(`${label}: "name" wajib diisi.`);
    }
    if (!item.slug || !SLUG_RE.test(item.slug)) {
      errors.push(`${label}: "slug" wajib berformat kebab-case (huruf kecil, angka, tanda hubung).`);
    } else if (seenSlugs.has(item.slug)) {
      errors.push(`${label}: "slug" duplikat (${item.slug}).`);
    } else {
      seenSlugs.add(item.slug);
    }

    if (!VALID_PRODUCT_STATUSES.includes(item.status)) {
      errors.push(`${label}: "status" tidak valid (${item.status}). Pilihan: ${VALID_PRODUCT_STATUSES.join(', ')}.`);
    }

    if (!VALID_PRICING_MODELS.includes(item.pricingModel)) {
      errors.push(`${label}: "pricingModel" tidak valid (${item.pricingModel}). Pilihan: ${VALID_PRICING_MODELS.join(', ')}.`);
    }

    if (!VALID_PUBLICATION_STATUSES.includes(item.publicationStatus)) {
      errors.push(`${label}: "publicationStatus" harus "draft" atau "published".`);
    }

    const platforms = Array.isArray(item.platforms) ? item.platforms : [];
    if (platforms.length === 0) {
      errors.push(`${label}: minimal satu platform wajib dipilih.`);
    } else {
      for (const p of platforms) {
        if (!VALID_PLATFORMS.includes(p)) {
          errors.push(`${label}: platform tidak valid (${p}).`);
        }
      }
    }

    if (item.licenseType && !VALID_LICENSE_TYPES.includes(item.licenseType)) {
      errors.push(`${label}: "licenseType" tidak valid (${item.licenseType}).`);
    }

    if (item.version && !VERSION_RE.test(item.version)) {
      errors.push(`${label}: format "version" tidak valid (${item.version}), contoh: 1.0.0 atau v1.0.0.`);
    }

    if (item.releaseDate && !DATE_RE.test(item.releaseDate)) {
      errors.push(`${label}: format "releaseDate" harus YYYY-MM-DD.`);
    }

    if (item.sha256 && !SHA256_RE.test(item.sha256)) {
      errors.push(`${label}: "sha256" harus terdiri dari 64 karakter heksadesimal.`);
    }

    for (const urlField of ['documentationUrl', 'demoUrl', 'githubRepoUrl', 'githubReleaseUrl', 'directDownloadUrl']) {
      if (item[urlField] && !isSafeHttpUrl(item[urlField])) {
        errors.push(`${label}: "${urlField}" bukan URL http/https yang valid.`);
      }
    }

    for (const imgField of ['productIcon', 'coverImage']) {
      if (item[imgField] && !isSafeImagePath(item[imgField])) {
        errors.push(`${label}: "${imgField}" harus berupa path gambar lokal di /uploads/... (bukan biner atau tautan luar).`);
      }
    }

    if (Array.isArray(item.screenshots)) {
      for (const shot of item.screenshots) {
        const pathVal = typeof shot === 'string' ? shot : shot?.image;
        if (pathVal && !isSafeImagePath(pathVal)) {
          errors.push(`${label}: screenshot "${pathVal}" harus berupa path gambar lokal di /uploads/...`);
        }
      }
    }

    const hasDownload = Boolean(item.directDownloadUrl || item.githubReleaseUrl);
    if (hasDownload && item.publicationStatus === 'published' && !item.licenseType) {
      errors.push(`${label}: produk yang memiliki tautan unduhan wajib mencantumkan "licenseType" sebelum dipublikasikan.`);
    }
  }

  return errors;
}

export function validatePosts(items) {
  const errors = [];
  const seenSlugs = new Set();

  for (const item of items) {
    const label = `Post "${item.slug || item._file || 'unknown'}"`;

    if (!item.title || !String(item.title).trim()) {
      errors.push(`${label}: "title" wajib diisi.`);
    }
    if (!item.slug || !SLUG_RE.test(item.slug)) {
      errors.push(`${label}: "slug" wajib berformat kebab-case.`);
    } else if (seenSlugs.has(item.slug)) {
      errors.push(`${label}: "slug" duplikat (${item.slug}).`);
    } else {
      seenSlugs.add(item.slug);
    }

    if (!VALID_JOURNAL_CATEGORIES.includes(item.category)) {
      errors.push(`${label}: "category" tidak valid (${item.category}). Pilihan: ${VALID_JOURNAL_CATEGORIES.join(', ')}.`);
    }

    if (!VALID_PUBLICATION_STATUSES.includes(item.status)) {
      errors.push(`${label}: "status" harus "draft" atau "published".`);
    }

    if (!item.publicationDate || !DATE_RE.test(item.publicationDate)) {
      errors.push(`${label}: "publicationDate" wajib berformat YYYY-MM-DD.`);
    }

    if (item.updatedDate && !DATE_RE.test(item.updatedDate)) {
      errors.push(`${label}: "updatedDate" harus berformat YYYY-MM-DD.`);
    }

    if (item.coverImage && !isSafeImagePath(item.coverImage)) {
      errors.push(`${label}: "coverImage" harus berupa path gambar lokal di /uploads/...`);
    }
  }

  return errors;
}

export function validateAcademy(items) {
  const errors = [];
  const seenSlugs = new Set();

  for (const item of items) {
    const label = `Academy "${item.slug || item._file || 'unknown'}"`;

    if (!item.programName || !String(item.programName).trim()) {
      errors.push(`${label}: "programName" wajib diisi.`);
    }
    if (!item.slug || !SLUG_RE.test(item.slug)) {
      errors.push(`${label}: "slug" wajib berformat kebab-case.`);
    } else if (seenSlugs.has(item.slug)) {
      errors.push(`${label}: "slug" duplikat (${item.slug}).`);
    } else {
      seenSlugs.add(item.slug);
    }

    if (!VALID_ACADEMY_STATUSES.includes(item.status)) {
      errors.push(`${label}: "status" tidak valid (${item.status}).`);
    }

    if (!VALID_PUBLICATION_STATUSES.includes(item.publicationStatus)) {
      errors.push(`${label}: "publicationStatus" harus "draft" atau "published".`);
    }

    if (item.registrationUrl && !isSafeHttpUrl(item.registrationUrl)) {
      errors.push(`${label}: "registrationUrl" bukan URL http/https yang valid.`);
    }

    if (item.coverImage && !isSafeImagePath(item.coverImage)) {
      errors.push(`${label}: "coverImage" harus berupa path gambar lokal.`);
    }
  }

  return errors;
}

export function validateAnnouncements(items) {
  const errors = [];
  const seenSlugs = new Set();

  for (const item of items) {
    const label = `Announcement "${item.slug || item._file || 'unknown'}"`;

    if (!item.title || !String(item.title).trim()) {
      errors.push(`${label}: "title" wajib diisi.`);
    }
    if (!item.slug || !SLUG_RE.test(item.slug)) {
      errors.push(`${label}: "slug" wajib berformat kebab-case.`);
    } else if (seenSlugs.has(item.slug)) {
      errors.push(`${label}: "slug" duplikat (${item.slug}).`);
    } else {
      seenSlugs.add(item.slug);
    }

    if (!VALID_PUBLICATION_STATUSES.includes(item.status)) {
      errors.push(`${label}: "status" harus "draft" atau "published".`);
    }

    if (!item.publicationDate || !DATE_RE.test(item.publicationDate)) {
      errors.push(`${label}: "publicationDate" wajib berformat YYYY-MM-DD.`);
    }

    if (item.expirationDate && !DATE_RE.test(item.expirationDate)) {
      errors.push(`${label}: "expirationDate" harus berformat YYYY-MM-DD.`);
    }

    if (item.linkUrl && !item.linkUrl.startsWith('/') && !isSafeHttpUrl(item.linkUrl)) {
      errors.push(`${label}: "linkUrl" harus berupa path internal (/...) atau URL http/https yang valid.`);
    }
  }

  return errors;
}
