import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { TRANSLATIONS } from './translations.js';
import { getLocalizedQuestionStatement } from './questionsEn.js';
import {
  DIMENSION_INFO_EN,
  PERSONALITY_GROUPS_EN,
  PERSONALITY_TYPES_EN,
  FALLBACK_TYPE_EN,
  DIMENSION_DETAILS_EN
} from './personalityTypesEn.js';
import {
  PERSONALITY_GROUPS,
  PERSONALITY_TYPES,
  getPersonalityType as getPersonalityTypeId
} from '../data/personalityTypes.js';
import { DIMENSION_INFO } from '../utils/scoring.js';
import { getStoredLanguage, saveLanguage } from '../services/storageService.js';

const LanguageContext = createContext(null);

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

  const setLanguage = useCallback((nextLang) => {
    const normalized = nextLang === 'en' ? 'en' : 'id';
    setLanguageState(normalized);
    saveLanguage(normalized);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next = prev === 'en' ? 'id' : 'en';
      saveLanguage(next);
      return next;
    });
  }, []);

  // Keep <html lang> and page metadata synced without reload
  useEffect(() => {
    const dict = TRANSLATIONS[language] || TRANSLATIONS.id;
    document.documentElement.lang = language;
    document.title = dict.meta.title;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', dict.meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', dict.meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', dict.meta.description);
  }, [language]);

  const dict = TRANSLATIONS[language] || TRANSLATIONS.id;
  const locale = language === 'en' ? 'en-US' : 'id-ID';

  const t = useCallback(
    (path, params) => {
      let value = resolvePath(TRANSLATIONS[language], path);
      if (value === undefined || value === null) {
        value = resolvePath(TRANSLATIONS.id, path);
      }
      if (value === undefined || value === null) return path;
      return typeof value === 'string' ? interpolate(value, params) : value;
    },
    [language]
  );

  const getQuestionText = useCallback(
    (question) => getLocalizedQuestionStatement(question, language),
    [language]
  );

  const getPersonalityType = useCallback(
    (code) => {
      const cleanCode = (code || '').toUpperCase().trim();
      if (language === 'en') {
        return PERSONALITY_TYPES_EN[cleanCode] || FALLBACK_TYPE_EN(cleanCode);
      }
      return getPersonalityTypeId(cleanCode);
    },
    [language]
  );

  const getAllPersonalityTypes = useCallback(() => {
    if (language === 'en') {
      return Object.keys(PERSONALITY_TYPES).map(
        (code) => PERSONALITY_TYPES_EN[code] || PERSONALITY_TYPES[code]
      );
    }
    return Object.values(PERSONALITY_TYPES);
  }, [language]);

  const getPersonalityGroup = useCallback(
    (category) => {
      const base = PERSONALITY_GROUPS[category] || PERSONALITY_GROUPS.ANALYSTS;
      if (language === 'en') {
        const enGroup = PERSONALITY_GROUPS_EN[category] || PERSONALITY_GROUPS_EN.ANALYSTS;
        return { ...base, ...enGroup };
      }
      return base;
    },
    [language]
  );

  const getDimensionInfo = useCallback(
    (axis) => {
      if (language === 'en') {
        return DIMENSION_INFO_EN[axis] || DIMENSION_INFO[axis];
      }
      return DIMENSION_INFO[axis];
    },
    [language]
  );

  const getDimensionDetails = useCallback(
    (axis, idDetailsMap) => {
      if (language === 'en') {
        return DIMENSION_DETAILS_EN[axis] || idDetailsMap?.[axis];
      }
      return idDetailsMap?.[axis];
    },
    [language]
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
