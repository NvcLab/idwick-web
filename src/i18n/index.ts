import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import ru from './locales/ru.json';

export const SUPPORTED_LANGUAGES = ['en', 'ru'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];
export type TextDirection = 'ltr' | 'rtl';

export function normalizeLanguage(lng?: string): SupportedLanguage {
  if (lng?.toLowerCase().startsWith('ru')) {
    return 'ru';
  }
  return 'en';
}

export function resolveDirection(search?: string): TextDirection {
  const query =
    search !== undefined
      ? search
      : typeof window !== 'undefined'
        ? window.location.search
        : '';
  const params = new URLSearchParams(query);
  if (params.get('dir')?.toLowerCase() === 'rtl') {
    return 'rtl';
  }
  return 'ltr';
}

export function syncDocumentMetadata(lng: SupportedLanguage, dir?: TextDirection) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lng;
  document.documentElement.dir = dir ?? resolveDirection();
  document.title = i18n.t('meta.title', { lng });
  const desc = document.querySelector('meta[name="description"]');
  if (desc) {
    desc.setAttribute('content', i18n.t('meta.description', { lng }));
  }
}

const isBrowser = typeof window !== 'undefined';

if (isBrowser) {
  i18n.use(LanguageDetector);
}

void i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ru: { translation: ru },
    },
    lng: isBrowser ? undefined : 'en',
    fallbackLng: 'en',
    supportedLngs: [...SUPPORTED_LANGUAGES],
    load: 'languageOnly',
    interpolation: {
      escapeValue: false,
    },
    detection: isBrowser
      ? {
          order: ['querystring', 'localStorage', 'navigator'],
          lookupQuerystring: 'lang',
          lookupLocalStorage: 'idwick-lang',
          caches: ['localStorage'],
        }
      : undefined,
  })
  .then(() => {
    if (isBrowser) {
      syncDocumentMetadata(normalizeLanguage(i18n.resolvedLanguage));
    }
  });

i18n.on('languageChanged', (lng) => {
  syncDocumentMetadata(normalizeLanguage(lng));
});

export function setAppLanguage(lng: SupportedLanguage) {
  void i18n.changeLanguage(lng);
  if (typeof window !== 'undefined') {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lng);
    window.history.replaceState(null, '', url.toString());
  }
}

export default i18n;
