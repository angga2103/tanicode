import React from 'react';
import { Link } from './Router';
import { BrandMark } from './BrandMark';
import { getSiteSettings, getPublishedProducts } from '../services/contentRepository';

export function Footer() {
  const year = new Date().getFullYear();
  const settings = getSiteSettings();
  const products = getPublishedProducts();
  const socials = settings.socialLinks || {};

  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand-col">
          <Link to="/" className="brand-lockup brand-lockup-light">
            <BrandMark size={34} />
            <span className="brand-text">
              <span className="brand-wordmark">
                Tani <strong>Code</strong>
              </span>
              <span className="brand-sub">{settings.positioning}</span>
            </span>
          </Link>
          <p className="footer-manifesto">
            {settings.primarySlogan} {settings.supportingSlogan}
          </p>
          <p className="footer-note">{settings.footerDescription}</p>
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">Karya & Layanan</h2>
          <ul className="footer-links">
            <li><Link to="/produk">Katalog produk</Link></li>
            {products.slice(0, 3).map((product) => (
              <li key={product.slug}>
                <Link to={`/produk/${product.slug}`}>{product.name}</Link>
              </li>
            ))}
            <li><Link to="/layanan">Layanan studio</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">Ekosistem</h2>
          <ul className="footer-links">
            <li><Link to="/akademi">Akademi praktik</Link></li>
            <li><Link to="/komunitas">Komunitas terbuka</Link></li>
            <li><Link to="/jurnal">Jurnal lapangan</Link></li>
            <li><Link to="/tentang">Tentang Tani Code</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">Terhubung</h2>
          <ul className="footer-links">
            <li><Link to="/kontak">Halaman kontak</Link></li>
            {settings.contactEmail ? (
              <li>
                <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
              </li>
            ) : (
              <li>
                <Link to="/kontak">Siapkan pesan via formulir</Link>
              </li>
            )}
            {settings.whatsappNumber && (
              <li>
                <a
                  href={`https://wa.me/${settings.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Tani Code
                </a>
              </li>
            )}
            {socials.github && (
              <li>
                <a href={socials.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
            )}
            {socials.instagram && (
              <li>
                <a href={socials.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {year} {settings.brandName}. Dibangun dengan kepedulian dan keterbukaan.</span>
        <span>Independent Software Studio & Technology Community, {settings.location}</span>
      </div>
    </footer>
  );
}
