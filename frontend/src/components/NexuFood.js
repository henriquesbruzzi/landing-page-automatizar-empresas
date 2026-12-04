import React from 'react';

/**
 * Peças da NexuFood, a app para restaurantes da Nexugal. Servem a página
 * (pages/NexuFoodPage.js) e as entradas para ela na página inicial: o item do
 * menu de cima (Header.js) e a etiqueta e o bloco da secção de exemplos
 * (Exemplos.js).
 *
 * As cores são as `nf-` do tailwind.config.js.
 */

// A capa do vídeo do prato: o primeiro quadro dele, para a troca não se notar
export const CAPA_PRATO = '/images/nexufood/prato-600.webp';

const N_VERMELHO = '/images/nexufood/n-132.png';

// Para onde leva cada língua
export const enderecoNexuFood = (lang) => (lang === 'pt' ? '/nexufood' : '/us/nexufood');

/**
 * O logótipo: o N da Nexugal a vermelho e o nome, com "Food" a vermelho
 * (versão B, escolhida pelo Rui a 04/12/2026). O tamanho vem da letra: quem o
 * usa dá-lhe um text-[..px]. Com `escuro`, a versão para fundo preto.
 */
export function LogoNexuFood({ escuro = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-[0.3em] whitespace-nowrap font-display font-bold leading-none tracking-[-0.035em] ${className}`}
    >
      <img src={N_VERMELHO} alt="" width="134" height="132" className="block h-[1.16em] w-auto" />
      <span>
        <span className={escuro ? 'text-white' : 'text-nf-preto'}>Nexu</span>
        <span className={escuro ? 'text-nf-vivo' : 'text-nf-vermelho'}>Food</span>
      </span>
    </span>
  );
}

/** A etiqueta pequena "Novo", a vermelho. */
export function Novo({ children, className = '' }) {
  return (
    <span
      className={`rounded-full bg-nf-vermelho px-1.5 pb-[3.5px] pt-[3px] font-sans text-[9.5px] font-semibold normal-case leading-none tracking-[0.03em] text-white ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * A moldura de um telemóvel, com o ecrã lá dentro (uma imagem ou um vídeo).
 *
 * A largura vem da variável --w, que quem usa define numa classe escrita por
 * extenso, por exemplo [--w:236px] lg:[--w:310px]. Os cantos e a espessura da
 * moldura são contas sobre ela, para a moldura ter sempre as mesmas proporções.
 * As capturas da app têm 1170 por 2532: com estas medidas o ecrã fica com essa
 * mesma proporção e nada é cortado.
 */
export function Telemovel({ escuro = false, className = '', children }) {
  return (
    <div
      className={`aspect-[9/18.77] w-[var(--w)] flex-none rounded-[calc(var(--w)*0.15)] p-[calc(var(--w)*0.034)] ${
        escuro ? 'bg-nf-aro' : 'bg-nf-preto shadow-[0_34px_60px_-28px_rgba(23,18,18,0.5)]'
      } ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[calc(var(--w)*0.118)] bg-white">
        {children}
      </div>
    </div>
  );
}

/** A receita do botão cheio do site (a do hero), a vermelho. */
export const BOTAO_NEXUFOOD =
  'inline-flex items-center justify-center whitespace-nowrap rounded-full bg-nf-vermelho px-[30px] py-[15px] font-sans text-[15px] font-semibold leading-normal tracking-[0.06em] text-white shadow-[0_12px_24px_-12px_rgba(215,38,30,0.6)] transition-colors duration-300 hover:bg-nf-escuro active:scale-95 md:px-9 md:py-4 md:text-[16px]';
