import React from 'react';
import { Link } from './Router';
import { getActiveAnnouncements } from '../services/contentRepository';

export function AnnouncementBar() {
  const activeAnnouncements = getActiveAnnouncements();

  if (activeAnnouncements.length === 0) {
    return null;
  }

  const latest = activeAnnouncements[0];
  const isInternal = latest.linkUrl && latest.linkUrl.startsWith('/');

  return (
    <aside className="announcement-bar" aria-label="Pengumuman terbaru Tani Code">
      <div className="container announcement-bar-inner">
        <div className="announcement-bar-meta">
          <span className="mono-tag">{latest.type || 'Pengumuman'}</span>
          <strong>{latest.title}</strong>
          <span className="announcement-summary">{latest.summary}</span>
        </div>

        {latest.linkUrl && (
          isInternal ? (
            <Link to={latest.linkUrl} className="inline-link">
              {latest.linkLabel || 'Lihat detail'}
            </Link>
          ) : (
            <a
              href={latest.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              {latest.linkLabel || 'Buka tautan'}
            </a>
          )
        )}
      </div>
    </aside>
  );
}
