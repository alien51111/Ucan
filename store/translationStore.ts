import { create } from 'zustand';
import arData from '../locales/ar.json';
import enData from '../locales/en.json';

type Language = 'ar' | 'en';

const translations: Record<Language, any> = {
  ar: arData,
  en: enData,
};

interface TranslationState {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string, replacements?: Record<string, string | number>) => string;
  localize: (field: any) => string;
}

const getStoredLang = (): Language => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('ucan_lang');
    if (stored === 'ar' || stored === 'en') {
      return stored as Language;
    }
  }
  return 'ar'; // Arabic-first default
};

const updateDocumentAttributes = (lang: Language) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }
};

// Initialize on load
updateDocumentAttributes(getStoredLang());

export const useTranslationStore = create<TranslationState>((set, get) => ({
  lang: getStoredLang(),
  setLang: (lang: Language) => {
    localStorage.setItem('ucan_lang', lang);
    updateDocumentAttributes(lang);
    set({ lang });
  },
  t: (keyPath: string, replacements?: Record<string, string | number>): string => {
    const currentLang = get().lang;
    const langData = translations[currentLang];
    
    // Resolve nested keys e.g. "common.hub"
    const keys = keyPath.split('.');
    let value = langData;
    for (const key of keys) {
      if (value && typeof value === 'object' && key in value) {
        value = value[key];
      } else {
        value = undefined;
        break;
      }
    }

    if (typeof value !== 'string') {
      // Fallback to key itself
      return keyPath;
    }

    // Handle optional replacements like {name} or {score}
    let result = value;
    if (replacements) {
      Object.entries(replacements).forEach(([k, v]) => {
        result = result.replace(new RegExp(`{${k}}`, 'g'), String(v));
      });
    }

    return result;
  },
  localize: (field: any): string => {
    if (!field) return '';
    const currentLang = get().lang;
    if (typeof field === 'object') {
      return field[currentLang] || field['ar'] || field['en'] || '';
    }
    return String(field);
  },
}));
