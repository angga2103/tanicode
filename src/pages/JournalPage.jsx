import React, { useMemo, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, navigate } from '../components/Router';
import { ContactBand } from '../components/ContactBand';
import { ReadingProgressBar } from '../components/ReadingProgressBar';
import { MarkdownContent, extractHeadings } from '../utils/markdown';
import {
  getPublishedPosts,
  getPostBySlug,
  getRelatedPosts,
  getPostCategories,
} from '../services/contentRepository';
import { NotFoundPage } from './NotFoundPage';

const CATEGORY_TONE_MAP = {
  'product-journal': 'product-journal',
  'behind-the-build': 'behind-the-build',
  'code-in-practice': 'code-in-practice',
  'from-the-field': 'from-the-field',
};

function normalizeCategorySlug(category) {
  const slug = String(category || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return CATEGORY_TONE_MAP[slug] || 'default';
}

function getQuerySlug() {
  const params = new URLSearchParams(window.location.search);
  return params.get('artikel') || '';
}

export function JournalPage({ initialSlug = '' }) {
  const posts = getPublishedPosts();
  const categories = getPostCategories();
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const articleBodyRef = useRef(null);

  const resolvedSlug = initialSlug || getQuerySlug();

  const filteredEntries = useMemo(() => {
    if (selectedCategory === 'Semua') return posts;
    return posts.filter((entry) => entry.category === selectedCategory);
  }, [posts, selectedCategory]);

  if (resolvedSlug) {
    const activeEntry = getPostBySlug(resolvedSlug);
    if (!activeEntry) {
      return <NotFoundPage />;
    }

    const relatedPosts = getRelatedPosts(activeEntry, 2);
    const toneSlug = normalizeCategorySlug(activeEntry.category);
    const headings = extractHeadings(activeEntry.body);

    return (
      <>
        <ReadingProgressBar tone={toneSlug} targetRef={articleBodyRef} />
        <article className={`article-view article-tone-${toneSlug}`}>
          <div className="container article-container">
            <Link to="/jurnal" className="back-crumb">
              <ArrowLeft size={16} aria-hidden="true" />
              Kembali ke indeks jurnal
            </Link>

            <header className="article-header article-header-accented panel-reveal">
              <div className="article-meta">
                <time className="mono-tag" dateTime={activeEntry.publicationDate}>
                  {activeEntry.publicationDate}
                </time>
                <span className="journal-topic">{activeEntry.category}</span>
                {activeEntry.author && (
                  <span className="article-readtime">{activeEntry.author}</span>
                )}
                {activeEntry.readTime && (
                  <span className="article-readtime">{activeEntry.readTime}</span>
                )}
              </div>
              <h1>{activeEntry.title}</h1>
              <p className="lead-text">{activeEntry.summary}</p>
            </header>

            {headings.length > 0 && (
              <nav className="article-toc" aria-label="Daftar isi artikel">
                <span className="mono-tag">Di dalam catatan ini</span>
                <ul>
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`}>{h.text}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {activeEntry.coverImage && (
              <figure className="article-cover">
                <img
                  src={activeEntry.coverImage}
                  alt={activeEntry.title}
                  loading="lazy"
                />
              </figure>
            )}

            <div ref={articleBodyRef} className="article-body">
              <MarkdownContent content={activeEntry.body} />
            </div>

            {activeEntry.updatedDate && activeEntry.updatedDate !== activeEntry.publicationDate && (
              <p className="article-updated">
                Terakhir diperbarui: <time dateTime={activeEntry.updatedDate}>{activeEntry.updatedDate}</time>
              </p>
            )}

            <footer className="article-footer">
              <Link to="/jurnal" className="btn btn-slate-outline">
                Baca catatan lainnya
              </Link>
              <Link to="/kontak" className="inline-link">
                Punya tanggapan atas tulisan ini? Mari berdiskusi
              </Link>
            </footer>

            {relatedPosts.length > 0 && (
              <section className="related-strip" aria-labelledby="related-posts-heading">
                <h2 id="related-posts-heading">Catatan terkait lainnya</h2>
                <div className="related-list">
                  {relatedPosts.map((rel) => (
                    <Link key={rel.slug} to={`/jurnal/${rel.slug}`} className="related-link">
                      <time className="mono-tag" dateTime={rel.publicationDate}>
                        {rel.publicationDate}
                      </time>
                      <strong>{rel.title}</strong>
                      <span>{rel.category}</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>
        <ContactBand />
      </>
    );
  }

  return (
    <>
      <section className="journal-header">
        <div className="container">
          <div className="journal-header-top">
            <div>
              <h1>Jurnal dan catatan lapangan</h1>
              <p className="lead-text">
                Dokumentasi pemikiran, pelajaran teknis, dan refleksi proses membangun perangkat
                lunak di Tani Code.
              </p>
            </div>
          </div>

          <div className="filter-group" role="group" aria-label="Filter kategori jurnal">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? 'filter-btn is-active' : 'filter-btn'}
                aria-pressed={selectedCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          {filteredEntries.length > 0 && selectedCategory === 'Semua' && (
            <article className={`journal-featured-lead article-tone-${normalizeCategorySlug(filteredEntries[0].category)}`}>
              <div className="journal-featured-meta">
                <span className="mono-tag">Catatan pilihan · {filteredEntries[0].publicationDate}</span>
                <span className="journal-topic">{filteredEntries[0].category}</span>
                {filteredEntries[0].readTime && (
                  <span className="article-readtime">{filteredEntries[0].readTime}</span>
                )}
              </div>
              <h2>
                <Link to={`/jurnal/${filteredEntries[0].slug}`}>{filteredEntries[0].title}</Link>
              </h2>
              <p className="lead-text">{filteredEntries[0].summary}</p>
              <div className="journal-featured-foot">
                <span className="article-readtime">Oleh {filteredEntries[0].author || 'Tim Tani Code'}</span>
                <Link to={`/jurnal/${filteredEntries[0].slug}`} className="btn btn-slate-outline">
                  Baca catatan lengkap
                </Link>
              </div>
            </article>
          )}

          <div className="journal-index">
            {(selectedCategory === 'Semua' ? filteredEntries.slice(1) : filteredEntries).map((entry) => (
              <article key={entry.slug} className="journal-entry-row">
                <div className="journal-entry-meta">
                  <time className="mono-tag" dateTime={entry.publicationDate}>
                    {entry.publicationDate}
                  </time>
                  <span className="journal-topic">{entry.category}</span>
                  {entry.readTime && <span className="article-readtime">{entry.readTime}</span>}
                </div>

                <div className="journal-entry-content">
                  <h2>
                    <button
                      type="button"
                      onClick={() => navigate(`/jurnal/${entry.slug}`)}
                      className="journal-title-btn"
                    >
                      {entry.title}
                    </button>
                  </h2>
                  <p>{entry.summary}</p>
                  <Link to={`/jurnal/${entry.slug}`} className="inline-link">
                    Baca tulisan lengkap
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactBand
        title="Ingin menanggapi catatan atau berbagi pengalaman lapangan?"
        description="Kami senang membaca perspektif pelaku usaha, pengajar, maupun sesama pengembang."
        ctaLabel="Kirim tanggapan"
      />
    </>
  );
}
