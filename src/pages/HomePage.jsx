import React from 'react';
import { Link } from '../components/Router';
import { LivingSystemDiagram } from '../components/LivingSystemDiagram';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { ContactBand } from '../components/ContactBand';
import {
  getFeaturedProducts,
  getPublishedPosts,
  getSiteSettings,
} from '../services/contentRepository';

export function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const recentNotes = getPublishedPosts().slice(0, 2);
  const settings = getSiteSettings();

  return (
    <>
      <AnnouncementBar />

      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <p className="kicker">
              <span className="kicker-dot" aria-hidden="true" />
              Studio perangkat lunak independen dan komunitas teknologi
            </p>
            <h1 className="hero-display">Teknologi yang membumi, dibangun untuk pekerjaan nyata.</h1>
            <p className="lead-text">
              Tani Code merancang perangkat lunak operasional untuk usaha dan lembaga sehari-hari —
              sambil membuka ruang belajar praktik dan kolaborasi yang jujur.
            </p>
            <div className="action-row">
              <Link to="/produk" className="btn btn-amber">
                Jelajahi katalog produk
              </Link>
              <Link to="/tentang" className="btn btn-outline">
                Kenali cara kerja kami
              </Link>
            </div>
            <dl className="hero-facts">
              <div>
                <dt>Fokus utama</dt>
                <dd>Perangkat lunak operasional yang ringan dirawat</dd>
              </div>
              <div>
                <dt>Pendekatan</dt>
                <dd>Bertahap dari kebutuhan lapangan, status terbuka</dd>
              </div>
            </dl>
          </div>

          <div className="home-hero-visual">
            <LivingSystemDiagram />
          </div>
        </div>
      </section>

      <section className="manifesto-band">
        <div className="container manifesto-grid">
          <div className="manifesto-left manifesto-quote-block">
            <h2>{settings.supportingSlogan}</h2>
            <p className="manifesto-sub">{settings.primarySlogan}</p>
          </div>
          <div className="manifesto-right">
            <p>
              Banyak sistem digital gagal bukan karena teknologinya kurang canggih, melainkan karena
              terlalu jauh dari kebiasaan orang yang memakainya setiap hari.
            </p>
            <p>
              Kami memulai dari percakapan langsung dengan pelaku usaha, pengelola lembaga, dan
              pembelajar. Kami memetakan alur kerja yang ada, menulis struktur kode yang jernih, lalu
              mengujinya bertahap agar solusi benar-benar tumbuh bersama penggunanya.
            </p>
            <Link to="/tentang" className="inline-link">
              Baca cerita dan prinsip Tani Code
            </Link>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="home-products-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 id="home-products-heading">Produk yang sedang dirawat</h2>
              <p className="section-lead">
                Katalog awal dikurasi secara ketat. Setiap produk ditampilkan dengan cakupan aktual
                dan status pengembangan yang jujur.
              </p>
            </div>
            <Link to="/produk" className="inline-link">
              Buka katalog lengkap
            </Link>
          </div>

          <div className="dossier-list">
            {featuredProducts.map((product) => (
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
                    <span className="platform-inline">{product.platforms.join(' / ')}</span>
                  )}
                </div>

                <div className="dossier-body">
                  <h3>
                    <Link to={`/produk/${product.slug}`}>{product.name}</Link>
                  </h3>
                  <p>{product.shortDescription}</p>
                  <p className="dossier-audience">
                    <strong>Untuk:</strong> {product.targetUsers}
                  </p>
                </div>

                <div className="dossier-action">
                  <span className="mono-tag">{product.features.length} fokus modul</span>
                  <ul className="mini-modules">
                    {product.features.slice(0, 3).map((feat) => (
                      <li key={feat.code || feat.title}>{feat.title}</li>
                    ))}
                  </ul>
                  <Link to={`/produk/${product.slug}`} className="btn btn-slate-outline">
                    Lihat spesifikasi produk
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ecosystem-band" aria-labelledby="ecosystem-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 id="ecosystem-heading">Tiga ruang yang saling menguatkan</h2>
              <p className="section-lead">
                Produk yang baik lahir dari pemahaman lapangan, diasah lewat latihan nyata, dan
                diperkaya oleh diskusi komunitas.
              </p>
            </div>
          </div>

          <div className="ecosystem-index">
            <div className="ecosystem-col">
              <div>
                <span className="mono-tag">Ruang 01 / Studio</span>
                <h3>Studio Layanan</h3>
                <p>
                  Pendampingan pemetaan alur kerja, pengembangan aplikasi web maupun operasional,
                  serta perbaikan bertahap sistem yang sudah berjalan.
                </p>
              </div>
              <Link to="/layanan" className="inline-link">
                Lihat layanan studio
              </Link>
            </div>

            <div className="ecosystem-col">
              <div>
                <span className="mono-tag">Ruang 02 / Akademi</span>
                <h3>Akademi Praktik</h3>
                <p>
                  Jalur belajar pemrograman yang berangkat dari studi kasus nyata: membaca masalah,
                  menyusun struktur kode, dan menguji hasilnya.
                </p>
              </div>
              <Link to="/akademi" className="inline-link">
                Jelajahi jalur belajar
              </Link>
            </div>

            <div className="ecosystem-col">
              <div>
                <span className="mono-tag">Ruang 03 / Komunitas</span>
                <h3>Komunitas Terbuka</h3>
                <p>
                  Ruang ramah bagi pembelajar, pengembang, dan pemilik usaha untuk bertanya, berbagi
                  catatan lapangan, dan berkolaborasi tanpa jarak.
                </p>
              </div>
              <Link to="/komunitas" className="inline-link">
                Kenali komunitas
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="home-journal-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 id="home-journal-heading">Catatan lapangan terbaru</h2>
              <p className="section-lead">
                Tulisan ringkas dari proses merancang produk, menulis kode, dan belajar bersama.
              </p>
            </div>
            <Link to="/jurnal" className="inline-link">
              Baca semua catatan
            </Link>
          </div>

          <div className="journal-preview-list">
            {recentNotes.map((entry) => (
              <article key={entry.slug} className="journal-preview-row">
                <div className="journal-row-meta">
                  <time className="mono-tag" dateTime={entry.publicationDate}>
                    {entry.publicationDate}
                  </time>
                  <span className="journal-topic">{entry.category}</span>
                </div>
                <div className="journal-row-main">
                  <h3>
                    <Link to={`/jurnal/${entry.slug}`}>{entry.title}</Link>
                  </h3>
                  <p>{entry.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
