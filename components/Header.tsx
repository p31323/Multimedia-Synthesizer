import React from 'react';
import { useTranslations, Language } from '../i18n';

export const Header: React.FC = () => {
  const { t, language, setLanguage } = useTranslations();
  
  const languages: { code: Language; name: string }[] = [
    { code: 'zh-TW', name: '繁體中文' },
    { code: 'en', name: 'English' },
    { code: 'fr', name: 'Français' },
    { code: 'ja', name: '日本語' },
  ];

  return (
    <header className="bg-gray-800 shadow-lg py-4 px-8 relative">
      <div className="container mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">
          {t.headerTitle}
        </h1>
        <p className="mt-1 text-gray-400">{t.headerSubtitle}</p>
      </div>
      <div className="absolute top-1/2 right-4 -translate-y-1/2">
         <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="bg-gray-700 text-white border border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            aria-label="Select language"
          >
            {languages.map(lang => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
      </div>
    </header>
  );
};
