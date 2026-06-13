// backend/routes/locales.js
const express = require('express');
const router = express.Router();

/**
 * GET /locales/:lang
 * Returns translations grouped by namespace:
 * { lang, translations: { namespace1: { key: value }, namespace2: { ... } } }
 */
router.get('/:lang', async (req, res) => {
  const db = req.app.locals.db;
  const lang = req.params.lang;
  try {
    const rows = await db.collection('translations').find({ lang }).toArray();
    const result = {};
    rows.forEach(r => {
      const ns = r.namespace || 'translation';
      result[ns] = result[ns] || {};
      result[ns][r.key] = r.value;
    });
    // short cache for demo; tune for prod and use ETag/Last-Modified
    res.set('Cache-Control', 'public, max-age=60');
    res.json({ lang, translations: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch translations' });
  }
});

/**
 * GET /locales/:lang/:namespace
 * Returns translations for a single namespace:
 * { lang, namespace, translations: { key: value } }
 */
router.get('/:lang/:namespace', async (req, res) => {
  const db = req.app.locals.db;
  const { lang, namespace } = req.params;
  try {
    const rows = await db.collection('translations').find({ lang, namespace }).toArray();
    const result = {};
    rows.forEach(r => { result[r.key] = r.value; });
    res.set('Cache-Control', 'public, max-age=60');
    res.json({ lang, namespace, translations: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch namespace translations' });
  }
});

/**
 * GET /locales/:lang/keys/:key
 * Backwards-compatible single-key lookup (no namespace)
 * Returns { found: true, value } or 404 { found: false }
 */
router.get('/:lang/keys/:key', async (req, res) => {
  const db = req.app.locals.db;
  const { lang, key } = req.params;
  try {
    const doc = await db.collection('translations').findOne({ lang, key });
    if (!doc) return res.status(404).json({ found: false });
    res.json({ found: true, value: doc.value, namespace: doc.namespace || 'translation' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch translation' });
  }
});

/**
 * GET /locales/:lang/namespace/:namespace/keys/:key
 * Single-key lookup with namespace
 * Returns { found: true, value } or 404
 */
router.get('/:lang/namespace/:namespace/keys/:key', async (req, res) => {
  const db = req.app.locals.db;
  const { lang, namespace, key } = req.params;
  try {
    const doc = await db.collection('translations').findOne({ lang, namespace, key });
    if (!doc) return res.status(404).json({ found: false });
    res.json({ found: true, value: doc.value });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch translation' });
  }
});

/**
 * POST /locales
 * Upsert a single translation.
 * Body: { key, lang, value, namespace? }
 * Returns { ok: true, key, lang, namespace, updatedAt }
 */
router.post('/', async (req, res) => {
  const db = req.app.locals.db;
  const { key, lang, value, namespace = 'translation' } = req.body;
  if (!key || !lang || typeof value === 'undefined') {
    return res.status(400).json({ error: 'key, lang, value required' });
  }
  try {
    const now = new Date();
    await db.collection('translations').updateOne(
      { key, lang, namespace },
      { $set: { value, updatedAt: now } },
      { upsert: true }
    );
    res.json({ ok: true, key, lang, namespace, updatedAt: now });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save translation' });
  }
});

/**
 * POST /locales/bulk
 * Bulk upsert multiple translations in one request.
 * Body: { entries: [ { key, lang, value, namespace? }, ... ] }
 * Returns summary { upserted: n, errors: [...] }
 */
router.post('/bulk', async (req, res) => {
  const db = req.app.locals.db;
  const { entries } = req.body;
  if (!Array.isArray(entries) || entries.length === 0) {
    return res.status(400).json({ error: 'entries array required' });
  }
  const now = new Date();
  const bulkOps = entries.map(e => {
    const ns = e.namespace || 'translation';
    return {
      updateOne: {
        filter: { key: e.key, lang: e.lang, namespace: ns },
        update: { $set: { value: e.value, updatedAt: now } },
        upsert: true
      }
    };
  });
  try {
    const result = await db.collection('translations').bulkWrite(bulkOps, { ordered: false });
    res.json({ ok: true, result: { matchedCount: result.matchedCount, upsertedCount: result.upsertedCount } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Bulk upsert failed', details: err.message });
  }
});

/**
 * GET /locales/list-langs
 * Returns list of languages available in DB (useful for UI language selector)
 * { langs: ['en','es','fr', ...] }
 */
router.get('/list/langs', async (req, res) => {
  const db = req.app.locals.db;
  try {
    const langs = await db.collection('translations').distinct('lang');
    res.json({ langs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to list languages' });
  }
});

module.exports = router;
