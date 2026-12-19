import React from 'react';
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
 * Design 1, os cartões: a imagem em cima e, por baixo, o rótulo, o número e o
 * texto, dois por linha, como as "duas apps centrais" do menudigital.pt. Tudo
 * vive em cartões brancos sobre o cinzento claro.
 *
 * No telemóvel, os serviços e os passos passam a filas que se arrastam com o
 * dedo, com o cartão seguinte a espreitar: a página fica com metade da altura.
 */

const CARTAO = 'rounded-[28px] bg-white shadow-azul';

// A fila que se arrasta até 767px, e a grelha a partir daí. O espaço por baixo
// é para a sombra, que a fila cortava.
const FILA =
  '-mx-6 -mb-8 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-10 md:mx-0 md:mb-0 md:grid md:overflow-visible md:p-0';
const DA_FILA = 'flex-none snap-start md:w-auto';

const ENQUADRAMENTO = {
  'exemplo-faturacao': 'object-[50%_78%]',
  'exemplo-pedidos': 'object-[50%_38%]',
  'exemplo-stock': 'object-[50%_45%]',
  'exemplo-numeros': 'object-[50%_40%]',
};

function Restaurantes({ versao }) {
  const { t } = useLanguage();
  const dados = t.exemplos.nexufood;

  return (
    <section id="restaurantes" className="pt-14 md:pt-20 lg:pt-24" aria-labelledby="restaurantes-titulo">
      <div className={CONTENTOR}>
        <div className={`overflow-hidden ${CARTAO} md:rounded-[36px]`}>
          {versao === 'video' && (
            <div className="bg-nf-creme/70 px-5 py-10 md:flex md:items-center md:justify-center md:gap-8 md:py-12 lg:gap-12 lg:py-16 xl:gap-16">
              <TelemovelVideo className="mx-auto [--w:206px] md:mx-0 md:[--w:196px] lg:[--w:236px] xl:[--w:264px]" />
              <ul className="mt-8 flex justify-center gap-3 md:mt-0 md:gap-5 lg:gap-6 xl:gap-8">
                {['Programa', 'Mosaico', 'Créditos'].map((estilo) => (
                  <li key={estilo}>
                    <TelemovelEstilo
                      estilo={estilo}
                      className="[--w:calc((100vw-118px)/3)] min-[480px]:[--w:124px] lg:[--w:158px] xl:[--w:190px]"
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="grid gap-x-16 gap-y-7 p-7 md:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:p-12">
            <div>
              <p className={`mb-4 text-nf-escuro ${ROTULO}`}>{dados.rotulo}</p>
              <TituloRestaurantes />
            </div>
            <div className="flex flex-col items-start gap-6">
              <p className={FRASE}>{dados.texto}</p>
              <BotaoNexuFood />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OutrosServicos() {
  const { t } = useLanguage();
  const e = t.exemplos;

  return (
    <section id="outros-servicos" className="pt-20 md:pt-28" aria-labelledby="outros-servicos-titulo">
      <div className={CONTENTOR}>
        <div className="mb-8 md:mb-10 md:flex md:items-end md:justify-between md:gap-10">
          <h2 id="outros-servicos-titulo" className={TITULO}>
            {e.tituloOutros}
          </h2>
          <p className={`mt-3 md:mb-1 md:mt-0 ${FRASE}`}>{e.subtitulo}</p>
        </div>

        <ul className={`${FILA} md:grid-cols-2 md:gap-6 lg:gap-8`}>
          {e.blocos.map((bloco, i) => (
            <li
              key={bloco.id}
              id={bloco.id}
              className={`flex w-[84%] max-w-[380px] scroll-mt-8 flex-col overflow-hidden md:max-w-none ${DA_FILA} ${CARTAO}`}
            >
              <Fotografia
                nome={bloco.id}
                larguras={[640, 1000, 1400]}
                original={[1400, 1041]}
                sizes="(min-width: 1280px) 560px, (min-width: 768px) 47vw, 84vw"
                alt={bloco.fotografia}
                className={`block aspect-[3/2] w-full object-cover lg:aspect-[16/9] ${ENQUADRAMENTO[bloco.id] || ''}`}
              />
              <div className="p-6 md:p-7 lg:p-9">
                <div className="flex items-center justify-between gap-4">
                  <p className={`text-azul-medio ${ROTULO} tracking-[0.16em] md:tracking-[0.22em]`}>{bloco.rotulo}</p>
                  <Numero>{ordem(i)}</Numero>
                </div>
                <h3 className="mt-4 font-display text-[22px] font-bold leading-[1.25] text-azul-profundo [text-wrap:balance] lg:text-[26px]">
                  <Texto>{bloco.dor}</Texto>
                </h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-texto [text-wrap:pretty] lg:text-[17px]">
                  <Texto>{bloco.explicacao}</Texto>
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div
          className={`mt-8 flex flex-col items-start gap-7 p-7 md:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:px-12 ${CARTAO}`}
        >
          <p className="max-w-[720px] font-display text-[20px] font-semibold leading-[1.45] text-azul-profundo [text-wrap:pretty] lg:text-[22px]">
            <Texto>{e.convite.frase}</Texto>
          </p>
          <BotaoContacto>{e.convite.botao}</BotaoContacto>
        </div>
      </div>
    </section>
  );
}

function Integracoes() {
  const { t } = useLanguage();
  const { texto, ferramentas } = t.exemplos.tira;

  return (
    <section className="pt-6 lg:pt-8" aria-labelledby="integracoes-titulo">
      <div className={CONTENTOR}>
        <div className={`px-5 py-9 md:px-10 md:py-11 ${CARTAO}`}>
          <h2 id="integracoes-titulo" className={`text-center text-suave ${ROTULO}`}>
            {texto}
          </h2>
          <ul className="mt-8 grid grid-cols-3 items-center justify-items-center gap-x-5 gap-y-8 md:flex md:flex-wrap md:justify-center md:gap-x-5 md:gap-y-6 lg:gap-x-10">
            {ferramentas.map((ferramenta) => (
              <li key={ferramenta.id} className="flex">
                <Ferramenta ferramenta={ferramenta} className="h-auto max-h-6 w-auto max-w-full md:h-6" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ComoTrabalhamos() {
  const { t } = useLanguage();
  const p = t.process;

  return (
    <section id="processo" className="pt-20 md:pt-28" aria-labelledby="processo-titulo">
      <div className={CONTENTOR}>
        <p className={`mb-4 text-azul-medio ${ROTULO}`}>{p.subtitle}</p>
        <h2 id="processo-titulo" className={`${TITULO} [text-wrap:balance]`}>
          {p.title}
          <span className="inline-block text-azul-vivo">{p.titleHighlight}</span>
        </h2>
        <ol className={`mt-8 md:mt-10 ${FILA} md:grid-cols-2 md:gap-6 xl:grid-cols-4`}>
          {p.steps.map((passo) => (
            <li key={passo.number} className={`w-[76%] max-w-[320px] p-6 md:max-w-none md:p-7 ${DA_FILA} ${CARTAO}`}>
              <Numero>{passo.number}</Numero>
              <h3 className="mt-5 font-display text-[20px] font-bold leading-[1.25] text-azul-profundo">
                {passo.keyword}
              </h3>
              <p className="mt-2.5 text-[16px] leading-[1.65] text-texto [text-wrap:pretty]">{passo.description}</p>
            </li>
          ))}
        </ol>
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
        <div className={`px-6 py-14 text-center md:rounded-[36px] md:px-12 md:py-20 ${CARTAO}`}>
          <h2 id="cta-title" className={`mx-auto max-w-[820px] ${TITULO} [text-wrap:balance]`}>
            {c.title_start}
            <span className="text-azul-vivo">{c.title_highlight}</span>
            {c.title_end}
          </h2>
          <p className={`mx-auto mt-5 max-w-2xl [text-wrap:balance] ${FRASE}`}>{c.description}</p>
          <BotaoContacto className="mt-9">{c.button}</BotaoContacto>
          <p className="mt-5 text-xs font-medium tracking-[0.1em] text-texto [text-wrap:balance]">{c.note}</p>
        </div>
      </div>
    </section>
  );
}

function Design1({ versao }) {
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

export default Design1;
