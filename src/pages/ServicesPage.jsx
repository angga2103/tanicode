import React from 'react';
import { Link } from '../components/Router';
import { ContactBand } from '../components/ContactBand';
import { getServicesData } from '../services/contentRepository';

export function ServicesPage() {
  const data = getServicesData();

  return (
    <>
      <section className="editorial-split-header">
        <div className="container editorial-split-grid">
          <div>
            <h1>{data.headline}</h1>
          </div>
          <div>
            <p className="lead-text">{data.lead}</p>
            <Link to="/kontak" className="btn btn-amber">
              Jadwalkan diskusi kebutuhan
            </Link>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="services-list-heading">
        <div className="container">
          <h2 id="services-list-heading" className="sub-section-title">
            Bentuk layanan yang kami kerjakan
          </h2>

          <div className="ruled-ledger">
            {data.services.map((service) => (
              <div key={service.id || service.name} className="ledger-row">
                <div className="ledger-title">
                  <h3>{service.name}</h3>
                </div>
                <div className="ledger-desc">
                  <p>{service.summary}</p>
                </div>
                <div className="ledger-list">
                  <ul>
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="process-band" aria-labelledby="process-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 id="process-heading">Urutan kerja bersama Tani Code</h2>
              <p className="section-lead">
                Setiap proyek mengikuti empat tahapan sederhana agar arah kerja tetap jernih dari
                awal hingga selesai.
              </p>
            </div>
          </div>

          <ol className="phase-strip">
            {data.workflowPhases.map((phase) => (
              <li key={phase.step} className="phase-item">
                <span className="mono-tag">{phase.step}</span>
                <h3>{phase.title}</h3>
                <p>{phase.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-block" aria-labelledby="honesty-heading">
        <div className="container">
          <h2 id="honesty-heading" className="sub-section-title">
            Kejujuran kecocokan kerja sama
          </h2>

          <div className="fit-matrix">
            <div className="fit-col fit-good">
              <h3>Tani Code cocok jika Anda</h3>
              <ul>
                {data.fitGood.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="fit-col fit-not">
              <h3>Sebaiknya cari alternatif lain jika Anda</h3>
              <ul>
                {data.fitNot.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ContactBand
        title="Mari petakan kebutuhan teknis Anda secara tenang."
        description="Ceritakan konteks usaha atau lembaga Anda. Kami akan membantu melihat langkah paling masuk akal."
      />
    </>
  );
}
