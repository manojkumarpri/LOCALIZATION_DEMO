// frontend/src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ICU from 'i18next-icu';
import translationBackend from './services/translationBackend';

const DEFAULT_LANG = 'en';

i18n
  .use(ICU) // ICU plugin must be registered before react-i18next
  .use(initReactI18next)
  .init({
    lng: DEFAULT_LANG,
    fallbackLng: 'en',
    debug: false,
    interpolation: { escapeValue: false },
    resources: {}, // loaded dynamically
    // optional ICU options:
    icu: { 
      // memoize: true // enable if you want to cache parsed ICU messages
    }
  });

/**
 * loadLocale(lang)
 * - fetches translations grouped by namespace from backend
 * - adds each namespace bundle to i18n
 * - returns the loaded data object
 */
// frontend/src/i18n.js — replace loadLocale with this
export async function loadLocale(lang) {
  const code = (lang || 'en').split('-')[0];

  // If the default namespace is already present, assume loaded
  if (i18n.hasResourceBundle(code, 'translation')) {
    return i18n.getDataByLanguage(code);
  }

  try {
    const data = await translationBackend.fetchTranslations(code); // { translations: { ns: { key: value } } }
    const translations = (data && data.translations) || {};

    // Ensure default namespace exists to avoid missing keys
    if (!translations.translation) translations.translation = {};

    Object.keys(translations).forEach(ns => {
      const bundle = translations[ns] || {};
      if (!i18n.hasResourceBundle(code, ns)) {
        i18n.addResourceBundle(code, ns, bundle, true, true);
      } else {
        const existing = i18n.getResourceBundle(code, ns) || {};
        i18n.addResourceBundle(code, ns, { ...existing, ...bundle }, true, true);
      }
    });

    return translations;
  } catch (err) {
    console.error('loadLocale failed for', code, err);
    throw err;
  }
}



export default i18n;
