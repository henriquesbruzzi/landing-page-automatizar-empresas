import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import Fotografia from '../components/Fotografia';
import { Ferramenta } from '../components/Integracoes';
import {
  BotaoContacto,
  BotaoNexuFood,
  CONTENTOR,
  FRASE,
  Numero,
  ROTULO,
  TITULO,
  Texto,
  TelemovelEstilo,
  TelemovelVideo,
  TituloRestaurantes,
  ordem,
} from './pecas';

/**
 * Design 3, o mosaico: uma grelha de fotografias de tamanhos diferentes, com
 * os textos em caixas brancas ao lado, como a secção "Uma linguagem visual
 * pensada para restauração" do menudigital.pt. O número liga cada caixa à sua
 * fotografia. O resto da página segue a mesma grelha, com peças de tamanhos
 * diferentes encaixadas umas nas outras.
 *
 * No telemóvel, o mosaico é o menu: toca-se numa fotografia e o texto dela
 * aparece por baixo. Os quatro serviços cabem num ecrã. Os quatro passos
 * funcionam da mesma maneira, com os números. Os textos por abrir continuam no
 * HTML.
 */

const PECA = 'rounded-[24px] bg-white shadow-azul';

// Onde cada fotografia encaixa, e que parte dela se vê
const MOSAICO = {
  'exemplo-faturacao': { lugar: 'col-span-2 sm:row-span-2 xl:row-span-1', enquadramento: 'object-[45%_62%]' },
  'exemplo-pedidos': { lugar: '', enquadramento: 'object-[35%_40%]' },
  'exemplo-stock': { lugar: 'row-span-2', enquadramento: 'object-[36%_50%]' },
  'exemplo-numeros': { lugar: '', enquadramento: 'object-[58%_45%]' },
};

function Restaurantes({ versao }) {
  const { t } = useLanguage();
  const dados = t.exemplos.nexufood;

  const texto = (
    <>
      <p className={`mb-4 text-nf-escuro ${ROTULO}`}>{dados.rotulo}</p>
      <TituloRestaurantes className="font-display text-[31px] font-bold leading-[1.12] tracking-[-0.01em] text-azul-profundo md:text-[40px] xl:text-[42px]" />
    </>
  );

  return (
    <section id="restaurantes" className="pt-14 md:pt-20 lg:pt-24" aria-labelledby="restaurantes-titulo">
      <div className={CONTENTOR}>
        {versao === 'video' ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-5 lg:grid-cols-4">
            <div className={`col-span-2 flex flex-col justify-center p-7 md:p-9 xl:p-10 ${PECA}`}>
              {texto}
              <div className="mt-6 flex flex-col items-start gap-6 xl:mt-7">
                <p className={FRASE}>{dados.texto}</p>
                <BotaoNexuFood />
              </div>
            </div>
            <div className="col-span-2 flex items-center justify-center overflow-hidden rounded-[24px] bg-nf-creme py-9 md:col-span-1 md:row-span-2 lg:col-span-2 lg:rounded-[36px] lg:py-12">
              <TelemovelVideo className="[--w:220px] md:[--w:256px] lg:[--w:300px] xl:[--w:328px]" />
            </div>
            <div className="flex items-center justify-center overflow-hidden rounded-[24px] bg-azul-profundo py-6 md:py-7">
              <TelemovelEstilo
                escuro
                estilo="Programa"
                className="[--w:min(124px,calc(50vw-64px))] md:[--w:128px] lg:[--w:140px] xl:[--w:152px]"
              />
            </div>
            <div className="flex items-center justify-center overflow-hidden rounded-[24px] bg-azul-claro/25 py-6 md:py-7">
              <TelemovelEstilo
                estilo="Créditos"
                className="[--w:min(124px,calc(50vw-64px))] md:[--w:128px] lg:[--w:140px] xl:[--w:152px]"
              />
            </div>
          </div>
        ) : (
          <div className="grid gap-3 md:gap-5 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
            <div className={`p-7 md:p-10 xl:p-12 ${PECA}`}>{texto}</div>
            <div className="flex flex-col items-start justify-center gap-6 rounded-[24px] bg-nf-creme p-7 md:p-10">
              <p className={FRASE}>{dados.texto}</p>
              <BotaoNexuFood />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function OutrosServicos() {
  const { t } = useLanguage();
  const e = t.exemplos;
  const { hash } = useLocation();
  // No telemóvel, o texto que está aberto
  const [aberto, setAberto] = useState(0);
  // No computador, a caixa por onde passa o rato: as outras fotografias recuam
  const [foco, setFoco] = useState(null);
  const mosaico = useRef(null);

  // As ligações do rodapé (#exemplo-stock) apontam às caixas. Uma que esteja
  // fechada no telemóvel não tem para onde descer: abre-se, e desce-se até ao
  // mosaico.
  useEffect(() => {
    const i = e.blocos.findIndex((bloco) => `#${bloco.id}` === hash.split('?')[0]);
    if (i < 0) return;
    const caixa = document.getElementById(e.blocos[i].id);
    if (caixa && !caixa.offsetParent && mosaico.current) mosaico.current.scrollIntoView();
    setAberto(i);
  }, [hash, e.blocos]);

  return (
    <section id="outros-servicos" className="pt-20 md:pt-28" aria-labelledby="outros-servicos-titulo">
      <div
        className={`${CONTENTOR} xl:grid xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:grid-rows-[auto_1fr] xl:gap-x-10`}
      >
        <div>
          <h2 id="outros-servicos-titulo" className={TITULO}>
            {e.tituloOutros}
          </h2>
          <p className={`mt-3 ${FRASE}`}>{e.subtitulo}</p>
        </div>

        <ul
          ref={mosaico}
          className="mt-8 grid scroll-mt-5 grid-cols-2 grid-rows-[170px_128px_128px] gap-3 sm:grid-cols-4 sm:grid-rows-[190px_190px] md:mt-10 md:gap-5 lg:grid-rows-[230px_230px] xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:mt-0 xl:grid-cols-2 xl:grid-rows-[1.25fr_1fr_1fr]"
        >
          {e.blocos.map((bloco, i) => {
            const { lugar, enquadramento } = MOSAICO[bloco.id] || { lugar: '', enquadramento: '' };
            return (
              <li
                key={bloco.id}
                className={`relative overflow-hidden rounded-[20px] transition duration-300 md:rounded-[24px] ${lugar} ${
                  aberto === i
                    ? 'max-sm:ring-[3px] max-sm:ring-azul-medio max-sm:ring-offset-[3px] max-sm:ring-offset-neve'
                    : ''
                } ${foco !== null && foco !== i ? 'sm:opacity-40' : ''}`}
              >
                <Fotografia
                  nome={bloco.id}
                  larguras={[640, 1000, 1400]}
                  original={[1400, 1041]}
                  sizes={
                    lugar.includes('col-span-2')
                      ? '(min-width: 1280px) 660px, (min-width: 640px) 60vw, 100vw'
                      : '(min-width: 1280px) 900px, 560px'
                  }
                  alt={bloco.fotografia}
                  className={`absolute inset-0 h-full w-full object-cover ${enquadramento}`}
                />
                <Numero className="absolute left-4 top-4 max-sm:hidden">{ordem(i)}</Numero>
                {/* Só no telemóvel: a fotografia inteira é o botão, e o rótulo
                    passa da caixa para cima dela */}
                <button
                  type="button"
                  aria-expanded={aberto === i}
                  aria-controls={bloco.id}
                  onClick={() => setAberto(i)}
                  className="absolute inset-0 flex items-end rounded-[20px] p-2 text-left sm:hidden"
                >
                  <span
                    className={`rounded-[15px] px-2.5 py-[7px] text-[12px] font-semibold leading-[1.2] transition-colors duration-200 ${
                      aberto === i ? 'bg-azul-medio text-white' : 'bg-white text-azul-profundo'
                    }`}
                  >
                    {bloco.indice}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <ul className="mt-5 sm:grid sm:grid-cols-2 sm:gap-4 md:gap-5 xl:mt-9 xl:flex xl:flex-col xl:gap-4">
          {e.blocos.map((bloco, i) => (
            <li
              key={bloco.id}
              id={bloco.id}
              onMouseEnter={() => setFoco(i)}
              onMouseLeave={() => setFoco(null)}
              className={`scroll-mt-5 p-6 md:p-7 ${PECA} ${aberto === i ? '' : 'max-sm:hidden'}`}
            >
              <div className="mb-3 flex items-center gap-3.5 max-sm:hidden">
                <Numero>{ordem(i)}</Numero>
                <p className="font-display text-xs font-semibold uppercase leading-[1.5] tracking-[0.16em] text-azul-medio">
                  {bloco.rotulo}
                </p>
              </div>
              <h3 className="font-display text-[21px] font-bold leading-[1.28] text-azul-profundo [text-wrap:balance]">
                <Texto>{bloco.dor}</Texto>
              </h3>
              <p className="mt-2.5 text-[16px] leading-[1.6] text-texto [text-wrap:pretty]"><Texto>{bloco.explicacao}</Texto></p>
            </li>
          ))}
        </ul>
      </div>

      <div className={`${CONTENTOR} mt-5 xl:mt-10`}>
        <div className="grid gap-3 md:gap-5 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          <div className={`flex items-center p-7 md:p-9 xl:px-10 ${PECA}`}>
            <p className="font-display text-[20px] font-semibold leading-[1.45] text-azul-profundo [text-wrap:pretty] lg:text-[22px]">
              <Texto>{e.convite.frase}</Texto>
            </p>
          </div>
          <div className="flex items-center justify-center rounded-[24px] bg-azul-claro/25 p-7 md:p-9">
            <BotaoContacto>{e.convite.botao}</BotaoContacto>
          </div>
        </div>
      </div>
    </section>
  );
}

// Quantas colunas ocupa cada ferramenta, para as peças fecharem sem buracos:
// quatro colunas até 1023px, seis a partir daí (com o título em duas)
const LARGURA = {
  primavera: 'col-span-2 lg:col-span-1',
  moloni: 'col-span-2 lg:col-span-1',
  invoicexpress: 'col-span-2',
};

function Integracoes() {
  const { t } = useLanguage();
  const { texto, ferramentas } = t.exemplos.tira;

  return (
    <section className="pt-20 md:pt-28" aria-labelledby="integracoes-titulo">
      <div className={CONTENTOR}>
        <ul className="grid auto-rows-[72px] grid-cols-4 gap-3 md:auto-rows-[96px] md:gap-4 lg:grid-cols-6 lg:gap-5">
          <li className="col-span-4 flex items-center justify-center rounded-[20px] bg-azul-claro/25 px-6 lg:col-span-2">
            <h2 id="integracoes-titulo" className={`text-center leading-[1.7] text-azul-profundo ${ROTULO}`}>
              {texto}
            </h2>
          </li>
          {ferramentas.map((ferramenta) => (
            <li
              key={ferramenta.id}
              className={`flex items-center justify-center rounded-[20px] bg-white px-3 shadow-azul ${
                LARGURA[ferramenta.id] || ''
              }`}
            >
              <Ferramenta ferramenta={ferramenta} className="h-auto max-h-6 w-auto max-w-full md:max-h-7" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// A largura de cada passo no computador segue o tamanho do texto dele
const PASSO = ['xl:col-span-3', 'xl:col-span-5', 'xl:col-span-5', 'xl:col-span-3'];

function ComoTrabalhamos() {
  const { t } = useLanguage();
  const p = t.process;
  const [aberto, setAberto] = useState(0);

  return (
    <section id="processo" className="pt-20 md:pt-28" aria-labelledby="processo-titulo">
      <div className={CONTENTOR}>
        <div className="grid gap-3 md:gap-5 xl:grid-cols-12">
          <div className="flex flex-col justify-between rounded-[24px] bg-azul-profundo p-7 md:p-10 xl:col-span-4 xl:p-9">
            <p className={`mb-4 text-white ${ROTULO}`}>{p.subtitle}</p>
            <h2
              id="processo-titulo"
              className="font-display text-[31px] font-bold leading-[1.14] tracking-[-0.01em] text-white [text-wrap:balance] md:text-[40px]"
            >
              {p.title}
              <span className="inline-block text-azul-claro">{p.titleHighlight}</span>
            </h2>
          </div>

          {/* Só no telemóvel: os quatro números escolhem o passo que se lê */}
          <div className="grid grid-cols-4 gap-3 sm:hidden">
            {p.steps.map((passo, i) => (
              <button
                key={passo.number}
                type="button"
                aria-expanded={aberto === i}
                aria-controls={`passo-${passo.number}`}
                aria-label={`${passo.number} ${passo.keyword}`}
                onClick={() => setAberto(i)}
                className={`flex h-[68px] items-center justify-center rounded-[20px] font-display text-[25px] font-bold leading-none tracking-[-0.02em] transition-colors duration-200 ${
                  aberto === i ? 'bg-azul-medio text-white' : 'bg-white text-azul-medio shadow-azul'
                }`}
              >
                {passo.number}
              </button>
            ))}
          </div>

          <ol className="sm:grid sm:grid-cols-2 sm:gap-4 md:gap-5 xl:col-span-8 xl:grid-cols-8">
            {p.steps.map((passo, i) => (
              <li
                key={passo.number}
                id={`passo-${passo.number}`}
                className={`p-7 ${PASSO[i]} ${PECA} ${aberto === i ? '' : 'max-sm:hidden'}`}
              >
                <span className="mb-5 block font-display text-[44px] font-bold leading-[0.85] tracking-[-0.02em] text-azul-vivo max-sm:hidden">
                  {passo.number}
                </span>
                <h3 className="font-display text-[21px] font-bold leading-[1.25] text-azul-profundo">
                  {passo.keyword}
                </h3>
                <p className="mt-2.5 text-[16px] leading-[1.65] text-texto [text-wrap:pretty]">{passo.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function ConviteFinal() {
  const { t } = useLanguage();
  const c = t.cta;

  return (
    <section id="contacto-final" className="py-20 md:py-28" aria-labelledby="cta-title">
      <div className={CONTENTOR}>
        <div className="grid gap-3 md:gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr]">
          <div className={`flex items-center p-7 py-10 md:p-10 lg:row-span-2 xl:p-12 ${PECA}`}>
            <h2 id="cta-title" className={`${TITULO} [text-wrap:balance]`}>
              {c.title_start}
              <span className="text-azul-vivo">{c.title_highlight}</span>
              {c.title_end}
            </h2>
          </div>
          <div className={`p-7 md:p-9 ${PECA}`}>
            <p className={`[text-wrap:pretty] ${FRASE}`}>{c.description}</p>
          </div>
          <div className="flex flex-col items-start justify-center rounded-[24px] bg-azul-claro/25 p-7 md:p-9">
            <BotaoContacto>{c.button}</BotaoContacto>
            <p className="mt-5 text-xs font-medium leading-[1.6] tracking-[0.08em] text-texto">{c.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Design3({ versao }) {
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

export default Design3;
