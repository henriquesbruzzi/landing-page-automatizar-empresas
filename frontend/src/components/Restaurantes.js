import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import Fotografia from './Fotografia';
import { BOTAO_NEXUFOOD, enderecoNexuFood } from './NexuFood';

/**
 * Os restaurantes: o primeiro exemplo da página inicial, e o maior. Uma ideia
 * só: o título da NexuFood, uma frase, o botão e a fotografia mais larga da
 * página. É o único bloco com o fundo creme.
 *
 * O id "restaurantes" diz ao botão flutuante que este bloco está no ecrã: a
 * fotografia tem um telemóvel, e o botão não lhe pode passar por cima.
 */
function Restaurantes() {
  const { lang, t } = useLanguage();
  const dados = t.exemplos.nexufood;
  const titulo = t.nexufood.titulo;

  return (
    <section id="restaurantes" className="bg-nf-creme/45" aria-labelledby="restaurantes-titulo">
      <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-10 md:py-28 lg:px-16 lg:py-32">
        <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.22em] text-nf-escuro">
          {dados.rotulo}
        </p>
        <h2
          id="restaurantes-titulo"
          className="font-display text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-azul-profundo md:text-[42px] lg:text-[44px] xl:text-[48px]"
        >
          {/* Cada frase na sua linha; a partir de 1024px cabem as duas inteiras */}
          <span className="block [text-wrap:balance]">{titulo[0]}</span>{' '}
          <span className="block [text-wrap:balance]">{titulo[1]}</span>
        </h2>

        <div className="mt-6 flex flex-col items-start gap-6 md:mt-8 md:flex-row md:items-center md:gap-9">
          <p className="text-[17px] leading-[1.6] text-texto md:text-[18px]">{dados.texto}</p>
          <Link to={enderecoNexuFood(lang)} className={BOTAO_NEXUFOOD}>
            {dados.botao}
          </Link>
        </div>

        {/* No original, o lado esquerdo desvanece para branco, porque a
            fotografia nasceu para ter texto por cima. Aqui não tem: os
            ficheiros já vêm sem esse lado, com 3 de largura por 2 de altura. */}
        <Fotografia
          nome="restaurantes-esplanada"
          larguras={[1200, 1600, 2097]}
          original={[2097, 1398]}
          sizes="(min-width: 1280px) 1152px, (min-width: 768px) 92vw, 106vw"
          noTelemovel={{
            nome: 'restaurantes-esplanada-tlm',
            larguras: [480, 800, 1210],
            sizes: 'calc(100vw - 48px)',
          }}
          alt={dados.fotografia}
          className="mt-11 block aspect-[4/5] w-full rounded-[28px] object-cover object-right min-[480px]:aspect-[4/3] md:mt-14 md:aspect-[3/2] md:rounded-[36px]"
        />
      </div>
    </section>
  );
}

export default Restaurantes;
