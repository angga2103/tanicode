import React from 'react';

export function BrandMark({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="brand-emblem"
    >
      <rect width="36" height="36" rx="8" fill="#26394B" />
      <path
        d="M18 28V15"
        stroke="#F3F1E9"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M18 15C18 9.8 22 7.5 26.8 7.5C26.5 12.2 23.6 15 18 15Z"
        stroke="#D99A38"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 19.5C18 15.6 14.8 13.5 10.6 13.5C10.9 17.4 13.4 19.5 18 19.5Z"
        stroke="#8FB07C"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="28" r="2" fill="#D99A38" />
    </svg>
  );
}
