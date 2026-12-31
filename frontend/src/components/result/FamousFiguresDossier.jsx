// Assisted-by: Antigravity:gemini-4-hydrogen (2026-12-11)
import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { User, Sparkles } from 'lucide-react';

const portraitCache = new Map();
let figuresByTypeCache = null;

function getInitials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

function FigurePortrait({ name, wikiSlug }) {
  const [imgUrl, setImgUrl] = useState(() => portraitCache.get(wikiSlug) || null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!wikiSlug) return undefined;
    if (portraitCache.has(wikiSlug)) {
      setImgUrl(portraitCache.get(wikiSlug));
      return undefined;
    }

    const controller = new AbortController();
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiSlug)}`, {
      signal: controller.signal
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const src = data?.thumbnail?.source || null;
        if (src) {
          portraitCache.set(wikiSlug, src);
          setImgUrl(src);
        } else {
          setFailed(true);
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setFailed(true);
        }
      });

    return () => controller.abort();
  }, [wikiSlug]);

  if (imgUrl && !failed) {
    return (
      <img
        src={imgUrl}
        alt={name}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#6D2E46]/18 via-[var(--bg-surface-muted)] to-[#2E6F73]/20 text-[var(--text-primary)] select-none">
      <span className="font-mono text-2xl font-black tracking-tight text-[#6D2E46] dark:text-[#D8A1B4]">
        {getInitials(name)}
      </span>
      <User className="w-3.5 h-3.5 mt-1 opacity-45" />
    </div>
  );
}

export default function FamousFiguresDossier({
  typeCode,
  language = 'id',
  title,
  subtitle,
  note,
  exampleLabel
}) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [figuresByType, setFiguresByType] = useState(() => figuresByTypeCache);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    if (figuresByTypeCache) return undefined;
    let active = true;
    import('../../data/famousFigures.js')
      .then((mod) => {
        figuresByTypeCache = mod.FAMOUS_FIGURES_BY_TYPE;
        if (active) setFiguresByType(mod.FAMOUS_FIGURES_BY_TYPE);
      })
      .catch((err) => {
        console.error('[FamousFiguresDossier] Failed to load figures:', err);
        if (active) setLoadFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loadFailed) return null;

  if (!figuresByType) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5" aria-busy="true">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-52 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] animate-pulse"
          />
        ))}
      </div>
    );
  }

  const figures = figuresByType[typeCode] || [];

  if (figures.length === 0) return null;

  const resolvedExampleLabel =
    exampleLabel || (language === 'en' ? 'Notable Real-World Example' : 'Jejak & Contoh Nyata');

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="space-y-1">
          <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#6D2E46] dark:text-[#D8A1B4]" />
            <span>{title}</span>
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            {subtitle}
          </p>
        </div>
        <span className="text-[11px] font-mono text-[var(--text-secondary)]">
          {note}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {figures.map((fig, idx) => {
          const isSelected = selectedIdx === idx;
          const role = language === 'en' ? fig.roleEn : fig.roleId;
          const reason = language === 'en' ? fig.reasonEn : fig.reasonId;
          const example = language === 'en' ? fig.exampleEn : fig.exampleId;

          return (
            <motion.article
              key={fig.name}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedIdx(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedIdx(idx);
                }
              }}
              className={`group rounded-2xl border overflow-hidden transition-all duration-200 cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D2E46] ${
                isSelected
                  ? 'bg-[var(--bg-canvas)] border-[#6D2E46] dark:border-[#D8A1B4]/60 shadow-md -translate-y-0.5'
                  : 'bg-[var(--bg-canvas)] border-[var(--border-subtle)] hover:border-[#6D2E46]/45 dark:hover:border-[#D8A1B4]/40 hover:-translate-y-0.5'
              }`}
            >
              {/* Portrait + Identity Header */}
              <div className="p-4 flex items-center gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-xl overflow-hidden border border-[var(--border-subtle)] shrink-0 bg-[var(--bg-surface-muted)]">
                  <FigurePortrait name={fig.name} wikiSlug={fig.wikiSlug} />
                </div>

                <div className="min-w-0 space-y-1">
                  <span className="inline-block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2E6F73] dark:text-[#6FB3B8]">
                    {fig.era}
                  </span>
                  <h4 className="font-bold text-sm sm:text-base text-[var(--text-primary)] leading-snug truncate">
                    {fig.name}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] leading-snug line-clamp-2">
                    {role}
                  </p>
                </div>
              </div>

              {/* Why they share this MBTI archetype + Concrete Example */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3.5">
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {reason}
                </p>

                {example && (
                  <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1">
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#6D2E46] dark:text-[#D8A1B4]">
                      {resolvedExampleLabel}
                    </span>
                    <p className="text-xs text-[var(--text-primary)] leading-relaxed">
                      {example}
                    </p>
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
