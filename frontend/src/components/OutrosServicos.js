import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import Fotografia from './Fotografia';

/**
 * Os outros serviços: os quatro exemplos que não são de restaurantes, com o
 * rótulo, a dor e a explicação de sempre e uma fotografia no lugar do desenho
 * que cada um tinha (VisuaisExemplos.js, sem uso).
 *
 * Têm menos peso do que o bloco dos restaurantes: dois por linha, cada um com
 * metade do tamanho dele. No computador uma fotografia larga e uma estreita em
 * cada linha, trocadas na segunda, para não serem quatro cartões iguais.
 *
 * Para o menu e o rodapé, a secção é #outros-servicos, e cada exemplo tem o
 * seu id (#exemplo-stock).
 */

// Que parte da fotografia fica à vista quando a caixa a corta
const ENQUADRAMENTO = {
  'exemplo-faturacao': 'object-[40%_50%]',
  'exemplo-pedidos': 'object-[8%_50%]',
  'exemplo-stock': 'object-[22%_50%]',
  'exemplo-numeros': 'object-[50%_35%]',
};

function Exemplo({ bloco, largo }) {
  return (
    <li id={bloco.id} className={`scroll-mt-8 ${largo ? 'lg:col-span-7' : 'lg:col-span-5'}`}>
      <Fotografia
        nome={bloco.id}
        larguras={[640, 1000, 1400]}
        original={[1400, 1041]}
        sizes="(min-width: 1024px) 690px, (min-width: 768px) 52vw, 100vw"
        alt={bloco.fotografia}
        className={`block w-full rounded-[24px] object-cover md:aspect-[4/3] md:rounded-[28px] lg:aspect-auto lg:h-[480px] ${
          largo ? 'aspect-[4/3]' : 'aspect-[1/1]'
        } ${ENQUADRAMENTO[bloco.id] || ''}`}
      />
      {/* 560px, e não 540: com menos, "juntam-se" parte no hífen ao fim da linha */}
      <div className="mt-6 max-w-[560px] md:mt-8">
        <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.22em] text-azul-medio">
          {bloco.rotulo}
        </p>
        <h3 className="font-display text-[23px] font-bold leading-[1.25] tracking-[-0.005em] text-azul-profundo [text-wrap:balance] lg:text-[27px]">
          {bloco.dor}
        </h3>
        <p className="mt-4 text-base text-texto [text-wrap:pretty]">{bloco.explicacao}</p>
      </div>
    </li>
  );
}

function OutrosServicos() {
  const { t } = useLanguage();
  const e = t.exemplos;

  return (
    <section id="outros-servicos" className="bg-white" aria-labelledby="outros-servicos-titulo">
      <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-10 md:py-28 lg:px-16 lg:py-32">
        <h2
          id="outros-servicos-titulo"
          className="font-display text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-azul-profundo md:text-[42px] lg:text-[44px] xl:text-[48px]"
        >
          {e.tituloOutros}
        </h2>
        <p className="mt-4 text-[17px] leading-[1.6] text-texto md:text-[18px]">{e.subtitulo}</p>

        <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-16 md:mt-14 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-y-24">
          {e.blocos.map((bloco, i) => (
            // Larga, estreita, estreita, larga
            <Exemplo key={bloco.id} bloco={bloco} largo={i % 4 === 0 || i % 4 === 3} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default OutrosServicos;
