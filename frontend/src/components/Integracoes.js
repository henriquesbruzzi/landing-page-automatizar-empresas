import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * A tira das ferramentas com que fazemos integrações, numa faixa só sua.
 *
 * Cada entrada com `logo` no translations.js (exemplos.tira) sai como imagem,
 * a cinzento; a que não tiver sai como nome escrito. O nome fica sempre como
 * texto alternativo, que é o que um leitor de ecrã precisa de ouvir.
 */

// A largura de cada logótipo a dividir pela altura. Com isto o browser guarda-lhe
// o espaço antes de ele chegar: sem isto, a tira ganhava uma linha a meio de uma
// descida até à FAQ, no telemóvel, e a página parava 44px ao lado. Um logótipo
// novo entra também aqui.
const PROPORCAO = {
  gmail: 1,
  outlook: 0.9824,
  excel: 1.0078,
  'google-sheets': 0.735,
  primavera: 2.5,
  invoicexpress: 6.8385,
  shopify: 0.8763,
  woocommerce: 1.6732,
};

/** O logótipo de uma ferramenta, a cinzento, ou o nome dela se não houver ficheiro. */
export function Ferramenta({ ferramenta, className = 'h-5 w-auto md:h-6' }) {
  if (!ferramenta.logo) return <span className="font-sans text-sm text-texto">{ferramenta.nome}</span>;
  return (
    <img
      src={ferramenta.logo}
      alt={ferramenta.nome}
      width={PROPORCAO[ferramenta.id] ? Math.round(24 * PROPORCAO[ferramenta.id]) : undefined}
      height={24}
      loading="lazy"
      className={`opacity-60 grayscale ${className}`}
    />
  );
}

function Integracoes() {
  const { t } = useLanguage();
  const { texto, ferramentas } = t.exemplos.tira;

  return (
    <section className="bg-azul-claro/10" aria-labelledby="integracoes-titulo">
      <div className="mx-auto w-full max-w-7xl px-6 py-14 md:px-10 md:py-16 lg:px-16">
        <h2
          id="integracoes-titulo"
          className="text-center font-display text-xs font-semibold uppercase tracking-[0.22em] text-suave"
        >
          {texto}
        </h2>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-6 md:gap-x-7 lg:gap-x-11">
          {ferramentas.map((ferramenta) => (
            <li key={ferramenta.id}>
              <Ferramenta ferramenta={ferramenta} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Integracoes;
