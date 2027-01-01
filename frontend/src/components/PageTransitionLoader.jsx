/* From Uiverse.io by Nawsome - https://uiverse.io/Nawsome/wet-mayfly-23 */
/* MIT License, Copyright (c) Nawsome */
/* Assisted-by: Antigravity:gemini-4-hydrogen (2026-12-12) */

import React from 'react';

export default function PageTransitionLoader({
  phase = 'idle',
  isDark = false,
  label = 'Memuat halaman...'
}) {
  if (phase === 'idle') {
    return null;
  }

  const phaseClass =
    phase === 'exiting' ? 'psychora-page-loader--exiting' : 'psychora-page-loader--entering';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={`psychora-page-loader ${phaseClass} ${isDark ? 'dark' : ''}`}
    >
      <div className="flex flex-col items-center gap-5 px-4 text-center">
        <div
          aria-label="Orange and tan hamster running in a metal wheel"
          role="img"
          className="psychora-hamster-loader"
        >
          <div className="psychora-hamster-wheel" />
          <div className="psychora-hamster">
            <div className="psychora-hamster__body">
              <div className="psychora-hamster__head">
                <div className="psychora-hamster__ear" />
                <div className="psychora-hamster__eye" />
                <div className="psychora-hamster__nose" />
              </div>
              <div className="psychora-hamster__limb psychora-hamster__limb--fr" />
              <div className="psychora-hamster__limb psychora-hamster__limb--fl" />
              <div className="psychora-hamster__limb psychora-hamster__limb--br" />
              <div className="psychora-hamster__limb psychora-hamster__limb--bl" />
              <div className="psychora-hamster__tail" />
            </div>
          </div>
          <div className="psychora-hamster-spoke" />
        </div>

        {label && (
          <p className="text-xs sm:text-sm font-mono font-semibold tracking-wide text-[var(--text-secondary)]">
            {label}
          </p>
        )}
      </div>
    </div>
  );
}
