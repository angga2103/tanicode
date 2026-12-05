import React from 'react';
import { Link } from '../components/Router';

export function NotFoundPage() {
  return (
    <section className="notfound-section">
      <div className="container notfound-inner">
        <span className="mono-tag">404 / halaman-tidak-ditemukan</span>
        <h1>Halaman yang Anda cari tidak tersedia.</h1>
        <p className="lead-text">
          Alamat mungkin sudah dipindahkan atau belum tersedia. Anda dapat kembali ke beranda atau
          langsung menuju salah satu bagian utama di bawah ini.
        </p>

        <div className="action-row">
          <Link to="/" className="btn btn-amber">
            Kembali ke beranda
          </Link>
          <Link to="/produk" className="btn btn-outline">
            Lihat katalog produk
          </Link>
          <Link to="/kontak" className="btn btn-outline">
            Hubungi kami
          </Link>
        </div>
      </div>
    </section>
  );
}
