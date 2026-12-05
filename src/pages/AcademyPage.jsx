import React, { useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Link } from '../components/Router';
import { ContactBand } from '../components/ContactBand';
import { MarkdownContent } from '../utils/markdown';
import {
  getPublishedAcademyPrograms,
  formatAcademyStatusLabel,
} from '../services/contentRepository';

export function AcademyPage() {
  const programs = getPublishedAcademyPrograms();
  const [selectedSlug, setSelectedSlug] = useState(programs[0]?.slug || '');
  const tabRefs = useRef([]);
  const activeProgram =
    programs.find((item) => item.slug === selectedSlug) || programs[0] || null;

  const handleTabKeyDown = (event, index) => {
    if (programs.length === 0) return;
    let nextIndex = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % programs.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + programs.length) % programs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = programs.length - 1;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedSlug(programs[nextIndex].slug);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <>
      <section className="academy-header">
        <div className="container academy-header-grid">
          <div>
            <h1>Akademi Tani Code: belajar teknologi lewat praktik yang membumi.</h1>
            <p className="lead-text">
              Materi belajar disusun dari persoalan yang benar-benar ditemui saat membangun
              perangkat lunak — mulai dari fondasi web, pemodelan masalah usaha, hingga kebiasaan
              merawat kode.
            </p>
          </div>
          <div className="academy-method-box">
            <h2>Pola belajar kami</h2>
            <ol className="method-steps">
              <li>Pahami masalah dan penggunanya terlebih dahulu.</li>
              <li>Rancang struktur sederhana sebelum menulis banyak kode.</li>
              <li>Tulis kode yang jelas, uji, dan terima masukan.</li>
              <li>Dokumentasikan hasil agar bermanfaat bagi orang lain.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="curriculum-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 id="curriculum-heading">Jalur belajar bertahap</h2>
              <p className="section-lead">
                Pilih jalur di bawah untuk melihat tujuan belajar, prasyarat, kurikulum praktik,
                dan status kesiapan programnya.
              </p>
            </div>
          </div>

          {programs.length > 1 && (
            <ol className="pathway-bar" aria-label="Alur progresi jalur belajar">
              {programs.map((program, idx) => {
                const isCurrent = program.slug === activeProgram?.slug;
                return (
                  <li key={program.slug} className={isCurrent ? 'pathway-step is-current' : 'pathway-step'}>
                    <button
                      type="button"
                      onClick={() => setSelectedSlug(program.slug)}
                      className="pathway-step-btn"
                    >
                      <span className="mono-tag">Tahap 0{idx + 1}</span>
                      <strong>{program.programName}</strong>
                    </button>
                  </li>
                );
              })}
            </ol>
          )}

          {activeProgram ? (
            <div className="syllabus-layout">
              <div className="track-selector" role="tablist" aria-label="Pilih jalur belajar">
                {programs.map((program, index) => {
                  const isSelected = program.slug === activeProgram.slug;
                  return (
                    <button
                      key={program.slug}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`tab-${program.slug}`}
                      tabIndex={isSelected ? 0 : -1}
                      aria-selected={isSelected}
                      aria-controls={`panel-${program.slug}`}
                      onClick={() => setSelectedSlug(program.slug)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                      className={isSelected ? 'track-tab is-active' : 'track-tab'}
                    >
                      <span className="mono-tag">{program.code || program.slug}</span>
                      <strong>{program.programName}</strong>
                      <span className="track-tab-level">
                        {formatAcademyStatusLabel(program.status)} · {program.duration}
                      </span>
                    </button>
                  );
                })}
              </div>

              <article
                key={activeProgram.slug}
                id={`panel-${activeProgram.slug}`}
                role="tabpanel"
                tabIndex={0}
                aria-labelledby={`tab-${activeProgram.slug}`}
                className="syllabus-detail panel-reveal"
              >
                <div className="syllabus-meta">
                  <span className="mono-tag">{activeProgram.code || activeProgram.slug}</span>
                  <span className="status-pill status-exploratory">
                    {formatAcademyStatusLabel(activeProgram.status)}
                  </span>
                  {activeProgram.duration && <span>{activeProgram.duration}</span>}
                  {activeProgram.deliveryFormat && <span>{activeProgram.deliveryFormat}</span>}
                </div>

                <h3>{activeProgram.programName}</h3>
                <p className="syllabus-summary">{activeProgram.summary}</p>
                {activeProgram.body && <MarkdownContent content={activeProgram.body} />}

                {Array.isArray(activeProgram.learningObjectives) &&
                  activeProgram.learningObjectives.length > 0 && (
                    <div className="syllabus-block">
                      <h4>Tujuan belajar</h4>
                      <ul className="syllabus-modules">
                        {activeProgram.learningObjectives.map((obj) => (
                          <li key={obj}>{obj}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                {Array.isArray(activeProgram.curriculum) && activeProgram.curriculum.length > 0 && (
                  <div className="syllabus-block">
                    <h4>Kurikulum dan topik praktik</h4>
                    <ul className="syllabus-modules">
                      {activeProgram.curriculum.map((mod) => (
                        <li key={mod}>{mod}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="syllabus-footer-grid">
                  <div>
                    <h4>Sasaran peserta</h4>
                    <p>{activeProgram.targetParticipants}</p>
                  </div>
                  <div>
                    <h4>Prasyarat & hasil praktik</h4>
                    <p>{activeProgram.prerequisites}</p>
                    {activeProgram.practiceOutput && <p>{activeProgram.practiceOutput}</p>}
                  </div>
                </div>

                {activeProgram.status === 'Active' && activeProgram.registrationUrl && (
                  <div className="action-row">
                    <a
                      href={activeProgram.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-amber"
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      Daftar program ini
                    </a>
                  </div>
                )}
              </article>
            </div>
          ) : (
            <div className="empty-state">
              <h2>Materi Akademi sedang disiapkan.</h2>
              <p>Program belajar akan ditampilkan di sini setelah kurikulumnya dipublikasikan.</p>
            </div>
          )}

          <aside className="curation-notice">
            <h3>Status program Akademi</h3>
            <p>
              Kurikulum Akademi Tani Code disusun dan diuji secara bertahap bersama komunitas.
              Program yang belum dimulai tidak pernah diklaim aktif. Jika Anda tertarik mengikuti
              sesi belajar awal atau berkontribusi sebagai pemateri praktik, silakan hubungi kami.
            </p>
            <Link to="/kontak" className="inline-link">
              Tanyakan jadwal atau ajukan kolaborasi belajar
            </Link>
          </aside>
        </div>
      </section>

      <ContactBand
        title="Ingin mengusulkan topik belajar atau sesi praktik?"
        description="Ceritakan keterampilan apa yang sedang Anda pelajari atau kebutuhan tim Anda."
        ctaLabel="Kirim usulan topik"
      />
    </>
  );
}
