import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * "Como trabalhamos": os quatro passos, a toda a largura da página inicial.
 *
 * Entre 02/10 e 16/12/2026 dividiu a secção com o "O nosso percurso", que
 * voltou a ter página própria (pages/SobrePage.js).
 *
 * O id "processo" é para onde vai o "Como trabalhamos" do rodapé.
 */

function Process() {
  const { t } = useLanguage();
  const passos = t.process.steps;

  return (
    <section id="processo" className="relative py-24 md:py-32 bg-neve overflow-hidden">
      {/* Linha divisória sutil no topo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-[1px] bg-gradient-to-r from-transparent via-azul-claro to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <span className="font-display text-azul-medio text-sm font-semibold tracking-[0.3em] uppercase mb-4 block">
          {t.process.subtitle}
        </span>
        <h2 className="font-display text-azul-profundo text-3xl md:text-4xl lg:text-5xl font-bold tracking-[0.05em] mb-10 lg:mb-14">
          {t.process.title}
          <span className="text-azul-vivo">{t.process.titleHighlight}</span>
        </h2>

        {/* Linha do tempo: ao alto até 1023px, deitada em quatro colunas a
            partir daí. Cada passo, menos o último, desenha o troço de linha que
            o liga ao seguinte, do seu círculo ao do próximo: assim a linha liga
            sempre os círculos, seja qual for a altura do texto de cada passo.
            Deitada, o troço atravessa os 2rem do intervalo entre colunas. */}
        <ol className="lg:grid lg:grid-cols-4 lg:gap-8">
          {passos.map((passo, index) => (
            <li
              key={passo.number}
              className="relative flex gap-5 pb-8 last:pb-0 md:gap-6 md:pb-10 lg:block lg:pb-0"
            >
              {index < passos.length - 1 && (
                <span
                  className="absolute left-6 top-12 bottom-0 w-[1px] -translate-x-1/2 bg-azul-claro lg:bottom-auto lg:left-12 lg:right-[-2rem] lg:top-6 lg:h-[1px] lg:w-auto lg:translate-x-0"
                  aria-hidden="true"
                />
              )}

              {/* Número do passo */}
              <div className="w-12 h-12 shrink-0 rounded-full border border-azul-claro bg-white flex items-center justify-center">
                <span className="font-display text-azul-medio text-sm font-bold tracking-wider">
                  {passo.number}
                </span>
              </div>

              {/* O pt-4 põe o rótulo à altura do meio do círculo */}
              <div className="min-w-0 flex-1 pt-4 lg:pt-6">
                <h3 className="font-display text-azul-medio text-xs font-semibold tracking-[0.25em] uppercase mb-2 lg:tracking-[0.15em] xl:tracking-[0.25em]">
                  {passo.keyword}
                </h3>
                <p className="text-texto text-sm md:text-base leading-relaxed">{passo.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Process;
