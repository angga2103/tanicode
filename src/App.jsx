import React, { useEffect } from 'react';
import { usePathname } from './components/Router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { CommunityPage } from './pages/CommunityPage';
import { AcademyPage } from './pages/AcademyPage';
import { JournalPage } from './pages/JournalPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import {
  getProductBySlug,
  getPostBySlug,
  getSiteSettings,
} from './services/contentRepository';

function resolveRoute(pathname) {
  const settings = getSiteSettings();
  const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (cleanPath === '/') {
    return {
      title: settings.defaultSeoTitle,
      description: settings.defaultSeoDescription,
      element: <HomePage />,
    };
  }
  if (cleanPath === '/produk') {
    return {
      title: 'Katalog Produk — Tani Code',
      description: 'Katalog produk dan perangkat lunak operasional terkurasi dari Tani Code.',
      element: <ProductsPage />,
    };
  }
  if (cleanPath.startsWith('/produk/')) {
    const slug = cleanPath.slice('/produk/'.length);
    const matched = getProductBySlug(slug);
    return {
      title: matched
        ? matched.seoTitle || `${matched.name} — Tani Code`
        : 'Produk Tidak Ditemukan — Tani Code',
      description: matched
        ? matched.seoDescription || matched.shortDescription
        : settings.defaultSeoDescription,
      element: <ProductDetailPage slug={slug} />,
    };
  }
  if (cleanPath === '/layanan') {
    return {
      title: 'Layanan Studio — Tani Code',
      description: 'Layanan pengembangan aplikasi operasional, digitalisasi alur kerja, dan pendampingan teknis.',
      element: <ServicesPage />,
    };
  }
  if (cleanPath === '/komunitas') {
    return {
      title: 'Komunitas — Tani Code',
      description: 'Ruang berbagi, diskusi teknis, dan kolaborasi terbuka Tani Code.',
      element: <CommunityPage />,
    };
  }
  if (cleanPath === '/akademi') {
    return {
      title: 'Akademi Praktik — Tani Code',
      description: 'Jalur belajar pemrograman dan rekayasa perangkat lunak berbasis praktik lapangan.',
      element: <AcademyPage />,
    };
  }
  if (cleanPath === '/jurnal') {
    return {
      title: 'Jurnal Lapangan — Tani Code',
      description: 'Catatan produk, praktik rekayasa, dan refleksi studio dari Tani Code.',
      element: <JournalPage />,
    };
  }
  if (cleanPath.startsWith('/jurnal/')) {
    const slug = cleanPath.slice('/jurnal/'.length);
    const matched = getPostBySlug(slug);
    return {
      title: matched
        ? matched.seoTitle || `${matched.title} — Jurnal Tani Code`
        : 'Artikel Tidak Ditemukan — Tani Code',
      description: matched
        ? matched.seoDescription || matched.summary
        : settings.defaultSeoDescription,
      element: <JournalPage initialSlug={slug} />,
    };
  }
  if (cleanPath === '/tentang') {
    return {
      title: 'Tentang Tani Code — Membumi di Akar, Jelas di Kode',
      description: 'Cerita, akar filosofi, dan lima karakter kerja Tani Code.',
      element: <AboutPage />,
    };
  }
  if (cleanPath === '/kontak') {
    return {
      title: 'Kontak — Tani Code',
      description: 'Hubungi Tani Code untuk diskusi produk, layanan, akademi, atau kolaborasi.',
      element: <ContactPage />,
    };
  }
  return {
    title: 'Halaman Tidak Ditemukan — Tani Code',
    description: settings.defaultSeoDescription,
    element: <NotFoundPage />,
  };
}

export default function App() {
  const pathname = usePathname();
  const { title, description, element } = resolveRoute(pathname);

  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>
      <Header pathname={pathname} />
      <main id="main-content">{element}</main>
      <Footer />
    </>
  );
}
