// frontend/src/services/translationBackend.js
const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000';

// frontend/src/services/translationBackend.js
async function fetchTranslations(lang) {
  const res = await fetch(`${API_BASE}/locales/${lang}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch translations');
  return res.json();
}


async function fetchNamespace(lang, namespace) {
  const res = await fetch(`${API_BASE}/locales/${lang}/${namespace}`);
  if (!res.ok) throw new Error('Failed to fetch namespace');
  return res.json();
}

async function listLangs() {
  const res = await fetch(`${API_BASE}/locales/list/langs`);
  if (!res.ok) throw new Error('Failed to list langs');
  return res.json();
}

export default { fetchTranslations, fetchNamespace, listLangs };
