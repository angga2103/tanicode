import React, { useEffect, useRef, useState } from 'react';

const NODES = [
  {
    id: 'field',
    code: 'ROOT-01',
    label: 'Realitas Lapangan',
    short: 'Operasional usaha, toko, sekolah, dan pesantren',
    detail:
      'Setiap perangkat lunak dimulai dari mengamati alur kerja nyata — bukan menebak fitur dari balik layar.',
    cx: 96,
    cy: 214,
  },
  {
    id: 'code',
    code: 'CORE-02',
    label: 'Struktur Kode',
    short: 'Arsitektur jernih, modular, dan mudah dirawat',
    detail:
      'Kode ditulis agar mudah dibaca, diuji, dan dikembangkan bertahap mengikuti pertumbuhan pengguna.',
    cx: 240,
    cy: 112,
  },
  {
    id: 'people',
    code: 'GROW-03',
    label: 'Komunitas & Belajar',
    short: 'Berbagi praktik, menguji, dan bertumbuh bersama',
    detail:
      'Pengetahuan tidak disimpan sendiri; proses membangun produk menjadi bahan belajar terbuka di Akademi dan Komunitas.',
    cx: 384,
    cy: 214,
  },
];

export function LivingSystemDiagram() {
  const [activeId, setActiveId] = useState('code');
  const [inView, setInView] = useState(true);
  const panelRef = useRef(null);
  const nodeRefs = useRef([]);
  const activeNode = NODES.find((n) => n.id === activeId) || NODES[1];

  useEffect(() => {
    const el = panelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleNodeKeyDown = (event, index, nodeId) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setActiveId(nodeId);
      return;
    }
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (index + 1) % NODES.length;
      setActiveId(NODES[next].id);
      nodeRefs.current[next]?.focus();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = (index - 1 + NODES.length) % NODES.length;
      setActiveId(NODES[prev].id);
      nodeRefs.current[prev]?.focus();
    }
  };

  return (
    <div
      ref={panelRef}
      className={inView ? 'living-panel' : 'living-panel is-paused'}
      aria-label="Diagram ekosistem Living Systems Tani Code"
    >
      <div className="living-panel-head">
        <span className="mono-tag">living-systems.map</span>
        <span className="living-panel-sub">Pilih simpul untuk membaca keterkaitannya</span>
      </div>

      <svg
        viewBox="0 0 480 286"
        className="living-svg"
        role="img"
        aria-label="Hubungan antara Realitas Lapangan, Struktur Kode, dan Komunitas Belajar"
      >
        <defs>
          <pattern id="ledgerGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(243, 241, 233, 0.08)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="480" height="286" rx="6" fill="url(#ledgerGrid)" />

        {/* Organic-technical connecting paths */}
        <path
          d="M 96 214 C 122 142, 174 112, 240 112"
          fill="none"
          stroke={activeId === 'field' || activeId === 'code' ? '#D99A38' : 'rgba(243,241,233,0.28)'}
          strokeWidth={activeId === 'field' || activeId === 'code' ? '2.4' : '1.5'}
          className="living-path"
        />
        {(activeId === 'field' || activeId === 'code') && (
          <path
            d="M 96 214 C 122 142, 174 112, 240 112"
            fill="none"
            stroke="#F3F1E9"
            strokeWidth="2"
            strokeDasharray="6 18"
            className="living-flow-pulse"
          />
        )}
        <path
          d="M 240 112 C 306 112, 358 142, 384 214"
          fill="none"
          stroke={activeId === 'code' || activeId === 'people' ? '#D99A38' : 'rgba(243,241,233,0.28)'}
          strokeWidth={activeId === 'code' || activeId === 'people' ? '2.4' : '1.5'}
          className="living-path"
        />
        {(activeId === 'code' || activeId === 'people') && (
          <path
            d="M 240 112 C 306 112, 358 142, 384 214"
            fill="none"
            stroke="#F3F1E9"
            strokeWidth="2"
            strokeDasharray="6 18"
            className="living-flow-pulse"
          />
        )}
        <path
          d="M 96 214 C 190 256, 290 256, 384 214"
          fill="none"
          stroke={activeId === 'field' || activeId === 'people' ? '#8FB07C' : 'rgba(143,176,124,0.32)'}
          strokeWidth="1.8"
          strokeDasharray="5 5"
          className="living-feedback-flow"
        />

        {/* Subtle root anchor lines below bottom nodes */}
        <line x1="96" y1="234" x2="96" y2="270" stroke="rgba(243,241,233,0.18)" strokeWidth="1" />
        <line x1="384" y1="234" x2="384" y2="270" stroke="rgba(243,241,233,0.18)" strokeWidth="1" />
        <line x1="240" y1="42" x2="240" y2="86" stroke="rgba(217,154,56,0.35)" strokeWidth="1" />

        {/* Center label */}
        <text
          x="240"
          y="30"
          textAnchor="middle"
          fill="rgba(243,241,233,0.72)"
          fontSize="10.5"
          fontFamily="JetBrains Mono, monospace"
        >
          Cultivated with care
        </text>

        {NODES.map((node, index) => {
          const isSelected = node.id === activeId;
          return (
            <g
              key={node.id}
              ref={(el) => {
                nodeRefs.current[index] = el;
              }}
              onClick={() => setActiveId(node.id)}
              onKeyDown={(e) => handleNodeKeyDown(e, index, node.id)}
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              aria-label={`${node.label}: ${node.short}`}
              className="living-node"
            >
              {isSelected && (
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r="36"
                  fill="none"
                  stroke="rgba(217, 154, 56, 0.35)"
                  strokeWidth="1.2"
                  className="living-node-halo"
                />
              )}
              <circle
                cx={node.cx}
                cy={node.cy}
                r={isSelected ? 30 : 24}
                fill={isSelected ? '#536B45' : '#1E2E3D'}
                stroke={isSelected ? '#D99A38' : 'rgba(243,241,233,0.4)'}
                strokeWidth={isSelected ? '2.5' : '1.4'}
                className="living-node-circle"
              />
              <circle
                cx={node.cx}
                cy={node.cy}
                r="6"
                fill={isSelected ? '#D99A38' : '#8FB07C'}
              />
              <text
                x={node.cx}
                y={node.cy + 46}
                textAnchor="middle"
                fill="#F3F1E9"
                fontSize="12"
                fontWeight={isSelected ? '700' : '500'}
                fontFamily="Manrope, sans-serif"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="living-panel-readout" aria-live="polite">
        <div className="living-readout-meta">
          <span className="mono-tag">{activeNode.code}</span>
          <strong>{activeNode.label}</strong>
        </div>
        <p>{activeNode.detail}</p>
      </div>
    </div>
  );
}
