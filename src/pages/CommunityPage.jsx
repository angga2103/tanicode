import React from 'react';
import { Link } from '../components/Router';
import { ContactBand } from '../components/ContactBand';
import { getCommunityContent } from '../services/contentRepository';

export function CommunityPage() {
  const content = getCommunityContent();

  return (
    <>
      <section className="community-hero">
        <div className="container community-hero-inner">
          <div className="community-hero-copy">
            <h1>{content.headline}</h1>
            <p className="lead-text">{content.lead}</p>
            <div className="action-row">
              <Link to="/kontak" className="btn btn-amber">
                Perkenalkan diri Anda
              </Link>
              <Link to="/akademi" className="btn btn-outline">
                Lihat jalur belajar Akademi
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="open-table-grid">
            <article className="table-panel table-panel-slate">
              <h2>{content.discussionPanel.title}</h2>
              {content.discussionPanel.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </article>

            <article className="table-panel table-panel-paper">
              <h2>{content.collaborationPanel.title}</h2>
              {content.collaborationPanel.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </article>
          </div>
        </div>
      </section>

      <section className="section-block section-ruled-top" aria-labelledby="principles-heading">
        <div className="container principles-layout">
          <div className="principles-intro">
            <h2 id="principles-heading">{content.principlesHeading}</h2>
            <p>{content.principlesLead}</p>
          </div>

          <div className="principles-list">
            {content.principles.map((item) => (
              <div key={item.title} className="principle-item">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactBand
        title="Ingin ikut berdiskusi atau mengusulkan topik belajar bersama?"
        description="Kirim pesan singkat lewat halaman kontak dengan memilih topik Belajar dan komunitas."
        ctaLabel="Mulai percakapan komunitas"
      />
    </>
  );
}
