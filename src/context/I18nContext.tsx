import React, { createContext, useContext, useState, useEffect } from 'react';
import { content, ContentDict } from '../data/content';

type Lang = 'id' | 'en';

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: ContentDict;
}

const I18nContext = createContext<I18nContextType | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('portfolio-lang');
      if (saved === 'id' || saved === 'en') return saved;
      return navigator.language.startsWith('id') ? 'id' : 'en';
    } catch {
      return 'id';
    }
  });

  const setLang = (newLang: Lang) => {
    setLangState(newLang);
    try {
      localStorage.setItem('portfolio-lang', newLang);
      document.documentElement.lang = newLang;
    } catch {
      // storage disabled fallback
    }
  };

  const toggleLang = () => {
    setLang(lang === 'id' ? 'en' : 'id');
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, toggleLang, t: content[lang] }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
};
