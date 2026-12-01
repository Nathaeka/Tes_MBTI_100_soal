/* From Uiverse.io by alexmaracinaru - https://uiverse.io/alexmaracinaru/heavy-baboon-91 */
/* MIT License, Copyright (c) andrew-demchenk0 (A), alexmaracinaru (Alex Maracinaru) */

import React from 'react';

export default function PageTransitionLoader({ phase = 'idle', isDark = false, label = 'Loading...' }) {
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
      <span className="sr-only">{label}</span>
      <div className="psychora-pyramid-loader" aria-hidden="true">
        <div className="psychora-pyramid-loader__wrapper">
          <span className="psychora-pyramid-loader__side psychora-pyramid-loader__side--1" />
          <span className="psychora-pyramid-loader__side psychora-pyramid-loader__side--2" />
          <span className="psychora-pyramid-loader__side psychora-pyramid-loader__side--3" />
          <span className="psychora-pyramid-loader__side psychora-pyramid-loader__side--4" />
          <span className="psychora-pyramid-loader__shadow" />
        </div>
      </div>
    </div>
  );
}
