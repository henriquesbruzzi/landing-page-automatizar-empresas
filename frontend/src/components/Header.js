import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { anunciarMenu } from '../utils/menuTelemovel';
import { useAncora } from '../hooks/useAncora';
import { enderecoNexuFood } from './NexuFood';

// Os itens do menu de cima e os do menu de telemóvel. A ordem é a mesma nos
// dois, e foi escolhida pelo Rui a 16/12/2026, com a NexuFood em primeiro.
const ITEM = 'text-texto text-sm tracking-[0.15em] hover:text-azul-profundo transition-all duration-300 relative group';
const ITEM_TELEMOVEL =
  'text-texto text-xl tracking-widest text-center sm:text-2xl sm:tracking-[0.2em] hover:text-azul-medio transition-all duration-300';

// O traço que aparece por baixo de cada item quando o rato lhe passa por cima
function Traco({ cor = 'bg-azul-medio' }) {
  return (
    <span
      className={`absolute -bottom-1 left-0 w-0 h-[1px] ${cor} group-hover:w-full transition-all duration-300`}
    ></span>
  );
}

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { lang, t, toggleLanguage } = useLanguage();
  // Na página inicial, o OUTROS SERVIÇOS desce até à secção. Nas outras
  // páginas com este mesmo menu (NexuFood e Sobre), leva à página inicial, já
  // na secção.
  const ancora = useAncora();
  // Sempre com Link, e não <a href>: há browsers com o redirecionamento antigo
  // do /sobre guardado (useSeccoesAntigas.js), e o Link não pede nada ao servidor.
  const enderecoSobre = lang === 'pt' ? '/sobre' : '/us/about';
  const enderecoContacto = lang === 'pt' ? '/contacto' : '/us/contact';
  // A página da FAQ, e não uma secção: as perguntas saíram da página inicial
  // (pedido do Rui, 19/12/2026)
  const enderecoFaq = lang === 'pt' ? '/faq' : '/us/faq';

  // Trava o scroll do body enquanto o menu mobile está aberto, e diz ao aviso
  // de cookies que saia do ecrã até o menu fechar
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    anunciarMenu(isMenuOpen);
    return () => {
      document.body.style.overflow = '';
      anunciarMenu(false);
    };
  }, [isMenuOpen]);

  // Fecha o menu mobile se o ecrã chegar aos 1024px com ele aberto (um tablet
  // que roda para o lado). Sem isto, o menu desaparecia e o scroll da página
  // ficava travado.
  useEffect(() => {
    const ecraLargo = window.matchMedia('(min-width: 1024px)');
    const fechar = (e) => {
      if (e.matches) setIsMenuOpen(false);
    };
    ecraLargo.addEventListener('change', fechar);
    return () => ecraLargo.removeEventListener('change', fechar);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const fecharMenu = () => setIsMenuOpen(false);

  // Se estiver em PT, mostra bandeira dos EUA para trocar para EN
  // Se estiver em EN, mostra bandeira de Portugal para trocar para PT
  const flagIcon = lang === 'pt' ? '/icons/united-states-120.png' : '/icons/portugal-120.png';
  const flagAlt = lang === 'pt' ? 'Switch to English' : 'Mudar para Português';

  return (
    // Branco sólido, sempre: o menu nunca fica por cima de uma fotografia
    // (pedido do Rui, 16/12/2026). Tem 80px, que é a folga com que as secções
    // param por baixo dele (scroll-padding-top do index.css).
    <header className="fixed top-0 left-0 w-full z-50 bg-white border-b border-linha">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 relative z-50">
        {/* 79px, mais o fio de baixo */}
        <div className="flex items-center justify-between h-[79px]">
          {/* Logo */}
          <a
            href={lang === 'pt' ? '/' : '/us'}
            className="font-orbitron text-azul-medio text-lg md:text-xl font-bold tracking-[0.2em] hover:text-azul-profundo transition-colors duration-300 relative z-50"
            aria-label="Nexugal, ir para a página principal"
          >
            NEXUGAL
          </a>

          {/* Desktop Navigation. Só a partir de 1024px (lg): abaixo disso o
              menu inteiro, a 15px, não cabe ao lado do logótipo e passa ao
              menu de telemóvel. Um item novo obriga a refazer a conta aos
              1024px, onde sobra menos espaço. */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Navegação principal">
            {/* A NexuFood, a app para restaurantes: página própria */}
            <Link
              to={enderecoNexuFood(lang)}
              className="text-nf-preto text-sm font-semibold tracking-[0.15em] transition-all duration-300 relative group"
            >
              {t.nav.nexufood}
              <Traco cor="bg-nf-vermelho" />
            </Link>
            <a href={ancora('#outros-servicos')} className={ITEM}>
              {t.nav.outros}
              <Traco />
            </a>
            <Link to={enderecoSobre} className={ITEM}>
              {t.nav.about}
              <Traco />
            </Link>
            <Link to={enderecoFaq} className={ITEM}>
              {t.nav.faq}
              <Traco />
            </Link>
            <Link
              to={enderecoContacto}
              className="rounded-full bg-azul-medio px-6 py-2 text-sm font-semibold tracking-[0.06em] text-white transition-colors duration-300 hover:bg-azul-profundo active:scale-95"
            >
              {t.nav.contactar}
            </Link>

            {/* Bandeira para trocar idioma */}
            <button
              onClick={toggleLanguage}
              className="w-8 h-8 rounded-full overflow-hidden border border-linha hover:border-azul-medio transition-all duration-300 cursor-pointer flex-shrink-0 hover:scale-110"
              title={flagAlt}
            >
              <img
                src={flagIcon}
                alt={flagAlt}
                className="w-full h-full object-cover"
              />
            </button>
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-[6px] group z-50 relative"
            aria-label="Menu"
            aria-expanded={isMenuOpen}
          >
            <span
              className={`block w-6 h-[2px] bg-azul-profundo transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-[8px]' : ''
              }`}
            ></span>
            <span
              className={`block w-6 h-[2px] bg-azul-profundo transition-all duration-300 ${
                isMenuOpen ? 'opacity-0 scale-0' : ''
              }`}
            ></span>
            <span
              className={`block w-6 h-[2px] bg-azul-profundo transition-all duration-300 ${
                isMenuOpen ? '-rotate-45 -translate-y-[8px]' : ''
              }`}
            ></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay. Em ecrãs baixos (até 500px de altura, um
          telemóvel deitado) a lista não cabe com 40px entre itens: centra-se
          abaixo da faixa do logótipo (pt-20, a altura do cabeçalho) e os itens
          ficam a 6px. Entre 501 e 600px de altura (um telemóvel pequeno ao
          alto, 320x568) ficam a 24px, pela mesma razão. */}
      <div
        className={`lg:hidden fixed inset-0 w-screen h-screen bg-white z-40 transition-all duration-300 flex flex-col justify-center items-center [@media(max-height:500px)]:pt-20 ${
          isMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center justify-center gap-10 [@media_(min-height:501px)_and_(max-height:600px)]:gap-6 [@media(max-height:500px)]:gap-1.5">
          <Link
            to={enderecoNexuFood(lang)}
            onClick={fecharMenu}
            className="text-nf-preto text-xl font-semibold tracking-widest text-center sm:text-2xl sm:tracking-[0.2em] transition-all duration-300"
          >
            {t.nav.nexufood}
          </Link>
          <a href={ancora('#outros-servicos')} onClick={fecharMenu} className={ITEM_TELEMOVEL}>
            {t.nav.outros}
          </a>
          <Link to={enderecoSobre} onClick={fecharMenu} className={ITEM_TELEMOVEL}>
            {t.nav.about}
          </Link>
          <Link to={enderecoFaq} onClick={fecharMenu} className={ITEM_TELEMOVEL}>
            {t.nav.faq}
          </Link>
          <Link
            to={enderecoContacto}
            onClick={fecharMenu}
            className="rounded-full bg-azul-medio px-9 py-3.5 text-base font-semibold tracking-[0.06em] text-white transition-colors duration-300 hover:bg-azul-profundo active:scale-95 [@media(max-height:500px)]:px-6 [@media(max-height:500px)]:py-2 [@media(max-height:500px)]:text-sm"
          >
            {t.nav.contactar}
          </Link>

          {/* Bandeira para trocar idioma - Mobile */}
          <button
            onClick={() => {
              setIsMenuOpen(false);
              toggleLanguage();
            }}
            className="w-10 h-10 rounded-full overflow-hidden border border-linha hover:border-azul-medio [@media(max-height:500px)]:mt-1 [@media(max-height:500px)]:w-8 [@media(max-height:500px)]:h-8 transition-all duration-300"
            title={flagAlt}
          >
            <img
              src={flagIcon}
              alt={flagAlt}
              className="w-full h-full object-cover"
            />
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
