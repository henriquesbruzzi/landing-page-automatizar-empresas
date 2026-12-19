import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * O que os blocos da página inicial têm em comum: medidas, letras e o botão de
 * contacto. Usam-no o Restaurantes, o OutrosServicos, o Process e o
 * CallToAction.
 */

// A mesma largura e as mesmas margens do menu, do topo e do rodapé
export const CONTENTOR = 'mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16';

export const ROTULO = 'font-display text-xs font-semibold uppercase tracking-[0.22em]';

// O título de cada secção
export const TITULO =
  'font-display text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-azul-profundo md:text-[42px] lg:text-[44px] xl:text-[48px]';

// A frase por baixo de um título
export const FRASE = 'text-[17px] leading-[1.6] text-texto md:text-[18px]';

/** Um texto em que as palavras com hífen ("conte-nos") não se partem ao meio. */
export function Texto({ children }) {
  return children
    .split(/([^\s-]+(?:-[^\s-]+)+)/)
    .map((parte, i) =>
      i % 2 ? (
        <span key={i} className="whitespace-nowrap">
          {parte}
        </span>
      ) : (
        parte
      )
    );
}

/** O botão cheio do site, a azul, para o formulário de contacto. */
export function BotaoContacto({ children, className = '' }) {
  const { lang } = useLanguage();
  return (
    <Link
      to={lang === 'pt' ? '/contacto' : '/us/contact'}
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full bg-azul-medio px-9 py-4 text-sm font-semibold tracking-[0.06em] text-white shadow-azul transition-colors duration-300 hover:bg-azul-profundo active:scale-95 sm:text-base ${className}`}
    >
      {children}
    </Link>
  );
}
