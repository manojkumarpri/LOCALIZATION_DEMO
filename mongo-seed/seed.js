// mongo-seed/seed.js
const { MongoClient } = require('mongodb');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'localization_demo';

const translations = [
  // English (en)
  { key: 'home.title', lang: 'en', value: 'Welcome to My App' },
  { key: 'home.subtitle', lang: 'en', value: 'Make your app global' },
  { key: 'nav.home', lang: 'en', value: 'Home' },
  { key: 'nav.about', lang: 'en', value: 'About' },
  { key: 'button.save', lang: 'en', value: 'Save' },
  { key: 'button.cancel', lang: 'en', value: 'Cancel' },
  { key: 'user.greeting', lang: 'en', value: 'Hello, {{name}}' },
  { key: 'items.count', lang: 'en', value: 'You have {{count}} items' },
  { key: 'error.network', lang: 'en', value: 'Network error. Try again.' },
  { key: 'footer.copy', lang: 'en', value: '© 2026 My Company' },

  // Spanish (es)
  { key: 'home.title', lang: 'es', value: 'Bienvenido a Mi App' },
  { key: 'home.subtitle', lang: 'es', value: 'Haz tu aplicación global' },
  { key: 'nav.home', lang: 'es', value: 'Inicio' },
  { key: 'nav.about', lang: 'es', value: 'Acerca de' },
  { key: 'button.save', lang: 'es', value: 'Guardar' },
  { key: 'button.cancel', lang: 'es', value: 'Cancelar' },
  { key: 'user.greeting', lang: 'es', value: 'Hola, {{name}}' },
  { key: 'items.count', lang: 'es', value: 'Tienes {{count}} elementos' },
  { key: 'error.network', lang: 'es', value: 'Error de red. Intenta de nuevo.' },
  { key: 'footer.copy', lang: 'es', value: '© 2026 Mi Empresa' },

  // French (fr)
  { key: 'home.title', lang: 'fr', value: 'Bienvenue sur mon application' },
  { key: 'home.subtitle', lang: 'fr', value: 'Rendez votre application mondiale' },
  { key: 'nav.home', lang: 'fr', value: 'Accueil' },
  { key: 'nav.about', lang: 'fr', value: 'À propos' },
  { key: 'button.save', lang: 'fr', value: 'Enregistrer' },
  { key: 'button.cancel', lang: 'fr', value: 'Annuler' },
  { key: 'user.greeting', lang: 'fr', value: 'Bonjour, {{name}}' },
  { key: 'items.count', lang: 'fr', value: 'Vous avez {{count}} éléments' },
  { key: 'error.network', lang: 'fr', value: 'Erreur réseau. Réessayez.' },
  { key: 'footer.copy', lang: 'fr', value: '© 2026 Mon Entreprise' },

  // German (de)
  { key: 'home.title', lang: 'de', value: 'Willkommen in meiner App' },
  { key: 'home.subtitle', lang: 'de', value: 'Machen Sie Ihre App global' },
  { key: 'nav.home', lang: 'de', value: 'Start' },
  { key: 'nav.about', lang: 'de', value: 'Über' },
  { key: 'button.save', lang: 'de', value: 'Speichern' },
  { key: 'button.cancel', lang: 'de', value: 'Abbrechen' },
  { key: 'user.greeting', lang: 'de', value: 'Hallo, {{name}}' },
  { key: 'items.count', lang: 'de', value: 'Sie haben {{count}} Elemente' },
  { key: 'error.network', lang: 'de', value: 'Netzwerkfehler. Erneut versuchen.' },
  { key: 'footer.copy', lang: 'de', value: '© 2026 Mein Unternehmen' },

  // Hindi (hi)
  { key: 'home.title', lang: 'hi', value: 'मेरे ऐप में आपका स्वागत है' },
  { key: 'home.subtitle', lang: 'hi', value: 'अपने ऐप को वैश्विक बनाएं' },
  { key: 'nav.home', lang: 'hi', value: 'होम' },
  { key: 'nav.about', lang: 'hi', value: 'हमारे बारे में' },
  { key: 'button.save', lang: 'hi', value: 'सहेजें' },
  { key: 'button.cancel', lang: 'hi', value: 'रद्द करें' },
  { key: 'user.greeting', lang: 'hi', value: 'नमस्ते, {{name}}' },
  { key: 'items.count', lang: 'hi', value: 'आपके पास {{count}} आइटम हैं' },
  { key: 'error.network', lang: 'hi', value: 'नेटवर्क त्रुटि। पुनः प्रयास करें।' },
  { key: 'footer.copy', lang: 'hi', value: '© 2026 मेरी कंपनी' },

  // Chinese Simplified (zh)
  { key: 'home.title', lang: 'zh', value: '欢迎使用我的应用' },
  { key: 'home.subtitle', lang: 'zh', value: '让您的应用走向全球' },
  { key: 'nav.home', lang: 'zh', value: '主页' },
  { key: 'nav.about', lang: 'zh', value: '关于' },
  { key: 'button.save', lang: 'zh', value: '保存' },
  { key: 'button.cancel', lang: 'zh', value: '取消' },
  { key: 'user.greeting', lang: 'zh', value: '你好，{{name}}' },
  { key: 'items.count', lang: 'zh', value: '您有 {{count}} 个项目' },
  { key: 'error.network', lang: 'zh', value: '网络错误。请重试。' },
  { key: 'footer.copy', lang: 'zh', value: '© 2026 我的公司' },

  // Japanese (ja)
  { key: 'home.title', lang: 'ja', value: '私のアプリへようこそ' },
  { key: 'home.subtitle', lang: 'ja', value: 'アプリをグローバルにしましょう' },
  { key: 'nav.home', lang: 'ja', value: 'ホーム' },
  { key: 'nav.about', lang: 'ja', value: '約' },
  { key: 'button.save', lang: 'ja', value: '保存' },
  { key: 'button.cancel', lang: 'ja', value: 'キャンセル' },
  { key: 'user.greeting', lang: 'ja', value: 'こんにちは、{{name}}' },
  { key: 'items.count', lang: 'ja', value: 'あなたは {{count}} 件のアイテムを持っています' },
  { key: 'error.network', lang: 'ja', value: 'ネットワークエラー。再試行してください。' },
  { key: 'footer.copy', lang: 'ja', value: '© 2026 私の会社' },

  // Arabic (ar)
  { key: 'home.title', lang: 'ar', value: 'مرحبًا بك في تطبيقي' },
  { key: 'home.subtitle', lang: 'ar', value: 'اجعل تطبيقك عالميًا' },
  { key: 'nav.home', lang: 'ar', value: 'الرئيسية' },
  { key: 'nav.about', lang: 'ar', value: 'حول' },
  { key: 'button.save', lang: 'ar', value: 'حفظ' },
  { key: 'button.cancel', lang: 'ar', value: 'إلغاء' },
  { key: 'user.greeting', lang: 'ar', value: 'مرحبًا، {{name}}' },
  { key: 'items.count', lang: 'ar', value: 'لديك {{count}} عناصر' },
  { key: 'error.network', lang: 'ar', value: 'خطأ في الشبكة. حاول مرة أخرى.' },
  { key: 'footer.copy', lang: 'ar', value: '© 2026 شركتي' },

  // Portuguese (pt)
  { key: 'home.title', lang: 'pt', value: 'Bem-vindo ao Meu App' },
  { key: 'home.subtitle', lang: 'pt', value: 'Torne seu app global' },
  { key: 'nav.home', lang: 'pt', value: 'Início' },
  { key: 'nav.about', lang: 'pt', value: 'Sobre' },
  { key: 'button.save', lang: 'pt', value: 'Salvar' },
  { key: 'button.cancel', lang: 'pt', value: 'Cancelar' },
  { key: 'user.greeting', lang: 'pt', value: 'Olá, {{name}}' },
  { key: 'items.count', lang: 'pt', value: 'Você tem {{count}} itens' },
  { key: 'error.network', lang: 'pt', value: 'Erro de rede. Tente novamente.' },
  { key: 'footer.copy', lang: 'pt', value: '© 2026 Minha Empresa' },

  // Russian (ru)
  { key: 'home.title', lang: 'ru', value: 'Добро пожаловать в мое приложение' },
  { key: 'home.subtitle', lang: 'ru', value: 'Сделайте ваше приложение глобальным' },
  { key: 'nav.home', lang: 'ru', value: 'Главная' },
  { key: 'nav.about', lang: 'ru', value: 'О нас' },
  { key: 'button.save', lang: 'ru', value: 'Сохранить' },
  { key: 'button.cancel', lang: 'ru', value: 'Отмена' },
  { key: 'user.greeting', lang: 'ru', value: 'Здравствуйте, {{name}}' },
  { key: 'items.count', lang: 'ru', value: 'У вас {{count}} элементов' },
  { key: 'error.network', lang: 'ru', value: 'Ошибка сети. Попробуйте снова.' },
  { key: 'footer.copy', lang: 'ru', value: '© 2026 Моя компания' }
];

async function seed() {
  const client = new MongoClient(MONGO_URI);
  try {
    await client.connect();
    const db = client.db(DB_NAME);
    const col = db.collection('translations');
    await col.deleteMany({});
    await col.insertMany(translations);
    console.log('Seeded translations for languages: en, es, fr, de, hi, zh, ja, ar, pt, ru');
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

seed();
