import React, { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { getSiteSettings } from '../services/contentRepository';

const TOPICS = [
  'Konsultasi solusi digital',
  'Informasi produk (Tani POS / Sistem Sekolah)',
  'Akademi dan komunitas belajar',
  'Kolaborasi proyek',
  'Lainnya',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  topic: TOPICS[0],
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Tuliskan nama Anda minimal 2 karakter.';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Masukkan alamat email yang valid agar kami dapat membalas.';
  }
  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Ceritakan kebutuhan atau pertanyaan Anda minimal 15 karakter.';
  }
  return errors;
}

export function ContactPage() {
  const settings = getSiteSettings();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [preparedBody, setPreparedBody] = useState('');
  const [copyStatus, setCopyStatus] = useState('idle');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const buildFormattedMessage = (values) =>
    `Nama: ${values.name.trim()}\nEmail: ${values.email.trim()}\nTopik: ${values.topic}\n\nPesan:\n${values.message.trim()}`;

  const copyToClipboard = async (text) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        setCopyStatus('copied');
        return;
      }
      setCopyStatus('manual');
    } catch {
      setCopyStatus('manual');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedBody('');
      return;
    }

    const body = buildFormattedMessage(form);
    setPreparedBody(body);
    setCopyStatus('idle');

    if (settings.contactEmail) {
      const subject = encodeURIComponent(`[Tani Code] ${form.topic} - ${form.name.trim()}`);
      window.location.href = `mailto:${settings.contactEmail}?subject=${subject}&body=${encodeURIComponent(body)}`;
    } else {
      await copyToClipboard(body);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setPreparedBody('');
    setCopyStatus('idle');
  };

  return (
    <section className="contact-desk-section">
      <div className="container contact-desk-grid">
        <div className="contact-info-col">
          <h1>Mari mulai dari percakapan yang jelas.</h1>
          <p className="lead-text">
            Ceritakan kebutuhan operasional usaha, pertanyaan tentang produk, atau ide belajar
            bersama. Kami membaca setiap pesan dan membahas langkah yang paling masuk akal.
          </p>

          <div className="contact-guidance">
            <h2>Yang biasa didiskusikan</h2>
            <ul>
              <li>Pemetaan kebutuhan aplikasi operasional untuk UMKM, toko, sekolah, atau pesantren.</li>
              <li>Perkembangan dan ruang lingkup Tani POS serta Sistem Manajemen Sekolah & Pesantren.</li>
              <li>Sesi belajar praktik Akademi dan kolaborasi di Komunitas Tani Code.</li>
            </ul>
          </div>

          {(settings.contactEmail || settings.whatsappNumber) && (
            <div className="direct-channels-box">
              <h2>Kanal komunikasi langsung</h2>
              <div className="direct-channels-list">
                {settings.contactEmail && (
                  <a href={`mailto:${settings.contactEmail}`} className="direct-channel-item">
                    <span className="mono-tag">Email resmi</span>
                    <strong>{settings.contactEmail}</strong>
                  </a>
                )}
                {settings.whatsappNumber && (
                  <a
                    href={`https://wa.me/${settings.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="direct-channel-item"
                  >
                    <span className="mono-tag">WhatsApp</span>
                    <strong>+{settings.whatsappNumber}</strong>
                  </a>
                )}
              </div>
            </div>
          )}

          <div className="contact-local-box">
            <h3>Cara kerja formulir lokal</h3>
            {settings.contactEmail ? (
              <p>
                Formulir ini akan membuka aplikasi email perangkat Anda menuju{' '}
                <strong>{settings.contactEmail}</strong> tanpa perantara layanan pihak ketiga.
              </p>
            ) : (
              <p>
                Website berjalan dalam mode static-first tanpa backend berbayar. Saat alamat email
                resmi belum diisi melalui Pages CMS (<code>data/site-settings.json</code>), formulir
                akan memvalidasi dan menyiapkan teks pesan rapi untuk disalin langsung.
              </p>
            )}
          </div>
        </div>

        <div className="contact-form-col">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row-two">
              <div className="form-field">
                <label htmlFor="contact-name">Nama lengkap</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Contoh: Budi Santoso"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                />
                {errors.name && (
                  <span id="error-name" className="field-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Alamat email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="nama@contoh.id"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                />
                {errors.email && (
                  <span id="error-email" className="field-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-topic">Topik percakapan</label>
              <select
                id="contact-topic"
                name="topic"
                value={form.topic}
                onChange={handleChange}
              >
                {TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Detail kebutuhan atau pesan</label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                value={form.message}
                onChange={handleChange}
                placeholder="Ceritakan konteks usaha, kendala harian, atau hal yang ingin didiskusikan..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
              />
              {errors.message && (
                <span id="error-message" className="field-error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-amber">
                <Mail size={16} aria-hidden="true" />
                {settings.contactEmail ? 'Kirim lewat email' : 'Siapkan pesan'}
              </button>
              {preparedBody && (
                <button type="button" onClick={handleReset} className="btn btn-outline">
                  Bersihkan formulir
                </button>
              )}
            </div>
          </form>

          {preparedBody && (
            <div className="message-preview" role="status" aria-live="polite">
              <div className="message-preview-head">
                <strong>
                  {settings.contactEmail
                    ? 'Pesan siap dikirim melalui aplikasi email'
                    : copyStatus === 'copied'
                      ? 'Pesan disiapkan dan disalin ke clipboard'
                      : 'Pesan berhasil disiapkan'}
                </strong>
                <button
                  type="button"
                  onClick={() => copyToClipboard(preparedBody)}
                  className="copy-mini-btn"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check size={14} aria-hidden="true" /> Tersalin
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" /> Salin teks
                    </>
                  )}
                </button>
              </div>
              <pre>{preparedBody}</pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
