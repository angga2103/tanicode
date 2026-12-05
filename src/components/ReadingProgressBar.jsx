import React, { useEffect, useState } from 'react';

export function ReadingProgressBar({ tone = 'product-journal', targetRef = null }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const computeProgress = () => {
      rafId = 0;
      const targetEl = targetRef?.current;

      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        const headerOffset = 84;
        const totalReadable = Math.max(1, targetEl.offsetHeight - (window.innerHeight - headerOffset));
        const scrolledPastStart = headerOffset - rect.top;

        if (targetEl.offsetHeight <= window.innerHeight - headerOffset) {
          // Short article fits within viewport: reach 100% once bottom is visible
          const ratio = rect.bottom <= window.innerHeight ? 1 : Math.max(0, scrolledPastStart / Math.max(1, targetEl.offsetHeight));
          setProgress(Math.min(1, Math.max(0, ratio)));
          return;
        }

        const ratio = scrolledPastStart / totalReadable;
        setProgress(Math.min(1, Math.max(0, ratio)));
        return;
      }

      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / scrollable)));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeProgress);
      }
    };

    computeProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [targetRef]);

  return (
    <div className={`reading-progress-track tone-${tone}`} aria-hidden="true">
      <div
        className="reading-progress-fill"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
