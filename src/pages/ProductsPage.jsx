import React, { useMemo, useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { Link } from '../components/Router';
import { ContactBand } from '../components/ContactBand';
import {
  getPublishedProducts,
  getProductFilterOptions,
} from '../services/contentRepository';

export function ProductsPage() {
  const products = getPublishedProducts();
  const { categories, platforms } = getProductFilterOptions();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedPlatform, setSelectedPlatform] = useState('Semua');

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchCategory =
        selectedCategory === 'Semua' || product.category === selectedCategory;
      const matchPlatform =
        selectedPlatform === 'Semua' || product.platforms.includes(selectedPlatform);

      if (!matchCategory || !matchPlatform) return false;
      if (!normalized) return true;

      const haystack = [
        product.name,
        product.code,
        product.category,
        product.status,
        product.statusLabel,
        product.pricingLabel,
        product.shortDescription,
        product.targetUsers,
        ...product.platforms,
        ...product.features.map((f) => `${f.title} ${f.detail}`),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [products, query, selectedCategory, selectedPlatform]);

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('Semua');
    setSelectedPlatform('Semua');
  };

  return (
    <>
      <section className="catalog-header">
        <div className="container">
          <div className="catalog-header-top">
            <div>
              <h1>Katalog produk Tani Code</h1>
              <p className="lead-text">
                Solusi digital yang dirancang dari alur kerja nyata. Katalog ini hanya menampilkan
                produk kurasi dengan status pengembangan, platform, dan model biaya yang disampaikan
                apa adanya.
              </p>
            </div>
            <div className="catalog-count" aria-live="polite">
              <span className="mono-tag">
                {filteredProducts.length} dari {products.length} produk ditampilkan
              </span>
            </div>
          </div>

          <div className="catalog-toolbar" role="search" aria-label="Pencarian dan filter produk">
            <label className="search-field">
              <span className="sr-only">Cari produk, platform, atau modul</span>
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama produk, bidang usaha, platform, atau modul..."
              />
            </label>

            <div className="filter-group" role="group" aria-label="Filter kategori produk">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={
                    selectedCategory === category ? 'filter-btn is-active' : 'filter-btn'
                  }
                  aria-pressed={selectedCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {platforms.length > 2 && (
            <div className="platform-filter-row" role="group" aria-label="Filter platform">
              <span className="filter-label">Platform:</span>
              {platforms.map((platform) => (
                <button
                  key={platform}
                  type="button"
                  onClick={() => setSelectedPlatform(platform)}
                  className={
                    selectedPlatform === platform
                      ? 'filter-btn filter-btn-sm is-active'
                      : 'filter-btn filter-btn-sm'
                  }
                  aria-pressed={selectedPlatform === platform}
                >
                  {platform}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          {filteredProducts.length > 0 ? (
            <div className="dossier-list">
              {filteredProducts.map((product) => (
                <article key={product.slug} className="dossier-row">
                  <div className="dossier-meta">
                    <span className="mono-tag">{product.code || product.slug}</span>
                    <span className="dossier-category">{product.category}</span>
                    <div className="badge-stack">
                      <span className={`status-pill status-${product.statusType}`}>
                        {product.statusLabel}
                      </span>
                      <span className="pricing-pill">{product.pricingLabel}</span>
                    </div>
                    {product.platforms.length > 0 && (
                      <span className="platform-inline">
                        {product.platforms.join(' · ')}
                      </span>
                    )}
                  </div>

                  <div className="dossier-body">
                    <h2>
                      <Link to={`/produk/${product.slug}`}>{product.name}</Link>
                    </h2>
                    <p>{product.shortDescription}</p>
                    <p className="dossier-audience">
                      <strong>Target pengguna:</strong> {product.targetUsers}
                    </p>
                    {product.note && <p className="dossier-note">{product.note}</p>}
                  </div>

                  <div className="dossier-action">
                    <ul className="mini-modules">
                      {product.features.map((feat) => (
                        <li key={feat.code || feat.title}>{feat.title}</li>
                      ))}
                    </ul>
                    <Link to={`/produk/${product.slug}`} className="btn btn-amber">
                      Buka detail produk
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>Belum ada produk yang cocok dengan pencarian tersebut.</h2>
              <p>
                Coba gunakan kata kunci lain atau kembalikan filter ke semua kategori dan platform
                untuk melihat seluruh katalog kurasi Tani Code.
              </p>
              <button type="button" onClick={resetFilters} className="btn btn-slate-outline">
                <RotateCcw size={16} aria-hidden="true" />
                Reset pencarian dan filter
              </button>
            </div>
          )}

          <aside className="curation-notice" aria-label="Catatan kurasi katalog">
            <h3>Tentang kurasi katalog awal</h3>
            <p>
              Tani Code hanya memublikasikan produk yang ruang lingkup, kepemilikan, dan arah
              pengembangannya sudah jelas. Katalog ini akan bertumbuh secara bertahap seiring
              kesiapan uji lapangan setiap aplikasi.
            </p>
          </aside>
        </div>
      </section>

      <ContactBand
        title="Ingin berdiskusi tentang salah satu produk di atas?"
        description="Sampaikan kebutuhan operasional usaha atau lembaga Anda. Masukan dari lapangan sangat membantu menentukan prioritas pengembangan."
        ctaLabel="Diskusikan kebutuhan"
      />
    </>
  );
}
