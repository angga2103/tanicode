import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from './Router';
import { BrandMark } from './BrandMark';
import { getNavigation, getSiteSettings } from '../services/contentRepository';

export function Header({ pathname }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigation = getNavigation();
  const settings = getSiteSettings();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const isActive = (itemPath) => {
    if (itemPath === '/produk') {
      return pathname === '/produk' || pathname.startsWith('/produk/');
    }
    if (itemPath === '/jurnal') {
      return pathname === '/jurnal' || pathname.startsWith('/jurnal/');
    }
    return pathname === itemPath;
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-lockup" aria-label={`${settings.brandName} — Beranda`}>
          <BrandMark size={34} />
          <span className="brand-text">
            <span className="brand-wordmark">
              Tani <strong>Code</strong>
            </span>
            <span className="brand-sub">{settings.positioning}</span>
          </span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav
          id="primary-navigation"
          className={menuOpen ? 'primary-nav is-open' : 'primary-nav'}
          aria-label="Navigasi utama"
        >
          <ul className="nav-list">
            {navigation.primary.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={isActive(item.path) ? 'nav-link is-active' : 'nav-link'}
                  aria-current={isActive(item.path) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link to={navigation.cta.path} className="btn btn-nav">
            {navigation.cta.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
