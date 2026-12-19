import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { BOTAO_NEXUFOOD, Telemovel, enderecoNexuFood } from './NexuFood';
import { CONTENTOR, FRASE, ROTULO, TITULO, Texto } from './PecasInicio';
import VideoDoPrato from './VideoDoPrato';

/**
 * Os restaurantes: um cartão dividido ao meio, com o texto de um lado e a
 * NexuFood do outro, num painel preto. É o exemplo 1 que o Rui escolheu a
 * 19/12/2026 (CLAUDE.md, 7.51).
 *
 * O id "restaurantes" diz ao botão flutuante que este bloco está no ecrã: tem
 * telemóveis, e o botão não lhes pode passar por cima.
 */

// Os dois ecrãs ao lado do vídeo: são estilos de menu da app
const ESTILOS = [
  { nome: 'Programa', ficheiro: 'menu-programa' },
  { nome: 'Créditos', ficheiro: 'menu-creditos' },
];

/**
 * O telemóvel do vídeo e, ao lado, os dois estilos um por cima do outro, com a
 * mesma altura dos dois lados. A largura do telemóvel vem da variável --p, e a
 * dos estilos é a conta que a faz bater certo com o espaço de 16px entre eles.
 */
function Montra() {
  const { t } = useLanguage();
  return (
    <div className="flex items-center justify-center gap-4 bg-nf-preto py-10 [--p:min(184px,calc((100vw-90px)/1.5))] md:gap-6 md:py-14 md:[--p:240px] lg:[--p:236px] xl:py-16 xl:[--p:272px]">
      <Telemovel escuro className="[--w:var(--p)]">
        <VideoDoPrato descricao={t.nexufood.video} />
      </Telemovel>
      <ul className="flex flex-col gap-4">
        {ESTILOS.map(({ nome, ficheiro }) => (
          <li key={nome}>
            <Telemovel escuro className="[--w:calc(var(--p)/2-4px)]">
              <img
                src={`/images/nexufood/${ficheiro}-420.webp`}
                alt={t.nexufood.menu.replace('{estilo}', nome)}
                width="420"
                height="909"
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover"
              />
            </Telemovel>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Restaurantes() {
  const { lang, t } = useLanguage();
  const dados = t.exemplos.nexufood;

  return (
    <section id="restaurantes" className="pt-14 md:pt-20 lg:pt-24" aria-labelledby="restaurantes-titulo">
      <div className={CONTENTOR}>
        <div className="grid overflow-hidden rounded-[28px] bg-white shadow-azul lg:grid-cols-2">
          <div className="flex flex-col justify-center p-7 md:p-12 lg:p-10 xl:p-14">
            <p className={`mb-4 text-nf-escuro ${ROTULO}`}>{dados.rotulo}</p>
            <h2 id="restaurantes-titulo" className={TITULO}>
              {t.nexufood.titulo.map((frase, i) => (
                <React.Fragment key={frase}>
                  {i > 0 && ' '}
                  <span className="block [text-wrap:balance]">
                    <Texto>{frase}</Texto>
                  </span>
                </React.Fragment>
              ))}
            </h2>
            <div className="mt-6 flex flex-col items-start gap-7 xl:mt-8">
              <p className={FRASE}>{dados.texto}</p>
              <Link to={enderecoNexuFood(lang)} className={BOTAO_NEXUFOOD}>
                {dados.botao}
              </Link>
            </div>
          </div>
          <Montra />
        </div>
      </div>
    </section>
  );
}

export default Restaurantes;
