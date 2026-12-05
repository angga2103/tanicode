import React, { useState } from 'react';
import { Check, Copy, Download, ExternalLink, FileCode2, BookOpen } from 'lucide-react';
import { MarkdownContent } from '../utils/markdown';

export function ProductDownloadSection({ product }) {
  const [copiedHash, setCopiedHash] = useState(false);

  const isReleaseStage = product.status === 'Live' || product.status === 'Beta';
  const hasDownloadAsset = isReleaseStage && Boolean(product.directDownloadUrl || product.githubReleaseUrl);
  const hasAnyExternalLink = Boolean(
    hasDownloadAsset || product.githubRepoUrl || product.documentationUrl || product.demoUrl
  );

  const handleCopySha = async () => {
    if (!product.sha256) return;
    try {
      await navigator.clipboard?.writeText(product.sha256);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 2500);
    } catch {
      setCopiedHash(false);
    }
  };

  return (
    <section className="release-section" aria-labelledby="release-section-heading">
      <div className="release-header">
        <div>
          <h2 id="release-section-heading">Rilis, lisensi, dan distribusi</h2>
          <p className="section-lead">
            {hasDownloadAsset
              ? 'Berkas aplikasi didistribusikan melalui GitHub Releases agar versi, catatan perubahan, dan integritas berkas mudah diverifikasi.'
              : 'Produk ini belum memiliki berkas rilis publik. Informasi lisensi dan jalur distribusi ditampilkan secara terbuka sejak tahap pengembangan.'}
          </p>
        </div>
        {product.version && (
          <span className="mono-tag release-version-tag">v{product.version.replace(/^v/, '')}</span>
        )}
      </div>

      <dl className="release-meta-grid">
        <div>
          <dt>Model biaya</dt>
          <dd>{product.pricingLabel}</dd>
        </div>
        <div>
          <dt>Lisensi</dt>
          <dd>{product.licenseType || 'Akan ditetapkan saat rilis'}</dd>
        </div>
        <div>
          <dt>Platform didukung</dt>
          <dd>{product.platforms.length > 0 ? product.platforms.join(', ') : 'Sedang dipetakan'}</dd>
        </div>
        <div>
          <dt>Versi & tanggal rilis</dt>
          <dd>
            {product.version
              ? `${product.version}${product.releaseDate ? ` (${product.releaseDate})` : ''}`
              : 'Belum ada rilis publik'}
          </dd>
        </div>
        {product.fileSize && (
          <div>
            <dt>Ukuran berkas</dt>
            <dd>{product.fileSize}</dd>
          </div>
        )}
      </dl>

      {product.licenseSummary && (
        <p className="release-license-note">{product.licenseSummary}</p>
      )}

      {product.sha256 && hasDownloadAsset && (
        <div className="sha-box">
          <div className="sha-box-head">
            <span className="mono-tag">SHA-256 Checksum</span>
            <button type="button" onClick={handleCopySha} className="copy-mini-btn">
              {copiedHash ? (
                <>
                  <Check size={14} aria-hidden="true" /> Tersalin
                </>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" /> Salin checksum
                </>
              )}
            </button>
          </div>
          <code className="sha-value">{product.sha256}</code>
        </div>
      )}

      {hasAnyExternalLink && (
        <div className="action-row release-actions">
          {hasDownloadAsset && product.directDownloadUrl && (
            <a
              href={product.directDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-amber"
            >
              <Download size={16} aria-hidden="true" />
              Unduh aplikasi
            </a>
          )}
          {hasDownloadAsset && product.githubReleaseUrl && (
            <a
              href={product.githubReleaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-slate-outline"
            >
              <ExternalLink size={16} aria-hidden="true" />
              Halaman GitHub Releases
            </a>
          )}
          {product.documentationUrl && (
            <a
              href={product.documentationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <BookOpen size={16} aria-hidden="true" />
              Dokumentasi
            </a>
          )}
          {product.demoUrl && (
            <a
              href={product.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <ExternalLink size={16} aria-hidden="true" />
              Lihat demo
            </a>
          )}
          {product.githubRepoUrl && (
            <a
              href={product.githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <FileCode2 size={16} aria-hidden="true" />
              Repositori GitHub
            </a>
          )}
        </div>
      )}

      {(product.installationInstructions || product.changelog) && (
        <div className="release-docs-grid">
          {product.installationInstructions && (
            <div className="release-doc-block">
              <h3>Panduan instalasi</h3>
              <MarkdownContent content={product.installationInstructions} />
            </div>
          )}
          {product.changelog && (
            <div className="release-doc-block">
              <h3>Catatan perubahan (Changelog)</h3>
              <MarkdownContent content={product.changelog} />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
