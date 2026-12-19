import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { useAncoraAoChegar } from '../hooks/useAncoraAoChegar';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { semDestaques } from '../utils/destaques';
import Header from '../components/Header';
import Topo from '../components/Topo';
import Footer from '../components/Footer';
import CookieBanner from '../components/CookieBanner';
import BotaoContactoFlutuante from '../components/BotaoContactoFlutuante';
import Design1 from './Design1';
import Design2 from './Design2';
import Design3 from './Design3';
import Design4 from './Design4';
import Mistura from './Mistura';

/**
 * As páginas de teste da página inicial nova (pedidos do Rui, 19/12/2026), em
 * português e, com /us antes, em inglês:
 *
 * - /design-1 a /design-4, os quatro designs. A barra do fundo troca entre as
 *   duas versões do bloco dos restaurantes (?restaurantes=sem-imagem).
 * - /exemplo-1 a /exemplo-3, a mistura dos designs 4 e 2 que ele pediu depois
 *   de os ver. A barra troca entre os seis títulos do topo (?titulo=3).
 *
 * O menu, o topo e o rodapé são os do site, iguais em todas. A barra só existe
 * aqui, e o que se escolhe nela fica no endereço, para dar para mandar a
 * alguém.
 *
 * Fora do Google: noindex na página e no servidor (vercel.json), e fora do
 * sitemap. Quando o Rui escolher, esta pasta fica só com o escolhido, e saem
 * as rotas do App.js, os endereços do useAncora.js e do LanguageContext.js, os
 * cabeçalhos do vercel.json, os títulos que sobram no translations.js e a
 * --barra-de-teste.
 */

const DESIGNS = { 1: Design1, 2: Design2, 3: Design3, 4: Design4 };

const VERSOES = [
  { id: 'video', nome: 'Vídeo e estilos' },
  { id: 'sem-imagem', nome: 'Sem imagem' },
];

// O último valor escolhido em cada barra, para a bandeira não voltar ao primeiro
const ultimos = {};

/** Uma escolha da barra, guardada no endereço (?nome=valor). */
function useEscolha(nome, valores) {
  const [parametros, setParametros] = useSearchParams();
  const pedido = parametros.get(nome);
  const [valor, setValor] = useState(valores.includes(pedido) ? pedido : ultimos[nome] || valores[0]);

  const escolher = (novo) => {
    ultimos[nome] = novo;
    setValor(novo);
    setParametros({ [nome]: novo }, { replace: true, preventScrollReset: true });
  };
  return [valor, escolher];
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

/**
 * A barra fixa do fundo. Cada botão leva também ao sítio que muda (`alvo`):
 * noutro ponto da página, parecia não fazer nada.
 */
function Barra({ nome, opcoes, valor, escolher, alvo, children }) {
  const semAnimacao = usePrefersReducedMotion();

  const trocar = (id) => {
    escolher(id);
    requestAnimationFrame(() => {
      const bloco = document.getElementById(alvo);
      if (bloco) bloco.scrollIntoView({ behavior: semAnimacao ? 'auto' : 'smooth' });
    });
  };

  return (
    <div
      id="barra-de-teste"
      role="group"
      aria-label={nome}
      className="fixed inset-x-0 bottom-0 z-40 flex h-[var(--barra-de-teste)] items-center justify-center gap-1 border-t border-linha bg-white"
    >
      {children}
      {opcoes.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={valor === o.id}
          aria-label={o.descricao}
          title={o.descricao}
          onClick={() => trocar(o.id)}
          className={`min-w-[40px] rounded-full px-3.5 py-2 text-[13px] font-semibold leading-tight transition-colors duration-200 ${
            valor === o.id ? 'bg-azul-profundo text-white' : 'text-texto hover:text-azul-medio'
          }`}
        >
          {o.nome}
        </button>
      ))}
    </div>
  );
}

function Casca({ titulo, barra, children }) {
  return (
    // overflow-x-clip, e não hidden: com hidden, o que fica preso ao descer
    // (sticky) deixava de prender
    <div className="relative overflow-x-clip bg-white pb-[var(--barra-de-teste)] [--barra-de-teste:52px]">
      <Header />
      <main>
        <Topo titulo={titulo} />
        {children}
      </main>
      <Footer />
      <CookieBanner />
      <BotaoContactoFlutuante />
      {barra}
    </div>
  );
}

function PaginaDoDesign({ numero }) {
  const [versao, escolher] = useEscolha(
    'restaurantes',
    VERSOES.map((v) => v.id)
  );
  const Design = DESIGNS[numero];

  return (
    <Casca
      barra={
        <Barra nome="Bloco dos restaurantes" opcoes={VERSOES} valor={versao} escolher={escolher} alvo="restaurantes" />
      }
    >
      <Design versao={versao} />
    </Casca>
  );
}

function PaginaDoExemplo({ numero }) {
  const { t } = useLanguage();
  const titulos = t.topo.titulos;
  const opcoes = titulos.map((frases, i) => ({
    id: String(i + 1),
    nome: String(i + 1),
    descricao: semDestaques(frases.join(' ')),
  }));
  const [titulo, escolher] = useEscolha(
    'titulo',
    opcoes.map((o) => o.id)
  );

  return (
    <Casca
      titulo={titulos[titulo - 1]}
      barra={
        <Barra nome="Título do topo" opcoes={opcoes} valor={titulo} escolher={escolher} alvo="home">
          <span className="mr-1.5 text-[13px] font-semibold text-texto">Título</span>
        </Barra>
      }
    >
      <Mistura exemplo={numero} />
    </Casca>
  );
}

/** Com `numero`, um dos quatro designs; com `exemplo`, um dos três da mistura. */
function PaginaDeTeste({ numero, exemplo }) {
  const { lang } = useLanguage();
  useForaDoGoogle(`${exemplo ? `Exemplo ${exemplo}` : `Design ${numero}`}, Nexugal`, lang);
  useAncoraAoChegar();

  return exemplo ? <PaginaDoExemplo numero={exemplo} /> : <PaginaDoDesign numero={numero} />;
}

export default PaginaDeTeste;
