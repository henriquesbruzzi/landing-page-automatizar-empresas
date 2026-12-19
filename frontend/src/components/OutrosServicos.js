import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import Fotografia from './Fotografia';
import { BotaoContacto, CONTENTOR, FRASE, ROTULO, TITULO, Texto } from './PecasInicio';

/**
 * Os outros serviços, em blocos alternados: uma fotografia grande de um lado e,
 * do outro, o título e o texto em caixinhas brancas, uma por frase. O lado
 * troca de bloco para bloco. Fecha com o cartão da frase "Tem tarefas que se
 * repetem...".
 *
 * No telemóvel, as fotografias encostam à borda do ecrã, uma à esquerda e
 * outra à direita, e a primeira caixinha sobe para cima delas: o vaivém do
 * computador continua a ver-se, em vez de ficar tudo empilhado ao centro.
 *
 * O id de cada bloco é o nome da fotografia dele e o destino da ligação do
 * rodapé.
 */

const CAIXINHA = 'rounded-[18px] border border-linha bg-white shadow-azul';

// A parte da fotografia que fica à vista quando ela é cortada
const ENQUADRAMENTO = {
  'exemplo-faturacao': 'object-[42%_60%]',
  'exemplo-pedidos': 'object-[30%_50%]',
  'exemplo-stock': 'object-[34%_50%]',
  'exemplo-numeros': 'object-[52%_50%]',
};

/**
 * Um texto partido nas frases que o compõem, sem lhe mudar uma letra. Sem a
 * procura para trás das expressões regulares, que os iPhones antigos não têm.
 */
const frases = (texto) => (texto.match(/[^.]+\.\s*/g) || [texto]).map((frase) => frase.trim());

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

function OutrosServicos() {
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

export default OutrosServicos;
