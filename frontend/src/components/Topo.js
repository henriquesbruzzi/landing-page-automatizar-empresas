import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import Fotografia from './Fotografia';
import { BOTAO_NEXUFOOD, enderecoNexuFood } from './NexuFood';

/**
 * O topo da página inicial, escolhido pelo Rui a 16/12/2026: o texto à
 * esquerda, sobre branco, e a fotografia encostada à direita, a desvanecer. No
 * telemóvel e no tablet ao alto, o texto primeiro e a fotografia por baixo.
 *
 * O tamanho da fotografia e o desvanecer estão no index.css (.topo): o
 * telemóvel da fotografia fica sempre inteiro e na parte opaca, e o texto
 * sempre sobre a parte branca.
 *
 * O título aparece logo, sem se escrever letra a letra: é o que o Google e quem
 * não tem JavaScript leem primeiro.
 *
 * O id "home" diz ao botão flutuante que o topo ainda está no ecrã.
 */
function Topo() {
  const { lang, t } = useLanguage();
  const topo = t.topo;

  return (
    // O menu é fixo e tem 80px (pt-20): a fotografia começa por baixo dele
    <section id="home" className="topo relative overflow-hidden bg-white pt-20" aria-labelledby="topo-titulo">
      <div className="topo-texto relative z-10 mx-auto flex w-full max-w-7xl items-center px-6 pb-7 pt-10 md:px-10 md:pb-10 md:pt-16 lg:px-16 lg:py-0">
        <div className="lg:max-w-[424px]">
          {/* No telemóvel, a letra é a maior com que a última linha cabe inteira
              entre as margens: ela mede 8,3 vezes o corpo em português e 8,5 em
              inglês. Um título novo obriga a refazer a conta. */}
          <h1
            id="topo-titulo"
            className="font-display text-[length:clamp(32px,calc((100vw_-_48px)_/_8.5),42px)] font-bold leading-[1.12] tracking-[-0.01em] text-azul-profundo md:text-[50px]"
          >
            <span className="block [text-wrap:balance]">
              {/* A parte entre [ ] no translations.js sai a vermelho */}
              {topo.titulo.split(/\[([^\]]+)\]/).map((parte, i) =>
                i % 2 ? (
                  <span key={i} className="text-nf-vermelho">
                    {parte}
                  </span>
                ) : (
                  parte
                )
              )}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-[17px] leading-[1.6] text-texto [text-wrap:pretty] md:mt-6 md:text-[18px] lg:max-w-none">
            {topo.frase}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-5 md:mt-8 lg:mt-9">
            <Link to={enderecoNexuFood(lang)} className={BOTAO_NEXUFOOD}>
              {topo.botao}
            </Link>
            <a
              href="#outros-servicos"
              className="border-b-2 border-azul-claro pb-1 text-[16px] font-semibold leading-normal text-azul-medio transition-colors duration-300 hover:border-azul-medio"
            >
              {topo.ligacao}
            </a>
          </div>
        </div>
      </div>

      <div className="topo-foto">
        <Fotografia
          logo
          nome="topo-tasca"
          larguras={[1280, 1920, 2688]}
          original={[2688, 1512]}
          sizes="(min-width: 1536px) 1351px, (min-width: 1024px) 1209px, 1067px"
          noTelemovel={{ nome: 'topo-tasca-tlm', larguras: [480, 800, 1130], sizes: '100vw' }}
          alt={topo.fotografia}
        />
      </div>
    </section>
  );
}

export default Topo;
