import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { useAncoraAoChegar } from '../hooks/useAncoraAoChegar';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import Header from '../components/Header';
import Topo from '../components/Topo';
import Footer from '../components/Footer';
import CookieBanner from '../components/CookieBanner';
import BotaoContactoFlutuante from '../components/BotaoContactoFlutuante';
import Design1 from './Design1';
import Design2 from './Design2';
import Design3 from './Design3';
import Design4 from './Design4';

/**
 * As páginas de teste dos quatro designs da página inicial (pedido do Rui,
 * 19/12/2026): /design-1 a /design-4, e em inglês /us/design-1 a
 * /us/design-4. O menu, o topo e o rodapé são os do site, iguais nos quatro.
 * Cada design é só o que está entre o topo e o rodapé.
 *
 * A barra do fundo troca entre as duas versões do bloco dos restaurantes. Só
 * existe aqui. A versão fica no endereço (?restaurantes=sem-imagem), para dar
 * para mandar a alguém.
 *
 * Fora do Google: noindex na página e no servidor (vercel.json), e fora do
 * sitemap. Quando o Rui escolher um design, esta pasta fica só com ele, e saem
 * as rotas do App.js, os endereços do useAncora.js e do LanguageContext.js, os
 * cabeçalhos do vercel.json e a --barra-de-teste.
 */

const DESIGNS = { 1: Design1, 2: Design2, 3: Design3, 4: Design4 };

const VERSOES = [
  { id: 'video', nome: 'Vídeo e estilos' },
  { id: 'sem-imagem', nome: 'Sem imagem' },
];

// A última versão escolhida, para a bandeira não voltar à primeira
let ultima = VERSOES[0].id;

function useVersao() {
  const [parametros, setParametros] = useSearchParams();
  const pedida = parametros.get('restaurantes');
  const [versao, setVersao] = useState(VERSOES.some((v) => v.id === pedida) ? pedida : ultima);

  const escolher = (id) => {
    ultima = id;
    setVersao(id);
    setParametros({ restaurantes: id }, { replace: true, preventScrollReset: true });
  };
  return [versao, escolher];
}

function useForaDoGoogle(titulo, lang) {
  useEffect(() => {
    document.title = titulo;
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en-US';
    const robots = document.querySelector('meta[name="robots"]');
    if (!robots) return undefined;
    const antes = robots.getAttribute('content');
    robots.setAttribute('content', 'noindex, nofollow');
    return () => robots.setAttribute('content', antes);
  }, [titulo, lang]);
}

function PaginaDeTeste({ numero }) {
  const { lang } = useLanguage();
  const [versao, escolher] = useVersao();
  const semAnimacao = usePrefersReducedMotion();
  const Design = DESIGNS[numero];

  useForaDoGoogle(`Design ${numero}, Nexugal`, lang);
  useAncoraAoChegar();

  // Trocar de versão leva ao bloco dos restaurantes: noutro sítio da página, o
  // botão parecia não fazer nada
  const trocar = (id) => {
    escolher(id);
    requestAnimationFrame(() => {
      const bloco = document.getElementById('restaurantes');
      if (bloco) bloco.scrollIntoView({ behavior: semAnimacao ? 'auto' : 'smooth' });
    });
  };

  return (
    // overflow-x-clip, e não hidden: com hidden, o que fica preso ao descer
    // (sticky) deixava de prender
    <div className="relative overflow-x-clip bg-white pb-[var(--barra-de-teste)] [--barra-de-teste:52px]">
      <Header />
      <main>
        <Topo />
        <Design versao={versao} />
      </main>
      <Footer />
      <CookieBanner />
      <BotaoContactoFlutuante />

      <div
        id="barra-de-teste"
        role="group"
        aria-label="Bloco dos restaurantes"
        className="fixed inset-x-0 bottom-0 z-40 flex h-[var(--barra-de-teste)] items-center justify-center gap-1 border-t border-linha bg-white"
      >
        {VERSOES.map((v) => (
          <button
            key={v.id}
            type="button"
            aria-pressed={versao === v.id}
            onClick={() => trocar(v.id)}
            className={`rounded-full px-4 py-2 text-[13px] font-semibold leading-tight transition-colors duration-200 ${
              versao === v.id ? 'bg-azul-profundo text-white' : 'text-texto hover:text-azul-medio'
            }`}
          >
            {v.nome}
          </button>
        ))}
      </div>
    </div>
  );
}

export default PaginaDeTeste;
