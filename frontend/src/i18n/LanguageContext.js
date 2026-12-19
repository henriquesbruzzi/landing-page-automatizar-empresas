import React, { createContext, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import translations from './translations';

const LanguageContext = createContext();

// Páginas com menu de cima além da inicial: português -> inglês
const PARES = {
  '/nexufood': '/us/nexufood',
  '/sobre': '/us/about',
  // Páginas de teste (src/designs)
  '/design-1': '/us/design-1',
  '/design-2': '/us/design-2',
  '/design-3': '/us/design-3',
  '/design-4': '/us/design-4',
  '/exemplo-1': '/us/exemplo-1',
  '/exemplo-2': '/us/exemplo-2',
  '/exemplo-3': '/us/exemplo-3',
};

export function LanguageProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  // Detecta o idioma com base no endpoint
  const isEnglish = location.pathname.startsWith('/us');
  const lang = isEnglish ? 'en' : 'pt';
  const t = translations[lang];

  // A bandeira leva à página inicial da outra língua. Exceção: as páginas
  // de PARES, que têm o menu com a bandeira e ficam na mesma página.
  const toggleLanguage = () => {
    const aqui = location.pathname.replace(/\/+$/, '');
    if (lang === 'pt') {
      navigate(PARES[aqui] || '/us');
    } else {
      navigate(Object.keys(PARES).find((pt) => PARES[pt] === aqui) || '/');
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage deve ser usado dentro de um LanguageProvider');
  }
  return context;
}
