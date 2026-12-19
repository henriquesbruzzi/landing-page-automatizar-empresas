import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAntesDePintar } from '../utils/antesDePintar';
import Header from '../components/Header';
import Footer from '../components/Footer';

/**
 * Página do Sobre, /sobre e /us/about: "O nosso percurso".
 *
 * Entre 02/10 e 16/12/2026 foi uma coluna da secção "Como trabalhamos", na
 * página inicial. Quem chega por uma ligação desse tempo (/#sobre, /us#sobre)
 * vem cá parar pelo useSeccoesAntigas.
 *
 * Vem já desenhada no HTML (scripts/pre-renderizar.js): o primeiro desenho não
 * pode depender do ecrã nem do que está guardado no browser (CLAUDE.md, 7.4).
 */

// Uma entrada dos parágrafos é uma frase ou uma lista de frases. A lista sai
// num parágrafo só, com cada frase na sua linha e um pequeno espaço entre elas:
// sem o espaço, no telemóvel uma frase que passa à linha seguinte parecia uma
// frase nova.
function comLinhas(entrada) {
  if (!Array.isArray(entrada)) return entrada;
  return entrada.map((linha, i) => (
    <span key={linha} className={i > 0 ? 'mt-2 block' : 'block'}>
      {linha}
    </span>
  ));
}

function SobrePage() {
  const { t } = useLanguage();
  const { subtitle, titulo, paragrafos } = t.about;

  // Quem chega pelo menu ou pelo rodapé vinha a meio de outra página: sem isto,
  // a página abria nessa mesma altura.
  useAntesDePintar(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="relative overflow-hidden bg-white">
      <Header />

      {/* O espaço por cima é o do hero: 80px do menu e 36 da faixa da NexuFood */}
      <main className="px-6 pb-24 pt-[148px] md:px-10 md:pb-32 lg:px-16 lg:pt-[180px]">
        <article className="mx-auto w-full max-w-2xl">
          <p className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.3em] text-azul-medio">
            {subtitle}
          </p>
          <h1 className="mb-10 font-display text-3xl font-bold tracking-[0.05em] text-azul-profundo md:text-4xl lg:text-5xl">
            {titulo}
          </h1>
          <div className="space-y-6">
            {paragrafos.map((paragrafo) => (
              <p key={[].concat(paragrafo).join(' ')} className="text-base leading-relaxed text-texto">
                {comLinhas(paragrafo)}
              </p>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}

export default SobrePage;
