import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * "Como trabalhamos": os quatro passos, a toda a largura da página inicial.
 *
 * Entre 02/10 e 16/12/2026 dividiu a secção com o "O nosso percurso", que
 * voltou a ter página própria (pages/SobrePage.js). Até 16/12/2026 era uma
 * linha do tempo, com os números em círculos ligados por um traço: com a página
 * inicial nova ficaram só os números, grandes.
 *
 * O id "processo" é para onde vai o "Como trabalhamos" do rodapé.
 */
function Process() {
  const { t } = useLanguage();
  const p = t.process;

  return (
    <section id="processo" className="bg-white" aria-labelledby="processo-titulo">
      <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-10 md:py-28 lg:px-16 lg:py-32">
        <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.22em] text-azul-medio">
          {p.subtitle}
        </p>
        <h2
          id="processo-titulo"
          className="font-display text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-azul-profundo [text-wrap:balance] md:text-[42px] lg:text-[44px] xl:text-[48px]"
        >
          {p.title}
          {/* inline-block: o destaque passa inteiro para a linha seguinte */}
          <span className="inline-block text-azul-vivo">{p.titleHighlight}</span>
        </h2>

        {/* Até 639px, o número à esquerda do texto; a partir daí, por cima */}
        <ol className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 sm:gap-y-12 md:mt-14 lg:mt-16 lg:grid-cols-4">
          {p.steps.map((passo) => (
            <li key={passo.number} className="grid grid-cols-[46px_minmax(0,1fr)] gap-x-5 sm:block">
              <span className="block font-display text-[34px] font-bold leading-[0.85] tracking-[-0.02em] text-azul-vivo sm:text-[44px] sm:leading-none lg:text-[46px]">
                {passo.number}
              </span>
              <div>
                <h3 className="font-display text-[21px] font-bold leading-[1.25] text-azul-profundo sm:mt-5">
                  {passo.keyword}
                </h3>
                <p className="mt-2 text-base text-texto [text-wrap:pretty] sm:mt-3">{passo.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Process;
