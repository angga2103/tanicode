import React, { useEffect, useRef, useState } from 'react';

export function ProductBlueprint({ product }) {
  const steps = product.workflowSteps || [];
  const [inView, setInView] = useState(true);
  const figureRef = useRef(null);

  useEffect(() => {
    const el = figureRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={figureRef} className={inView ? 'blueprint-box' : 'blueprint-box is-paused'}>
      <figcaption className="blueprint-header">
        <span className="mono-tag">{product.code} / alur-operasional</span>
        <span className="blueprint-caption">Skema alur kerja inti yang sedang dikembangkan</span>
      </figcaption>

      <svg
        viewBox="0 0 760 216"
        className="blueprint-svg"
        role="img"
        aria-label={`Skema alur operasional ${product.name}`}
      >
        <defs>
          <pattern id={`bp-grid-${product.slug}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="rgba(38, 57, 75, 0.16)" />
          </pattern>
        </defs>

        <rect width="760" height="216" rx="6" fill={`url(#bp-grid-${product.slug})`} />

        {/* Connecting arrows */}
        <path
          d="M 232 95 C 254 95, 254 95, 274 95"
          stroke="#536B45"
          strokeWidth="2"
          fill="none"
        />
        <polygon points="274,90 284,95 274,100" fill="#536B45" />

        <path
          d="M 484 95 C 506 95, 506 95, 526 95"
          stroke="#536B45"
          strokeWidth="2"
          fill="none"
        />
        <polygon points="526,90 536,95 526,100" fill="#536B45" />

        {/* Feedback loop from step 3 back to step 1 */}
        <path
          d="M 642 142 C 642 178, 124 178, 124 148"
          stroke="#D99A38"
          strokeWidth="1.8"
          strokeDasharray="5 5"
          fill="none"
          className="blueprint-feedback-flow"
        />
        <polygon points="119,150 124,141 129,150" fill="#D99A38" />
        <text
          x="380"
          y="198"
          textAnchor="middle"
          fill="#525C54"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          umpan balik lapangan untuk iterasi modul berikutnya
        </text>

        {steps.map((step, index) => {
          const x = 24 + index * 252;
          const isMiddle = index === 1;
          return (
            <g key={step.id} transform={`translate(${x}, 36)`}>
              <rect
                width="208"
                height="104"
                rx="6"
                fill={isMiddle ? '#26394B' : '#FAF9F5'}
                stroke={isMiddle ? '#26394B' : 'rgba(37, 42, 39, 0.22)'}
                strokeWidth="1.5"
              />
              <text
                x="18"
                y="28"
                fill={isMiddle ? '#D99A38' : '#536B45'}
                fontSize="10.5"
                fontFamily="JetBrains Mono, monospace"
              >
                0{index + 1}
              </text>
              <text
                x="18"
                y="54"
                fill={isMiddle ? '#F3F1E9' : '#252A27'}
                fontSize="14.5"
                fontWeight="700"
                fontFamily="Manrope, sans-serif"
              >
                {step.label}
              </text>
              <text
                x="18"
                y="78"
                fill={isMiddle ? '#CED7DF' : '#525C54'}
                fontSize="11.5"
                fontFamily="Inter, sans-serif"
              >
                {step.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
