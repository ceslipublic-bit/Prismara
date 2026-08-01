import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '@/constants/translations.js';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    try {
      const savedLanguage = localStorage.getItem('app_language');
      return savedLanguage && translations[savedLanguage] ? savedLanguage : 'en';
    } catch {
      return 'en';
    }
  });

  const setLanguage = (selectedLanguage) => {
    if (translations[selectedLanguage]) {
      setLanguageState(selectedLanguage);
      try {
        localStorage.setItem('app_language', selectedLanguage);
      } catch (e) {
        console.warn('[LanguageContext] Could not save language to localStorage', e);
      }
    }
  };

  const t = (key) => {
    if (!key) return '';
    if (translations[language] && translations[language][key]) {
      return translations[language][key];
    }
    if (translations['en'] && translations['en'][key]) {
      return translations['en'][key];
    }
    return key;
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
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