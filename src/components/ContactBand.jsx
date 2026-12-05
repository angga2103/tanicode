import React from 'react';
import { Link } from './Router';

export function ContactBand({
  title = 'Punya proses kerja yang ingin dirapikan atau ide yang ingin diuji bersama?',
  description = 'Ceritakan kondisi lapangan dan tujuan yang ingin dicapai. Kita mulai dari percakapan yang jelas tanpa komitmen berlebih.',
  ctaLabel = 'Mulai percakapan',
}) {
  return (
    <section className="contact-band" aria-labelledby="contact-band-title">
      <div className="container contact-band-inner">
        <div className="contact-band-copy">
          <h2 id="contact-band-title">{title}</h2>
          <p>{description}</p>
        </div>
        <div className="contact-band-action">
          <Link to="/kontak" className="btn btn-amber">
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
