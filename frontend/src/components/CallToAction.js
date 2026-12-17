import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * O convite final da página inicial: uma pergunta, uma frase e o botão.
 *
 * O botão flutuante de contacto desaparece quando esta secção entra no ecrã:
 * encontra-a pelo id "contacto-final" (BotaoContactoFlutuante.js).
 */
function CallToAction() {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();

  return (
    <section id="contacto-final" className="bg-white" aria-labelledby="cta-title">
      <div className="mx-auto w-full max-w-4xl px-6 py-24 text-center md:px-10 md:py-32 lg:py-40">
        <h2
          id="cta-title"
          className="font-display text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-azul-profundo [text-wrap:balance] md:text-[42px] lg:text-[44px] xl:text-[48px]"
        >
          {t.cta.title_start}
          <span className="text-azul-vivo">{t.cta.title_highlight}</span>
          {t.cta.title_end}
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-[1.6] text-texto [text-wrap:balance] md:text-[18px]">
          {t.cta.description}
        </p>

        <button
          onClick={() => navigate(lang === 'pt' ? '/contacto' : '/us/contact')}
          className="mt-10 rounded-full bg-azul-medio px-9 py-4 text-sm font-semibold tracking-[0.06em] text-white shadow-azul transition-colors duration-300 hover:bg-azul-profundo active:scale-95 sm:text-base"
        >
          {t.cta.button}
        </button>

        <p className="mt-5 text-xs font-medium tracking-[0.1em] text-texto [text-wrap:balance]">{t.cta.note}</p>
      </div>
    </section>
  );
}

export default CallToAction;
