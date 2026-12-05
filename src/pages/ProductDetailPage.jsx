import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from '../components/Router';
import { ProductBlueprint } from '../components/ProductBlueprint';
import { ProductDownloadSection } from '../components/ProductDownloadSection';
import { ContactBand } from '../components/ContactBand';
import { MarkdownContent } from '../utils/markdown';
import {
  getProductBySlug,
  getPublishedProducts,
} from '../services/contentRepository';
import { NotFoundPage } from './NotFoundPage';

export function ProductDetailPage({ slug }) {
  const product = getProductBySlug(slug);

  if (!product) {
    return <NotFoundPage />;
  }

  const otherProducts = getPublishedProducts().filter(
    (item) => item.slug !== product.slug
  );

  return (
    <>
      <section className="spec-header">
        <div className="container">
          <Link to="/produk" className="back-crumb">
            <ArrowLeft size={16} aria-hidden="true" />
            Kembali ke katalog produk
          </Link>

          <div className="spec-title-grid">
            <div>
              <div className="spec-meta-row">
                <span className="mono-tag">{product.code || product.slug}</span>
                <span className="dossier-category">{product.category}</span>
                <span className={`status-pill status-${product.statusType}`}>
                  {product.statusLabel}
                </span>
                <span className="pricing-pill">{product.pricingLabel}</span>
              </div>
              <h1>{product.name}</h1>
              <p className="lead-text">{product.shortDescription}</p>
            </div>
          </div>

          <dl className="spec-summary-strip" aria-label="Ringkasan teknis produk">
            <div>
              <dt>Status</dt>
              <dd>{product.statusLabel}</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>{product.platforms.join(', ') || 'Sedang dipetakan'}</dd>
            </div>
            <div>
              <dt>Lisensi & biaya</dt>
              <dd>
                {product.pricingLabel}
                {product.licenseType ? ` · ${product.licenseType}` : ''}
              </dd>
            </div>
            <div>
              <dt>Rilis saat ini</dt>
              <dd>{product.version || 'Belum ada rilis publik'}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          {product.workflowSteps.length > 0 && <ProductBlueprint product={product} />}

          <div className="spec-body-grid">
            <div className="spec-main">
              <div className="spec-section">
                <h2>Masalah lapangan yang dijawab</h2>
                <MarkdownContent content={product.body} />
              </div>

              {product.features.length > 0 && (
                <div className="spec-section">
                  <h2>Fokus modul dan pengembangan</h2>
                  <ol className="module-spec-list">
                    {product.features.map((feat, idx) => (
                      <li key={feat.code || idx} className="module-spec-item">
                        <span className="mono-tag">{feat.code || `MOD-0${idx + 1}`}</span>
                        <div>
                          <h3>{feat.title}</h3>
                          <p>{feat.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {product.screenshots.length > 0 && (
                <div className="spec-section">
                  <h2>Tangkapan layar aktual</h2>
                  <div className="screenshot-gallery">
                    {product.screenshots.map((shot, idx) => {
                      const src = typeof shot === 'string' ? shot : shot.image;
                      const caption = typeof shot === 'string' ? `${product.name} — tampilan ${idx + 1}` : shot.caption;
                      if (!src) return null;
                      return (
                        <figure key={src + idx} className="screenshot-figure">
                          <img src={src} alt={caption || product.name} loading="lazy" />
                          {caption && <figcaption>{caption}</figcaption>}
                        </figure>
                      );
                    })}
                  </div>
                </div>
              )}

              <ProductDownloadSection product={product} />
            </div>

            <aside className="spec-rail" aria-label="Ringkasan spesifikasi produk">
              <h3>Ringkasan status</h3>
              <dl className="spec-dl">
                <div>
                  <dt>Status saat ini</dt>
                  <dd>{product.statusLabel}</dd>
                </div>
                {product.stage && (
                  <div>
                    <dt>Tahap fokus</dt>
                    <dd>{product.stage}</dd>
                  </div>
                )}
                <div>
                  <dt>Bidang</dt>
                  <dd>{product.category}</dd>
                </div>
                <div>
                  <dt>Platform</dt>
                  <dd>{product.platforms.join(', ') || 'Sedang dipetakan'}</dd>
                </div>
                <div>
                  <dt>Model biaya & lisensi</dt>
                  <dd>
                    {product.pricingLabel}
                    {product.licenseType ? ` (${product.licenseType})` : ''}
                  </dd>
                </div>
                <div>
                  <dt>Target pengguna</dt>
                  <dd>{product.targetUsers}</dd>
                </div>
              </dl>

              {product.note && (
                <div className="spec-rail-note">
                  <strong>Catatan keterbukaan</strong>
                  <p>{product.note}</p>
                </div>
              )}

              <Link to="/kontak" className="btn btn-amber btn-full">
                Diskusikan {product.name}
              </Link>
            </aside>
          </div>

          {otherProducts.length > 0 && (
            <div className="related-strip">
              <h2>Produk lain di katalog</h2>
              <div className="related-list">
                {otherProducts.map((other) => (
                  <Link key={other.slug} to={`/produk/${other.slug}`} className="related-link">
                    <span className="mono-tag">{other.code || other.slug}</span>
                    <strong>{other.name}</strong>
                    <span>{other.statusLabel}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <ContactBand
        title={`Tertarik mengikuti perkembangan ${product.name}?`}
        description="Hubungi kami untuk berbagi kebutuhan lapangan atau mendiskusikan kemungkinan penerapan bertahap."
        ctaLabel="Hubungi Tani Code"
      />
    </>
  );
}
