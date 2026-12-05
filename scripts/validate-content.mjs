import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontMatter } from '../src/utils/frontmatter.js';
import {
  validateProducts,
  validatePosts,
  validateAcademy,
  validateAnnouncements,
} from '../src/utils/contentValidation.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function readMarkdownDir(relDir) {
  const fullDir = path.join(ROOT, relDir);
  if (!fs.existsSync(fullDir)) return [];
  return fs
    .readdirSync(fullDir)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(fullDir, file), 'utf8');
      const { data, body } = parseFrontMatter(raw);
      return { ...data, body, _file: path.join(relDir, file) };
    });
}

function readJsonFile(relPath) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`File JSON wajib tidak ditemukan: ${relPath}`);
  }
  return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
}

function checkNoBinariesInUploads() {
  const errors = [];
  const uploadsDir = path.join(ROOT, 'public', 'uploads');
  if (!fs.existsSync(uploadsDir)) return errors;

  const blocked = /\.(apk|exe|msi|dmg|pkg|deb|rpm|appimage|zip|7z|tar\.gz)$/i;
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (blocked.test(entry.name)) {
        errors.push(
          `File biner tidak boleh disimpan di public/uploads/: ${path.relative(ROOT, full)}. Gunakan GitHub Releases.`
        );
      }
    }
  };
  walk(uploadsDir);
  return errors;
}

const errors = [];

try {
  const products = readMarkdownDir('content/products');
  const posts = readMarkdownDir('content/posts');
  const academy = readMarkdownDir('content/academy');
  const announcements = readMarkdownDir('content/announcements');

  errors.push(...validateProducts(products));
  errors.push(...validatePosts(posts));
  errors.push(...validateAcademy(academy));
  errors.push(...validateAnnouncements(announcements));
  errors.push(...checkNoBinariesInUploads());

  const settings = readJsonFile('data/site-settings.json');
  if (!settings.brandName) errors.push('data/site-settings.json: "brandName" wajib diisi.');
  if (!settings.defaultSeoTitle) errors.push('data/site-settings.json: "defaultSeoTitle" wajib diisi.');

  const nav = readJsonFile('data/navigation.json');
  if (!Array.isArray(nav.primary) || nav.primary.length === 0) {
    errors.push('data/navigation.json: "primary" harus berupa array tautan navigasi.');
  }

  const services = readJsonFile('data/services.json');
  if (!Array.isArray(services.services) || services.services.length === 0) {
    errors.push('data/services.json: "services" harus berisi minimal satu layanan.');
  }

  readJsonFile('content/pages/about.json');
  readJsonFile('content/pages/community.json');

  if (errors.length > 0) {
    console.error('\n[Tani Code Content Validation] Ditemukan kesalahan konten:\n');
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    console.error('');
    process.exit(1);
  }

  console.log(
    `[Tani Code Content Validation] OK — ${products.length} produk, ${posts.length} artikel jurnal, ${academy.length} program akademi, ${announcements.length} pengumuman tervalidasi.`
  );
} catch (err) {
  console.error(`[Tani Code Content Validation] Gagal membaca konten: ${err.message}`);
  process.exit(1);
}
