import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import ru from './locales/ru.json';

export const SUPPORTED_LANGUAGES = ['en', 'ru'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export function normalizeLanguage(lng?: string): SupportedLanguage {
  if (lng?.toLowerCase().startsWith('ru')) {
    return 'ru';
  }
  return 'en';
}

function syncDocumentMetadata(lng: SupportedLanguage) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lng;
  document.title = i18n.t('meta.title', { lng });
  const desc = document.querySelector('meta[name="description"]');
  if (desc) {
    desc.setAttribute('content', i18n.t('meta.description', { lng }));
  }
}

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ru: { translation: ru },
    },
    fallbackLng: 'en',
    supportedLngs: [...SUPPORTED_LANGUAGES],
    load: 'languageOnly',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['querystring', 'localStorage', 'navigator'],
      lookupQuerystring: 'lang',
      lookupLocalStorage: 'idwick-lang',
      caches: ['localStorage'],
    },
  })
  .then(() => {
    syncDocumentMetadata(normalizeLanguage(i18n.resolvedLanguage));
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
