import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    nav_home: 'Home',
    nav_creations: 'Creations',
    nav_archive: 'Archive',
    nav_network: 'Network',
    nav_philosophy: 'Philosophy',
    nav_culture: 'Culture',
    nav_mission: 'Mission',
    nav_support: 'Support',
    nav_support_sanctuary: 'Support Sanctuary',
    nav_english: 'English',
    nav_francais: 'Français',
    nav_espanol: 'Español',
    nav_deutsch: 'Deutsch',
    nav_italiano: 'Italiano',
    nav_portugues: 'Português',
    nav_japanese: '日本語',
    nav_chinese: '中文',
    hero_headline: 'Music born between human soul and machine mind.',
    hero_subheadline: 'THE SANCTUARY',
    hero_intro: 'Discover a new era of auditory experience where artificial intelligence meets profound human emotion.',
    hero_cta: 'Listen Now',
    audio_title: 'The Archive',
    audio_text: 'Explore our collection of generative masterpieces.',
    audio_error: 'Failed to load the archive.',
    audio_retry: 'Try Again',
    audio_empty: 'The archive is currently empty.',
    ai_title: 'Why AI?',
    ai_text: 'We believe artificial intelligence is not a replacement for human creativity, but a new instrument capable of translating complex emotions into unprecedented sonic landscapes.',
    about_title: 'About The Sanctuary',
    about_text: 'A dedicated space for the preservation and exploration of synthetic and human-assisted compositions.',
    donation_title: 'Support Our Mission',
    donation_text: 'Help us maintain this sanctuary of sound. Your contribution ensures the continued creation and hosting of these unique auditory experiences.',
    donation_accept: 'We accept secure donations via Stripe, PayPal, and Cryptocurrency.',
    meta_title: 'The Sanctuary | AI Generated Music',
    meta_desc: 'Discover a new era of auditory experience where artificial intelligence meets profound human emotion.'
  },
  de: {
    nav_home: 'Startseite',
    nav_creations: 'Kreationen',
    nav_archive: 'Archiv',
    nav_network: 'Netzwerk',
    nav_philosophy: 'Philosophie',
    nav_culture: 'Kultur',
    nav_mission: 'Mission',
    nav_support: 'Unterstützen',
    nav_support_sanctuary: 'Heiligtum Unterstützen',
    nav_english: 'English',
    nav_francais: 'Français',
    nav_espanol: 'Español',
    nav_deutsch: 'Deutsch',
    nav_italiano: 'Italiano',
    nav_portugues: 'Português',
    nav_japanese: '日本語',
    nav_chinese: '中文',
    hero_headline: 'Musik, geboren zwischen menschlicher Seele und maschinellem Verstand.',
    hero_subheadline: 'DAS HEILIGTUM',
    hero_intro: 'Entdecken Sie eine neue Ära der Hörerfahrung, in der künstliche Intelligenz auf tiefe menschliche Emotionen trifft.',
    hero_cta: 'Jetzt Reinhören',
    audio_title: 'Das Archiv',
    audio_text: 'Erkunden Sie unsere Sammlung generativer Meisterwerke.',
    audio_error: 'Das Archiv konnte nicht geladen werden.',
    audio_retry: 'Erneut versuchen',
    audio_empty: 'Das Archiv ist derzeit leer.',
    ai_title: 'Warum KI?',
    ai_text: 'Wir glauben, dass künstliche Intelligenz kein Ersatz für menschliche Kreativität ist, sondern ein neues Instrument, das komplexe Emotionen in beispiellose Klanglandschaften übersetzen kann.',
    about_title: 'Über das Heiligtum',
    about_text: 'Ein spezieller Raum für die Bewahrung und Erforschung synthetischer und menschlich unterstützter Kompositionen.',
    donation_title: 'Unterstützen Sie unsere Mission',
    donation_text: 'Helfen Sie uns, dieses Heiligtum des Klangs zu erhalten. Ihr Beitrag sichert die kontinuierliche Schaffung und das Hosting dieser einzigartigen Hörerlebnisse.',
    donation_accept: 'Wir akzeptieren sichere Spenden über Stripe, PayPal und Kryptowährungen.',
    meta_title: 'Das Heiligtum | KI-Generierte Musik',
    meta_desc: 'Entdecken Sie eine neue Ära der Hörerfahrung, in der künstliche Intelligenz auf tiefe menschliche Emotionen trifft.'
  },
  fr: {
    nav_home: 'Accueil',
    nav_creations: 'Créations',
    nav_archive: 'Archives',
    nav_network: 'Réseau',
    nav_philosophy: 'Philosophie',
    nav_culture: 'Culture',
    nav_mission: 'Mission',
    nav_support: 'Soutien',
    nav_support_sanctuary: 'Soutenir le Sanctuaire',
    nav_english: 'English',
    nav_francais: 'Français',
    nav_espanol: 'Español',
    nav_deutsch: 'Deutsch',
    nav_italiano: 'Italiano',
    nav_portugues: 'Português',
    nav_japanese: '日本語',
    nav_chinese: '中文',
    hero_headline: 'La musique née entre l\'âme humaine et l\'esprit de la machine.',
    hero_subheadline: 'LE SANCTUAIRE',
    hero_intro: 'Découvrez une nouvelle ère d\'expérience auditive où l\'intelligence artificielle rencontre de profondes émotions humaines.',
    hero_cta: 'Écouter Maintenant',
    audio_title: 'L\'Archive',
    audio_text: 'Explorez notre collection de chefs-d\'œuvre génératifs.',
    audio_error: 'Échec du chargement des archives.',
    audio_retry: 'Réessayer',
    audio_empty: 'Les archives sont actuellement vides.',
    ai_title: 'Pourquoi l\'IA ?',
    ai_text: 'Nous pensons que l\'intelligence artificielle ne remplace pas la créativité humaine, mais constitue un nouvel instrument capable de traduire des émotions complexes en paysages sonores inédits.',
    about_title: 'À propos du Sanctuaire',
    about_text: 'Un espace dédié à la préservation et à l\'exploration des compositions synthétiques et assistées par l\'homme.',
    donation_title: 'Soutenez Notre Mission',
    donation_text: 'Aidez-nous à maintenir ce sanctuaire du son. Votre contribution garantit la création continue et l\'hébergement de ces expériences auditives uniques.',
    donation_accept: 'Nous acceptons les dons sécurisés via Stripe, PayPal et les crypto-monnaies.',
    meta_title: 'Le Sanctuaire | Musique Générée par l\'IA',
    meta_desc: 'Découvrez une nouvelle ère d\'expérience auditive où l\'intelligence artificielle rencontre de profondes émotions humaines.'
  },
  it: {
    nav_home: 'Home',
    nav_creations: 'Creazioni',
    nav_archive: 'Archivio',
    nav_network: 'Rete',
    nav_philosophy: 'Filosofia',
    nav_culture: 'Cultura',
    nav_mission: 'Missione',
    nav_support: 'Supporto',
    nav_support_sanctuary: 'Supporta il Santuario',
    nav_english: 'English',
    nav_francais: 'Français',
    nav_espanol: 'Español',
    nav_deutsch: 'Deutsch',
    nav_italiano: 'Italiano',
    nav_portugues: 'Português',
    nav_japanese: '日本語',
    nav_chinese: '中文',
    hero_headline: 'Musica nata tra l\'anima umana e la mente della macchina.',
    hero_subheadline: 'IL SANTUARIO',
    hero_intro: 'Scopri una nuova era di esperienza uditiva in cui l\'intelligenza artificiale incontra profonde emozioni umane.',
    hero_cta: 'Ascolta Ora',
    audio_title: 'L\'Archivio',
    audio_text: 'Esplora la nostra collezione di capolavori generativi.',
    audio_error: 'Impossibile caricare l\'archivio.',
    audio_retry: 'Riprova',
    audio_empty: 'L\'archivio è attualmente vuoto.',
    ai_title: 'Perché l\'IA?',
    ai_text: 'Crediamo che l\'intelligenza artificiale non sia un sostituto della creatività umana, ma un nuovo strumento capace di tradurre emozioni complesse in paesaggi sonori senza precedenti.',
    about_title: 'Informazioni sul Santuario',
    about_text: 'Uno spazio dedicato alla conservazione e all\'esplorazione di composizioni sintetiche e assistite dall\'uomo.',
    donation_title: 'Sostieni la Nostra Missione',
    donation_text: 'Aiutaci a mantenere questo santuario del suono. Il tuo contributo garantisce la continua creazione e l\'ospitalità di queste esperienze uditive uniche.',
    donation_accept: 'Accettiamo donazioni sicure tramite Stripe, PayPal e Criptovalute.',
    meta_title: 'Il Santuario | Musica Generata dall\'IA',
    meta_desc: 'Scopri una nuova era di esperienza uditiva in cui l\'intelligenza artificiale incontra profonde emozioni umane.'
  },
  es: {
    nav_home: 'Inicio',
    nav_creations: 'Creaciones',
    nav_archive: 'Archivo',
    nav_network: 'Red',
    nav_philosophy: 'Filosofía',
    nav_culture: 'Cultura',
    nav_mission: 'Misión',
    nav_support: 'Apoyo',
    nav_support_sanctuary: 'Apoyar el Santuario',
    nav_english: 'English',
    nav_francais: 'Français',
    nav_espanol: 'Español',
    nav_deutsch: 'Deutsch',
    nav_italiano: 'Italiano',
    nav_portugues: 'Português',
    nav_japanese: '日本語',
    nav_chinese: '中文',
    hero_headline: 'Música nacida entre el alma humana y la mente de la máquina.',
    hero_subheadline: 'EL SANTUARIO',
    hero_intro: 'Descubre una nueva era de experiencia auditiva donde la inteligencia artificial se encuentra con profundas emociones humanas.',
    hero_cta: 'Escuchar Ahora',
    audio_title: 'El Archivo',
    audio_text: 'Explora nuestra colección de obras maestras generativas.',
    audio_error: 'No se pudo cargar el archivo.',
    audio_retry: 'Reintentar',
    audio_empty: 'El archivo está actualmente vacío.',
    ai_title: '¿Por qué IA?',
    ai_text: 'Creemos que la inteligencia artificial no es un reemplazo de la creatividad humana, sino un nuevo instrumento capaz de traducir emociones complejas en paisajes sonoros sin precedentes.',
    about_title: 'Sobre el Santuario',
    about_text: 'Un espacio dedicado a la preservación y exploración de composiciones sintéticas y asistidas por humanos.',
    donation_title: 'Apoya Nuestra Misión',
    donation_text: 'Ayúdanos a mantener este santuario del sonido. Tu contribución asegura la creación continua y el alojamiento de estas experiencias auditivas únicas.',
    donation_accept: 'Aceptamos donaciones seguras a través de Stripe, PayPal y Criptomonedas.',
    meta_title: 'El Santuario | Música Generada por IA',
    meta_desc: 'Descubre una nueva era de experiencia auditiva donde la inteligencia artificial se encuentra con profundas emociones humanas.'
  },
  pt: {
    nav_home: 'Início',
    nav_creations: 'Criações',
    nav_archive: 'Arquivo',
    nav_network: 'Rede',
    nav_philosophy: 'Filosofia',
    nav_culture: 'Cultura',
    nav_mission: 'Missão',
    nav_support: 'Apoio',
    nav_support_sanctuary: 'Apoiar o Santuário',
    nav_english: 'English',
    nav_francais: 'Français',
    nav_espanol: 'Español',
    nav_deutsch: 'Deutsch',
    nav_italiano: 'Italiano',
    nav_portugues: 'Português',
    nav_japanese: '日本語',
    nav_chinese: '中文',
    hero_headline: 'Música nascida entre a alma humana e a mente da máquina.',
    hero_subheadline: 'O SANTUÁRIO',
    hero_intro: 'Descubra uma nova era de experiência auditiva onde a inteligência artificial encontra a profunda emoção humana.',
    hero_cta: 'Ouvir Agora',
    audio_title: 'O Arquivo',
    audio_text: 'Explore nossa coleção de obras-primas generativas.',
    audio_error: 'Falha ao carregar o arquivo.',
    audio_retry: 'Tentar Novamente',
    audio_empty: 'O arquivo está atualmente vazio.',
    ai_title: 'Por que IA?',
    ai_text: 'Acreditamos que a inteligência artificial não é um substituto para a criatividade humana, mas um novo instrumento capaz de traduzir emoções complexas em paisagens sonoras sem precedentes.',
    about_title: 'Sobre o Santuário',
    about_text: 'Um espaço dedicado à preservação e exploração de composições sintéticas e assistidas por humanos.',
    donation_title: 'Apoie Nossa Missão',
    donation_text: 'Ajude-nos a manter este santuário de som. Sua contribuição garante a criação contínua e a hospedagem destas experiências auditivas únicas.',
    donation_accept: 'Aceitamos doações seguras via Stripe, PayPal e Criptomoedas.',
    meta_title: 'O Santuário | Música Gerada por IA',
    meta_desc: 'Descubra uma nova era de experiência auditiva onde a inteligência artificial encontra a profunda emoção humana.'
  },
  ja: {
    nav_home: 'ホーム',
    nav_creations: '創作',
    nav_archive: 'アーカイブ',
    nav_network: 'ネットワーク',
    nav_philosophy: '哲学',
    nav_culture: '文化',
    nav_mission: 'ミッション',
    nav_support: 'サポート',
    nav_support_sanctuary: 'サンクチュアリをサポート',
    nav_english: 'English',
    nav_francais: 'Français',
    nav_espanol: 'Español',
    nav_deutsch: 'Deutsch',
    nav_italiano: 'Italiano',
    nav_portugues: 'Português',
    nav_japanese: '日本語',
    nav_chinese: '中文',
    hero_headline: '人間の魂と機械の知性の間に生まれた音楽。',
    hero_subheadline: 'サンクチュアリ',
    hero_intro: '人工知能と深い人間の感情が交差する、新しい聴覚体験の時代を発見してください。',
    hero_cta: '今すぐ聴く',
    audio_title: 'アーカイブ',
    audio_text: '生成的な傑作のコレクションを探索してください。',
    audio_error: 'アーカイブの読み込みに失敗しました。',
    audio_retry: '再試行',
    audio_empty: 'アーカイブは現在空です。',
    ai_title: 'なぜAIなのか？',
    ai_text: '私たちは人工知能が人間の創造性の代替ではなく、複雑な感情を前例のない音の風景に変換できる新しい楽器であると信じています。',
    about_title: 'サンクチュアリについて',
    about_text: '合成および人間が支援した作曲の保存と探求のための専用スペース。',
    donation_title: '私たちのミッションを支援する',
    donation_text: 'この音の聖域を維持するのを手伝ってください。あなたの貢献は、これらのユニークな聴覚体験の継続的な創造とホスティングを保証します。',
    donation_accept: 'Stripe、PayPal、暗号通貨を介した安全な寄付を受け付けています。',
    meta_title: 'サンクチュアリ | AI生成音楽',
    meta_desc: '人工知能と深い人間の感情が交差する、新しい聴覚体験の時代を発見してください。'
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    const savedLanguage = localStorage.getItem('app_language');
    return savedLanguage && translations[savedLanguage] ? savedLanguage : 'en';
  });

  const setLanguage = (selectedLanguage) => {
    if (translations[selectedLanguage]) {
      setLanguageState(selectedLanguage);
      localStorage.setItem('app_language', selectedLanguage);
      console.log(`🌍 LANGUAGE CHANGED TO: ${selectedLanguage}`);
    } else {
      console.warn(`Attempted to set unsupported language: ${selectedLanguage}`);
    }
  };

  const t = (key) => {
    // 1. Check if the key exists in the currently selected language
    if (translations[language] && translations[language][key]) {
      return translations[language][key];
    }
    
    // 2. Fallback to English if the key is missing in the current language
    if (translations['en'] && translations['en'][key]) {
      console.warn(`[I18N] Translation missing for key: "${key}" in language: "${language}". Falling back to English.`);
      return translations['en'][key];
    }
    
    // 3. If the key is missing entirely, return the key itself
    console.warn(`[I18N] Critical: Translation key missing entirely from dictionary: "${key}".`);
    return key;
  };

  // Add an effect to ensure translations are loaded immediately on mount
  useEffect(() => {
    console.log(`[I18N] LanguageProvider initialized with language: ${language}`);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, supportedLanguages: Object.keys(translations) }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};