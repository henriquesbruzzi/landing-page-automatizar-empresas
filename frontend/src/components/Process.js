import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { CONTENTOR, ROTULO, TITULO } from './PecasInicio';

/**
 * "Como trabalhamos": os quatro passos em cartões, dois por linha, com o número
 * numa coluna azul à esquerda.
 *
 * O id "processo" é o destino do "Como trabalhamos" do rodapé. Os nomes das
 * fases estão também na resposta da FAQ sobre o processo.
 */
function Process() {
  const { t } = useLanguage();
  const p = t.process;

  return (
    <section id="processo" className="pt-20 md:pt-28" aria-labelledby="processo-titulo">
      <div className={CONTENTOR}>
        <div className="text-center">
          <p className={`mb-4 text-azul-medio ${ROTULO}`}>{p.subtitle}</p>
          <h2 id="processo-titulo" className={`${TITULO} [text-wrap:balance]`}>
            {p.title}
            <span className="inline-block text-azul-vivo">{p.titleHighlight}</span>
          </h2>
        </div>
        <ol className="mt-9 grid gap-4 md:mt-12 md:gap-6 lg:grid-cols-2">
          {p.steps.map((passo) => (
            <li
              key={passo.number}
              className="grid grid-cols-[76px_minmax(0,1fr)] overflow-hidden rounded-[28px] bg-white shadow-azul md:grid-cols-[168px_minmax(0,1fr)] lg:grid-cols-[132px_minmax(0,1fr)] xl:grid-cols-[168px_minmax(0,1fr)]"
            >
              <span className="flex items-center justify-center bg-azul-claro/20 font-display text-[34px] font-bold leading-none tracking-[-0.02em] text-azul-medio md:text-[64px]">
                {passo.number}
              </span>
              <div className="p-5 pr-6 md:px-8 md:py-9">
                <h3 className="font-display text-[20px] font-bold leading-[1.25] text-azul-profundo max-[359px]:text-[17px] md:text-[22px]">
                  {passo.keyword}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-texto [text-wrap:pretty]">{passo.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Process;
