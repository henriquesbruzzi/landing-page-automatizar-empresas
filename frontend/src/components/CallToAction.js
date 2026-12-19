import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { BotaoContacto, CONTENTOR, FRASE } from './PecasInicio';

/**
 * O convite final, num cartão dividido ao meio: o título sobre azul-profundo e,
 * ao lado, o botão de contacto.
 *
 * O id "contacto-final" diz ao botão flutuante que esta secção chegou ao ecrã,
 * para ele sair: eram dois botões iguais.
 */
function CallToAction() {
  const { t } = useLanguage();
  const c = t.cta;

  return (
    <section id="contacto-final" className="py-20 md:py-28" aria-labelledby="cta-title">
      <div className={CONTENTOR}>
        <div className="grid overflow-hidden rounded-[28px] bg-white shadow-azul lg:grid-cols-2">
          <div className="flex items-center bg-azul-profundo p-7 py-10 md:p-12 xl:p-14">
            <h2
              id="cta-title"
              className="font-display text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-white [text-wrap:balance] md:text-[42px] lg:text-[40px] xl:text-[46px]"
            >
              {c.title_start}
              <span className="text-azul-claro">{c.title_highlight}</span>
              {c.title_end}
            </h2>
          </div>
          <div className="flex flex-col items-start justify-center p-7 py-9 md:p-12 xl:p-14">
            <p className={`[text-wrap:pretty] ${FRASE}`}>{c.description}</p>
            <BotaoContacto className="mt-7">{c.button}</BotaoContacto>
            <p className="mt-5 text-xs font-medium leading-[1.6] tracking-[0.08em] text-texto">{c.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
