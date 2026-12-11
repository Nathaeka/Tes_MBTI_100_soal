import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { TRANSLATIONS_ID } from './translationsId.js';
import {
  PERSONALITY_GROUPS,
  PERSONALITY_TYPES,
  getPersonalityType as getPersonalityTypeId
} from '../data/personalityTypes.js';
import { DIMENSION_INFO } from '../utils/scoring.js';
import { getStoredLanguage, saveLanguage } from '../services/storageService.js';

const LanguageContext = createContext(null);

let enBundleCache = null;
let enBundlePromise = null;

// Assisted-by: Antigravity:gemini-4-hydrogen (2026-12-11)
export async function preloadLanguagePack(lang) {
  if (lang !== 'en') return null;
  if (enBundleCache) return enBundleCache;
  if (!enBundlePromise) {
    enBundlePromise = import('./enBundle.js')
      .then((mod) => {
        enBundleCache = mod;
        return mod;
      })
      .catch((err) => {
        enBundlePromise = null;
        throw err;
      });
  }
  return enBundlePromise;
}

function resolvePath(obj, path) {
  if (!obj || !path) return undefined;
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

function interpolate(template, params) {
  if (typeof template !== 'string' || !params) return template;
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    params[key] !== undefined && params[key] !== null ? String(params[key]) : `{${key}}`
  );
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => getStoredLanguage());
  const [enBundle, setEnBundle] = useState(() => enBundleCache);

  useEffect(() => {
    if (language === 'en' && !enBundle) {
      let active = true;
      preloadLanguagePack('en')
        .then((mod) => {
          if (active && mod) setEnBundle(mod);
        })
        .catch((err) => {
          console.error('[LanguageContext] Failed to load English pack:', err);
        });
      return () => {
        active = false;
      };
    }
    return undefined;
  }, [language, enBundle]);

  const setLanguage = useCallback(async (nextLang) => {
    const normalized = nextLang === 'en' ? 'en' : 'id';
    if (normalized === 'en' && !enBundleCache) {
      try {
        const mod = await preloadLanguagePack('en');
        if (mod) setEnBundle(mod);
      } catch (err) {
        console.error('[LanguageContext] Failed to load English pack:', err);
      }
    }
    setLanguageState(normalized);
    saveLanguage(normalized);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next = prev === 'en' ? 'id' : 'en';
      if (next === 'en' && !enBundleCache) {
        preloadLanguagePack('en')
          .then((mod) => {
            if (mod) setEnBundle(mod);
          })
          .catch((err) => {
            console.error('[LanguageContext] Failed to load English pack:', err);
          });
      }
      saveLanguage(next);
      return next;
    });
  }, []);

  const activeEnBundle = language === 'en' ? enBundle || enBundleCache : null;
  const dict = activeEnBundle ? activeEnBundle.TRANSLATIONS_EN : TRANSLATIONS_ID;

  // Keep <html lang> and page metadata synced without reload
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = dict.meta.title;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', dict.meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', dict.meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', dict.meta.description);
  }, [language, dict]);

  const locale = language === 'en' ? 'en-US' : 'id-ID';

  const t = useCallback(
    (path, params) => {
      let value = activeEnBundle ? resolvePath(activeEnBundle.TRANSLATIONS_EN, path) : undefined;
      if (value === undefined || value === null) {
        value = resolvePath(TRANSLATIONS_ID, path);
      }
      if (value === undefined || value === null) return path;
      return typeof value === 'string' ? interpolate(value, params) : value;
    },
    [activeEnBundle]
  );

  const getQuestionText = useCallback(
    (question) => {
      if (!question) return '';
      if (language === 'en' && activeEnBundle) {
        return activeEnBundle.getLocalizedQuestionStatement(question, 'en');
      }
      return typeof question.statement === 'string' ? question.statement.trim() : '';
    },
    [language, activeEnBundle]
  );

  const getPersonalityType = useCallback(
    (code) => {
      const cleanCode = (code || '').toUpperCase().trim();
      if (language === 'en' && activeEnBundle) {
        return activeEnBundle.PERSONALITY_TYPES_EN[cleanCode] || activeEnBundle.FALLBACK_TYPE_EN(cleanCode);
      }
      return getPersonalityTypeId(cleanCode);
    },
    [language, activeEnBundle]
  );

  const getAllPersonalityTypes = useCallback(() => {
    if (language === 'en' && activeEnBundle) {
      return Object.keys(PERSONALITY_TYPES).map(
        (code) => activeEnBundle.PERSONALITY_TYPES_EN[code] || PERSONALITY_TYPES[code]
      );
    }
    return Object.values(PERSONALITY_TYPES);
  }, [language, activeEnBundle]);

  const getPersonalityGroup = useCallback(
    (category) => {
      const base = PERSONALITY_GROUPS[category] || PERSONALITY_GROUPS.ANALYSTS;
      if (language === 'en' && activeEnBundle) {
        const enGroup =
          activeEnBundle.PERSONALITY_GROUPS_EN[category] || activeEnBundle.PERSONALITY_GROUPS_EN.ANALYSTS;
        return { ...base, ...enGroup };
      }
      return base;
    },
    [language, activeEnBundle]
  );

  const getDimensionInfo = useCallback(
    (axis) => {
      if (language === 'en' && activeEnBundle) {
        return activeEnBundle.DIMENSION_INFO_EN[axis] || DIMENSION_INFO[axis];
      }
      return DIMENSION_INFO[axis];
    },
    [language, activeEnBundle]
  );

  const getDimensionDetails = useCallback(
    (axis, idDetailsMap) => {
      if (language === 'en' && activeEnBundle) {
        return activeEnBundle.DIMENSION_DETAILS_EN[axis] || idDetailsMap?.[axis];
      }
      return idDetailsMap?.[axis];
    },
    [language, activeEnBundle]
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      dict,
      t,
      locale,
      getQuestionText,
      getPersonalityType,
      getAllPersonalityTypes,
      getPersonalityGroup,
      getDimensionInfo,
      getDimensionDetails
    }),
    [
      language,
      setLanguage,
      toggleLanguage,
      dict,
      t,
      locale,
      getQuestionText,
      getPersonalityType,
      getAllPersonalityTypes,
      getPersonalityGroup,
      getDimensionInfo,
      getDimensionDetails
    ]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
