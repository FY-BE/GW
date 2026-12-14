import React, { createContext, useContext, useEffect, useState } from 'react';
import { BilingualText, Lang, SITE_INFO } from '../data/siteData';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (text: BilingualText) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('qizhen_lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch {
      // ignore storage errors
    }
    return 'zh';
  });

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem('qizhen_lang', next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleLang = () => setLang(lang === 'zh' ? 'en' : 'zh');
  const t = (text: BilingualText) => text[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title =
      lang === 'zh'
        ? `${SITE_INFO.companyZh} | 工业母机超声力智能监测与AI智控系统 | zjuqz.com`
        : `${SITE_INFO.companyEn} | Ultrasonic Force Intelligence & AI Monitoring | zjuqz.com`;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLang must be used inside LanguageProvider');
  }
  return ctx;
};
