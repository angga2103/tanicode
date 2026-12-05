import React from 'react';
import { Link } from '../components/Router';
import { ContactBand } from '../components/ContactBand';
import { getAboutContent, getPublishedProducts } from '../services/contentRepository';

export function AboutPage() {
  const content = getAboutContent();
  const products = getPublishedProducts();

  return (
    <>
      <section className="about-hero">
        <div className="container about-hero-inner">
          <p className="kicker">{content.kicker}</p>
          <h1>{content.headline}</h1>
          <p className="lead-text">{content.lead}</p>
        </div>
      </section>

      <section className="section-block">
        <div className="container roots-grid">
          <div className="roots-col">
            <h2>{content.storyHeading}</h2>
            {content.storyParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <aside className="roots-aside">
            <h3>{content.boundaryHeading}</h3>
            <p>{content.boundaryText}</p>
            {products.length > 0 && (
              <p>
                Katalog awal difokuskan pada produk yang sedang kami rawat secara langsung:{' '}
                {products.map((product, idx) => (
                  <React.Fragment key={product.slug}>
                    {idx > 0 && (idx === products.length - 1 ? ' dan ' : ', ')}
                    <Link to={`/produk/${product.slug}`} className="inline-link-text">
                      {product.name}
                    </Link>
                  </React.Fragment>
                ))}
                .
              </p>
            )}
          </aside>
        </div>
      </section>

      <section className="section-block section-ruled-top" aria-labelledby="traits-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 id="traits-heading">Karakter kerja Tani Code</h2>
              <p className="section-lead">
                Lima sikap dasar yang memengaruhi cara kami menulis kode, merancang antarmuka, dan
                berkomunikasi.
              </p>
            </div>
          </div>

          <div className="traits-ledger">
            {content.traits.map((trait) => (
              <div key={trait.name} className="trait-row">
                <div className="trait-label">
                  <h3>{trait.idName}</h3>
                  <span className="mono-tag">{trait.name}</span>
                </div>
                <p>{trait.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactBand
        title="Ingin mengenal lebih dekat atau berkolaborasi?"
        description="Kami terbuka untuk diskusi produk, kebutuhan aplikasi, maupun kegiatan belajar bersama."
      />
    </>
  );
}
