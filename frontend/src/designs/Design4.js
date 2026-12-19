import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import Fotografia from '../components/Fotografia';
import { Ferramenta } from '../components/Integracoes';
import {
  BotaoContacto,
  BotaoNexuFood,
  CONTENTOR,
  FRASE,
  Montra,
  ROTULO,
  TITULO,
  Texto,
  TituloRestaurantes,
} from './pecas';

/**
 * Design 4, meio a meio: cartões divididos ao meio, com o texto de um lado e a
 * fotografia do outro, dois por linha, como os cartões das apps no fim do
 * menudigital.pt. Na segunda linha os lados trocam, e as fotografias ficam em
 * xadrez. O resto da página também se divide em duas metades.
 *
 * No telemóvel o cartão continua dividido: o título de um lado e a fotografia
 * do outro, com o texto por baixo, a toda a largura. Ao lado do texto inteiro,
 * as duas metades ficavam com 160px e o texto partia-se a cada três palavras.
 */

const CARTAO = 'overflow-hidden rounded-[28px] bg-white shadow-azul';

const ENQUADRAMENTO = {
  'exemplo-faturacao': 'object-[38%_50%]',
  'exemplo-pedidos': 'object-[24%_50%] lg:object-[32%_50%] xl:object-[24%_50%]',
  'exemplo-stock': 'object-[35%_50%]',
  'exemplo-numeros': 'object-[56%_50%]',
};

// Serve também a mistura (Mistura.js), que troca os dois ecrãs ao lado do vídeo
export function Restaurantes({ versao, estilos = ['Mosaico', 'Créditos'], ecras }) {
  const { t } = useLanguage();
  const dados = t.exemplos.nexufood;

  return (
    <section id="restaurantes" className="pt-14 md:pt-20 lg:pt-24" aria-labelledby="restaurantes-titulo">
      <div className={CONTENTOR}>
        {versao === 'video' ? (
          <div className={`grid lg:grid-cols-2 ${CARTAO}`}>
            <div className="flex flex-col justify-center p-7 md:p-12 lg:p-10 xl:p-14">
              <p className={`mb-4 text-nf-escuro ${ROTULO}`}>{dados.rotulo}</p>
              <TituloRestaurantes />
              <div className="mt-6 flex flex-col items-start gap-7 xl:mt-8">
                <p className={FRASE}>{dados.texto}</p>
                <BotaoNexuFood />
              </div>
            </div>
            <Montra
              escuro
              estilos={estilos}
              ecras={ecras}
              className="bg-nf-preto py-10 [--p:min(184px,calc((100vw-90px)/1.5))] md:py-14 md:[--p:240px] lg:[--p:236px] xl:py-16 xl:[--p:272px]"
            />
          </div>
        ) : (
          <div className={`grid lg:grid-cols-2 ${CARTAO}`}>
            <div className="bg-nf-preto p-7 py-9 md:p-12 lg:p-10 xl:p-14">
              <p className={`mb-4 text-nf-creme ${ROTULO}`}>{dados.rotulo}</p>
              <TituloRestaurantes className="font-display text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-white md:text-[42px] lg:text-[38px] xl:text-[44px]" />
            </div>
            <div className="flex flex-col items-start justify-center gap-6 p-7 md:p-12 lg:p-10 xl:p-14">
              <p className={FRASE}>{dados.texto}</p>
              <BotaoNexuFood />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Servico({ bloco, fotoAEsquerda }) {
  const colunaDoTexto = fotoAEsquerda ? 'md:col-start-2' : 'md:col-start-1';

  return (
    // Entre 1024 e 1279px, a metade do texto fica um pouco mais larga
    <li
      id={bloco.id}
      className={`grid scroll-mt-8 grid-cols-[57%_43%] md:grid-cols-2 md:grid-rows-[1fr_auto_auto_1fr] xl:grid-cols-2 ${
        fotoAEsquerda ? 'lg:grid-cols-[43%_57%]' : 'lg:grid-cols-[57%_43%]'
      } ${CARTAO}`}
    >
      <div className={`self-center py-6 pl-6 pr-3 md:row-start-2 md:px-8 md:pb-0 md:pt-8 lg:px-6 xl:px-8 ${colunaDoTexto}`}>
        <p className="mb-3 font-display text-[11px] font-semibold uppercase leading-[1.55] tracking-[0.14em] text-azul-medio md:text-xs md:tracking-[0.18em]">
          {bloco.rotulo}
        </p>
        <h3 className="font-display text-[19px] font-bold leading-[1.27] text-azul-profundo md:text-[23px] lg:text-[20px] xl:text-[22px]">
          <Texto>{bloco.dor}</Texto>
        </h3>
      </div>

      <div
        className={`relative min-h-[216px] md:row-span-4 md:row-start-1 md:min-h-[380px] ${
          fotoAEsquerda ? 'md:col-start-1' : 'md:col-start-2'
        }`}
      >
        <Fotografia
          nome={bloco.id}
          larguras={[640, 1000, 1400]}
          original={[1400, 1041]}
          sizes="(min-width: 768px) 660px, 420px"
          alt={bloco.fotografia}
          className={`absolute inset-0 h-full w-full object-cover ${ENQUADRAMENTO[bloco.id] || ''}`}
        />
      </div>

      <p
        className={`col-span-2 p-6 text-[16px] leading-[1.6] text-texto [text-wrap:pretty] md:col-span-1 md:row-start-3 md:px-8 md:pb-8 md:pt-4 lg:px-6 xl:px-8 ${colunaDoTexto}`}
      >
        <Texto>{bloco.explicacao}</Texto>
      </p>
    </li>
  );
}

function OutrosServicos() {
  const { t } = useLanguage();
  const e = t.exemplos;

  return (
    <section id="outros-servicos" className="pt-20 md:pt-28" aria-labelledby="outros-servicos-titulo">
      <div className={CONTENTOR}>
        <div className="text-center">
          <h2 id="outros-servicos-titulo" className={TITULO}>
            {e.tituloOutros}
          </h2>
          <p className={`mt-3 ${FRASE}`}>{e.subtitulo}</p>
        </div>

        <ul className="mt-9 grid gap-5 md:mt-12 md:gap-6 lg:grid-cols-2">
          {e.blocos.map((bloco, i) => (
            // Texto e foto, texto e foto; na segunda linha, ao contrário
            <Servico key={bloco.id} bloco={bloco} fotoAEsquerda={i % 4 > 1} />
          ))}
        </ul>

        <div className={`mt-5 grid md:mt-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,1.4fr)] ${CARTAO}`}>
          <p className="p-7 font-display text-[20px] font-semibold leading-[1.45] text-azul-profundo [text-wrap:pretty] md:p-10 lg:text-[22px] xl:px-12">
            <Texto>{e.convite.frase}</Texto>
          </p>
          <div className="flex items-center justify-center bg-azul-claro/20 p-7 md:p-9">
            <BotaoContacto>{e.convite.botao}</BotaoContacto>
          </div>
        </div>
      </div>
    </section>
  );
}

function Integracoes() {
  const { t } = useLanguage();
  const { texto, ferramentas } = t.exemplos.tira;

  return (
    <section className="pt-20 md:pt-28" aria-labelledby="integracoes-titulo">
      <div className={CONTENTOR}>
        <div className={`grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,3fr)] ${CARTAO}`}>
          <div className="flex items-center justify-center bg-azul-claro/20 px-6 py-6 lg:px-8 lg:py-10">
            <h2 id="integracoes-titulo" className={`text-center leading-[1.8] text-azul-profundo ${ROTULO}`}>
              {texto}
            </h2>
          </div>
          <ul className="mx-auto flex max-w-[310px] flex-wrap items-center justify-center gap-x-8 gap-y-7 px-6 py-8 md:max-w-none md:gap-x-5 md:px-10 xl:gap-x-9 lg:py-10">
            {ferramentas.map((ferramenta) => (
              <li key={ferramenta.id} className="flex">
                <Ferramenta ferramenta={ferramenta} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ComoTrabalhamos() {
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
              className={`grid grid-cols-[76px_minmax(0,1fr)] md:grid-cols-[168px_minmax(0,1fr)] lg:grid-cols-[132px_minmax(0,1fr)] xl:grid-cols-[168px_minmax(0,1fr)] ${CARTAO}`}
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

export function ConviteFinal() {
  const { t } = useLanguage();
  const c = t.cta;

  return (
    <section id="contacto-final" className="py-20 md:py-28" aria-labelledby="cta-title">
      <div className={CONTENTOR}>
        <div className={`grid lg:grid-cols-2 ${CARTAO}`}>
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

function Design4({ versao }) {
  return (
    <div className="bg-neve">
      <Restaurantes versao={versao} />
      <OutrosServicos />
      <Integracoes />
      <ComoTrabalhamos />
      <ConviteFinal />
    </div>
  );
}

export default Design4;
