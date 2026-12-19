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
  frases,
} from './pecas';

/**
 * Design 2, os blocos alternados: uma fotografia grande de um lado e, do
 * outro, o título e o texto em caixinhas brancas, uma por frase, como a secção
 * "Integração com POS" do menudigital.pt. O lado troca de bloco para bloco.
 *
 * No telemóvel, as fotografias encostam à borda do ecrã, uma à esquerda e
 * outra à direita, e a primeira caixinha sobe para cima delas: o vaivém do
 * computador continua a ver-se, em vez de ficar tudo empilhado ao centro.
 */

const CAIXINHA = 'rounded-[18px] border border-linha bg-white shadow-azul';

const ENQUADRAMENTO = {
  'exemplo-faturacao': 'object-[42%_60%]',
  'exemplo-pedidos': 'object-[30%_50%]',
  'exemplo-stock': 'object-[34%_50%]',
  'exemplo-numeros': 'object-[52%_50%]',
};

function Restaurantes({ versao }) {
  const { t } = useLanguage();
  const dados = t.exemplos.nexufood;
  const comVideo = versao === 'video';

  return (
    <section id="restaurantes" className="pt-16 md:pt-24 lg:pt-28" aria-labelledby="restaurantes-titulo">
      <div
        className={`${CONTENTOR} ${
          comVideo
            ? 'grid items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'
            : 'grid gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end'
        }`}
      >
        <div>
          <p className={`mb-4 text-nf-escuro ${ROTULO}`}>{dados.rotulo}</p>
          <TituloRestaurantes />
          {comVideo && (
            <>
              <p className={`mt-7 px-5 py-4 md:px-6 md:py-5 ${FRASE} ${CAIXINHA}`}>{dados.texto}</p>
              <div className="mt-6">
                <BotaoNexuFood />
              </div>
            </>
          )}
        </div>

        {comVideo ? (
          <Montra
            estilos={['Programa', 'Créditos']}
            className="-mr-6 rounded-l-[32px] bg-nf-creme py-12 [--p:min(184px,calc((100vw-84px)/1.5))] md:-mr-10 md:py-16 md:[--p:240px] lg:mr-0 lg:rounded-[36px] lg:[--p:250px] xl:py-[68px] xl:[--p:284px]"
          />
        ) : (
          <div className={`flex flex-col items-start gap-5 p-6 md:p-7 ${CAIXINHA}`}>
            <p className={FRASE}>{dados.texto}</p>
            <BotaoNexuFood />
          </div>
        )}
      </div>
    </section>
  );
}

function Servico({ bloco, fotoAEsquerda }) {
  // Quatro linhas no computador, com as duas de fora a encher: o texto fica ao
  // meio da altura da fotografia. No telemóvel vale a ordem do HTML.
  const colunaDoTexto = fotoAEsquerda ? 'md:col-start-2' : 'md:col-start-1';

  return (
    <li
      id={bloco.id}
      className={`grid scroll-mt-8 gap-x-10 md:grid-cols-2 md:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-16 ${
        fotoAEsquerda
          ? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]'
          : 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'
      }`}
    >
      <div className={`md:row-start-2 ${colunaDoTexto}`}>
        <p className={`mb-3 text-azul-medio ${ROTULO}`}>{bloco.rotulo}</p>
        <h3 className="font-display text-[25px] font-bold leading-[1.22] tracking-[-0.005em] text-azul-profundo [text-wrap:balance] lg:text-[30px]">
          <Texto>{bloco.dor}</Texto>
        </h3>
      </div>

      <div
        className={`mt-6 md:row-span-4 md:row-start-1 md:mx-0 md:mt-0 ${
          fotoAEsquerda ? '-ml-6 md:col-start-1' : '-mr-6 md:col-start-2'
        }`}
      >
        <Fotografia
          nome={bloco.id}
          larguras={[640, 1000, 1400]}
          original={[1400, 1041]}
          sizes="(min-width: 1280px) 780px, (min-width: 1024px) 726px, (min-width: 768px) 620px, 94vw"
          alt={bloco.fotografia}
          className={`block aspect-[6/5] w-full object-cover md:aspect-auto md:h-[460px] md:rounded-[32px] md:shadow-azul-lg lg:h-[540px] lg:rounded-[36px] xl:h-[580px] ${
            fotoAEsquerda ? 'rounded-r-[32px]' : 'rounded-l-[32px]'
          } ${ENQUADRAMENTO[bloco.id] || ''}`}
        />
      </div>

      <div
        className={`relative -mt-10 space-y-3 md:row-start-3 md:mx-0 md:mt-6 ${colunaDoTexto} ${
          fotoAEsquerda ? 'ml-7' : 'mr-7'
        }`}
      >
        {frases(bloco.explicacao).map((frase) => (
          <p
            key={frase}
            className={`px-5 py-4 text-[16px] leading-[1.6] text-texto [text-wrap:pretty] lg:px-6 lg:py-5 lg:text-[17px] ${CAIXINHA}`}
          >
            <Texto>{frase}</Texto>
          </p>
        ))}
      </div>
    </li>
  );
}

export function OutrosServicos() {
  const { t } = useLanguage();
  const e = t.exemplos;

  return (
    <section id="outros-servicos" className="pt-24 md:pt-32 lg:pt-40" aria-labelledby="outros-servicos-titulo">
      <div className={CONTENTOR}>
        <h2 id="outros-servicos-titulo" className={TITULO}>
          {e.tituloOutros}
        </h2>
        <p className={`mt-3 ${FRASE}`}>{e.subtitulo}</p>

        <ul className="mt-12 space-y-20 md:mt-14 lg:space-y-28">
          {e.blocos.map((bloco, i) => (
            <Servico key={bloco.id} bloco={bloco} fotoAEsquerda={i % 2 === 0} />
          ))}
        </ul>

        <div className="mt-20 grid items-center gap-x-16 gap-y-7 rounded-[28px] bg-azul-claro/15 p-7 md:p-10 lg:mt-28 lg:grid-cols-[minmax(0,1fr)_auto] lg:rounded-[36px] lg:px-14 lg:py-12">
          <p className="max-w-[760px] font-display text-[20px] font-semibold leading-[1.45] text-azul-profundo [text-wrap:pretty] lg:text-[24px]">
            <Texto>{e.convite.frase}</Texto>
          </p>
          <BotaoContacto className="justify-self-start">{e.convite.botao}</BotaoContacto>
        </div>
      </div>
    </section>
  );
}

function Integracoes() {
  const { t } = useLanguage();
  const { texto, ferramentas } = t.exemplos.tira;

  return (
    <section className="pt-20 md:pt-24 lg:pt-28" aria-labelledby="integracoes-titulo">
      <div className={`${CONTENTOR} grid items-center gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]`}>
        <h2 id="integracoes-titulo" className={`leading-[1.7] text-suave ${ROTULO}`}>
          {texto}
        </h2>
        <ul className="flex flex-wrap gap-2.5 md:gap-3">
          {ferramentas.map((ferramenta) => (
            <li
              key={ferramenta.id}
              className={`flex h-14 items-center justify-center px-4 md:h-16 md:px-6 ${CAIXINHA}`}
            >
              <Ferramenta ferramenta={ferramenta} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ComoTrabalhamos() {
  const { t } = useLanguage();
  const p = t.process;

  return (
    <section id="processo" className="pt-24 md:pt-32" aria-labelledby="processo-titulo">
      <div className={`${CONTENTOR} grid items-start gap-x-16 gap-y-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
        <div className="lg:sticky lg:top-32">
          <p className={`mb-4 text-azul-medio ${ROTULO}`}>{p.subtitle}</p>
          <h2 id="processo-titulo" className={`${TITULO} [text-wrap:balance]`}>
            {p.title}
            <span className="inline-block text-azul-vivo">{p.titleHighlight}</span>
          </h2>
        </div>
        <ol className="space-y-3 md:space-y-4">
          {p.steps.map((passo) => (
            <li
              key={passo.number}
              className={`grid grid-cols-[44px_minmax(0,1fr)] gap-x-4 px-5 py-5 md:grid-cols-[72px_minmax(0,1fr)] md:px-8 md:py-7 ${CAIXINHA}`}
            >
              <span className="font-display text-[26px] font-bold leading-[1] tracking-[-0.02em] text-azul-vivo md:text-[36px] md:leading-[0.85]">
                {passo.number}
              </span>
              <div>
                <h3 className="font-display text-[20px] font-bold leading-[1.25] text-azul-profundo md:text-[22px] md:leading-[1.2]">
                  {passo.keyword}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.65] text-texto [text-wrap:pretty] lg:text-[17px]">
                  {passo.description}
                </p>
              </div>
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
    <section id="contacto-final" className="py-24 md:py-32" aria-labelledby="cta-title">
      <div className={`${CONTENTOR} grid items-center gap-x-16 gap-y-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]`}>
        <h2 id="cta-title" className={`${TITULO} [text-wrap:balance]`}>
          {c.title_start}
          <span className="text-azul-vivo">{c.title_highlight}</span>
          {c.title_end}
        </h2>
        <div className={`p-7 md:p-9 ${CAIXINHA}`}>
          <p className={`[text-wrap:pretty] ${FRASE}`}>{c.description}</p>
          <BotaoContacto className="mt-7">{c.button}</BotaoContacto>
          <p className="mt-5 text-xs font-medium leading-[1.6] tracking-[0.08em] text-texto">{c.note}</p>
        </div>
      </div>
    </section>
  );
}

function Design2({ versao }) {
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

export default Design2;
