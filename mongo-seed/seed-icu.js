// mongo-seed/seed-icu.js
const { MongoClient } = require('mongodb');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'localization_demo';

const entries = [
  { key: 'user.greeting', lang: 'en', namespace: 'demo', value: 'Hello, {name}' },
  { key: 'user.greeting', lang: 'fr', namespace: 'demo', value: 'Bonjour, {name}' },
  { key: 'items.count', lang: 'en', namespace: 'demo', value: '{count, plural, =0 {You have no items} one {You have # item} other {You have # items}}' },
  { key: 'items.count', lang: 'ru', namespace: 'demo', value: '{count, plural, one {У вас # предмет} few {У вас # предмета} many {У вас # предметов} other {У вас # предмета}}' },
  { key: 'user.roleMessage', lang: 'en', namespace: 'demo', value: '{role, select, admin {Welcome, admin} guest {Welcome, guest} other {Welcome, user}}' },
  { key: 'rtl.sample', lang: 'ar', namespace: 'demo', value: 'هذا نص تجريبي لعرض اتجاه من اليمين إلى اليسار' },
  { key: 'rtl.sample', lang: 'en', namespace: 'demo', value: 'This is a sample text to test RTL behavior' }
];

async function seed() {
  const client = new MongoClient(MONGO_URI);
  try {
    await client.connect();
    const db = client.db(DB_NAME);
    const col = db.collection('translations');
    const now = new Date();
    for (const e of entries) {
      await col.updateOne(
        { key: e.key, lang: e.lang, namespace: e.namespace },
        { $set: { value: e.value, updatedAt: now } },
        { upsert: true }
      );
      console.log('Upserted', e.lang, e.namespace, e.key);
    }
    console.log('ICU seed complete');
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

seed();
