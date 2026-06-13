// frontend/src/App.js
import React, { useEffect, useState } from 'react';
import i18n, { loadLocale } from './i18n';
import { useTranslation } from 'react-i18next';
import LanguageSelector from './components/LanguageSelector';
import AppRoutes from './routes';
// add a link or route to /icu-demo
import { getLangMeta } from './config/languages';
function detectBrowserLang() {
  const nav = navigator;
  const lang = (nav.languages && nav.languages[0]) || nav.language || nav.userLanguage;
  if (!lang) return 'en';
  return lang.split('-')[0]; // e.g., 'en-US' -> 'en'
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [currentLang, setCurrentLang] = useState(i18n.language);

 useEffect(() => {
  async function init() {
    const saved = localStorage.getItem('preferred_lang');
    const browserLang = (navigator.language || 'en').split('-')[0];
    const langToLoad = saved || browserLang || 'en';

    try {
      await loadLocale(langToLoad);          // ensure bundles are added
      await i18n.changeLanguage(langToLoad); // change only after bundles exist
      document.documentElement.lang = langToLoad;
      document.documentElement.dir = getLangMeta(langToLoad).dir || 'ltr';
      setCurrentLang(langToLoad);
    } catch (err) {
      // fallback to english if initial load fails
      await loadLocale('en');
      await i18n.changeLanguage('en');
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
      setCurrentLang('en');
    } finally {
      setReady(true);
    }
  }
  init();
}, []);


// App.js (or wherever onChangeLang lives)
async function onChangeLang(lang) {
  const meta = getLangMeta(lang) || getLangMeta('en');
  try {
    // Always try to fetch bundles (this will merge if already present)
    await loadLocale(lang);

    // If the language is already active, i18next.changeLanguage may be a no-op.
    // Force reload of resources for the language and namespaces, then trigger changeLanguage.
    const namespaces = Object.keys(i18n.getResourceBundle(lang, 'translation') || {})
      .concat(Object.keys(i18n.getResourceBundle(lang, 'demo') || []));
    // If you have dynamic namespaces, compute them from the backend response instead.

    // Use reloadResources to force i18next to re-read bundles (works even if same lang)
    // Note: reloadResources accepts (langs, namespaces, callback)
    i18n.reloadResources([lang], undefined, () => {
      i18n.changeLanguage(lang);
    });

    // persist and apply direction
    localStorage.setItem('preferred_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir || 'ltr';
    setCurrentLang(lang);
  } catch (err) {
    console.error('Language change failed', err);
    // fallback to english
    await loadLocale('en');
    i18n.changeLanguage('en');
    setCurrentLang('en');
  }
}

  // onReload forces a reload of the current language
  async function onReloadLang(lang) {
    const meta = getLangMeta(lang || currentLang);
    try {
      // fetch and merge bundles (loadLocale will no-op if already present)
      await loadLocale(meta.code);
      // force i18next to re-evaluate resources and re-render
      i18n.reloadResources([meta.code], undefined, () => {
        i18n.changeLanguage(meta.code);
      });
      console.log('Reloaded language', meta.code);
    } catch (err) {
      console.error('Reload failed', err);
    }
  }

  if (!ready) return <div>Loading…</div>;

  return (
    <div style={{ padding: 20 }}>
      <LanguageSelector current={currentLang} onChange={onChangeLang}         onReload={onReloadLang}/>
      <AppRoutes />
    </div>
  );
}
