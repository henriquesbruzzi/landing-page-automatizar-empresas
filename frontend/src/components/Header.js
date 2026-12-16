import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { anunciarMenu } from '../utils/menuTelemovel';
import { useAncora } from '../hooks/useAncora';
import { Novo, enderecoNexuFood } from './NexuFood';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { lang, t, toggleLanguage } = useLanguage();
  const navigate = useNavigate();
  // Na página inicial, o HOME e o EXEMPLOS descem até à secção. Nas outras
  // páginas com este mesmo menu (NexuFood e Sobre), levam à página inicial.
  const ancora = useAncora();
  // Sempre com Link, e não <a href>: há browsers com o redirecionamento antigo
  // do /sobre guardado (useSobreAntigo.js), e o Link não pede nada ao servidor.
  const enderecoSobre = lang === 'pt' ? '/sobre' : '/us/about';
  const { pathname } = useLocation();
  // A faixa da NexuFood aparece em todas as páginas com este menu menos na
  // própria página da NexuFood, para onde ela leva.
  const mostrarFaixa = pathname.replace(/\/+$/, '') !== enderecoNexuFood(lang);
  // Fecha-se quando a página desce e quando o menu de telemóvel abre: aí o
  // cabeçalho volta aos 80px de sempre, e as secções continuam a parar logo
  // abaixo dele (scroll-padding-top do index.css).
  const faixaAberta = mostrarFaixa && !isScrolled && !isMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    // Quem chega a meio da página (uma secção no endereço, ou a recarregar)
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
  // que roda para o lado). Sem isto, o cabeçalho ficava a tapar a página toda,
  // em branco, com o scroll travado.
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

  // Se estiver em PT, mostra bandeira dos EUA para trocar para EN
  // Se estiver em EN, mostra bandeira de Portugal para trocar para PT
  const flagIcon = lang === 'pt' ? '/icons/united-states-120.png' : '/icons/portugal-120.png';
  const flagAlt = lang === 'pt' ? 'Switch to English' : 'Mudar para Português';

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isMenuOpen
          ? 'bg-white h-screen overflow-hidden'
          : isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-linha'
          : 'bg-transparent'
      }`}
    >
      {/* A faixa preta da NexuFood, em todos os tamanhos (pedido do Rui,
          07/12/2026). Com 36px de altura (h-9): o hero tem esse espaço a mais
          por cima (Hero.js). */}
      {mostrarFaixa && (
        <Link
          to={enderecoNexuFood(lang)}
          tabIndex={faixaAberta ? undefined : -1}
          aria-hidden={faixaAberta ? undefined : true}
          className={`relative z-50 block overflow-hidden bg-nf-preto text-white transition-[height] duration-300 ${
            faixaAberta ? 'h-9' : 'h-0'
          }`}
        >
          <span className="mx-auto flex h-9 max-w-7xl items-center justify-center gap-2 whitespace-nowrap px-3 font-sans text-[12px] min-[360px]:text-[13px]">
            <Novo>{t.nav.novo}</Novo>
            <span>
              <b className="font-semibold">NexuFood</b>
              {t.nav.faixa.texto}
            </span>
            <span className="font-semibold underline underline-offset-[3px]">{t.nav.faixa.ver}</span>
          </span>
        </Link>
      )}

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 relative z-50">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href={lang === 'pt' ? '/' : '/us'}
            className="font-orbitron text-azul-medio text-lg md:text-xl font-bold tracking-[0.2em] hover:text-azul-profundo transition-colors duration-300 relative z-50"
            aria-label="Nexugal, ir para a página principal"
          >
            NEXUGAL
          </a>

          {/* Desktop Navigation. Só a partir de 1024px (lg): abaixo disso
              o menu inteiro, a 15px, não cabe ao lado do logótipo (pede
              cerca de 975px em português) e passa ao menu de telemóvel.
              Até 1279px os itens ficam a 32px uns dos outros, e não a 40:
              com o item da NexuFood, a 1024px sobravam 29px entre o logótipo
              e o HOME. */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10" aria-label="Navegação principal">
            <a
              href={ancora('#home')}
              className="text-texto text-sm tracking-[0.15em] hover:text-azul-profundo transition-all duration-300 relative group"
            >
              {t.nav.home}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-azul-medio group-hover:w-full transition-all duration-300"></span>
            </a>
            <a
              href={ancora('#exemplos')}
              className="text-texto text-sm tracking-[0.15em] hover:text-azul-profundo transition-all duration-300 relative group"
            >
              {t.nav.services}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-azul-medio group-hover:w-full transition-all duration-300"></span>
            </a>
            {/* A NexuFood, a app para restaurantes: página própria. A etiqueta
                "Novo" está fora do fluxo, por cima do espaço entre itens, para
                não gastar largura: aos 1024px o menu está no limite. */}
            <Link
              to={enderecoNexuFood(lang)}
              className="text-nf-preto text-sm font-semibold tracking-[0.15em] transition-all duration-300 relative group"
            >
              {t.nav.nexufood}
              <Novo className="absolute -top-[15px] -right-[26px]">{t.nav.novo}</Novo>
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-nf-vermelho group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              to={enderecoSobre}
              className="text-texto text-sm tracking-[0.15em] hover:text-azul-profundo transition-all duration-300 relative group"
            >
              {t.nav.about}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-azul-medio group-hover:w-full transition-all duration-300"></span>
            </Link>
            <button
              onClick={() => navigate(lang === 'pt' ? '/faq' : '/us/faq')}
              className="text-texto text-sm tracking-[0.15em] hover:text-azul-profundo transition-all duration-300 relative group cursor-pointer"
            >
              {t.nav.faq}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-azul-medio group-hover:w-full transition-all duration-300"></span>
            </button>

            {/* Mesmo destino do "Falar connosco" do hero */}
            <button
              onClick={() => navigate(lang === 'pt' ? '/contacto' : '/us/contact')}
              className="text-texto text-sm tracking-[0.15em] hover:text-azul-profundo transition-all duration-300 relative group cursor-pointer"
            >
              {t.nav.contact}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-azul-medio group-hover:w-full transition-all duration-300"></span>
            </button>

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
          telemóvel deitado) a lista não cabe com 40px entre itens: o HOME
          ficava cortado em cima e a bandeira em baixo. Aí a lista centra-se
          abaixo da faixa do logótipo (pt-20, a altura do cabeçalho) e os
          itens ficam a 6px (eram 12px até 04/12/2026, antes de entrar o
          item da NexuFood). Entre 501 e 600px de altura (um telemóvel
          pequeno ao alto, 320x568) ficam a 24px, pela mesma razão: com 40px
          o HOME subia para trás do logótipo. */}
      <div
        className={`lg:hidden fixed inset-0 w-screen h-screen bg-white z-40 transition-all duration-300 flex flex-col justify-center items-center [@media(max-height:500px)]:pt-20 ${
          isMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center justify-center gap-10 [@media_(min-height:501px)_and_(max-height:600px)]:gap-6 [@media(max-height:500px)]:gap-1.5">
          <a
            href={ancora('#home')}
            onClick={() => setIsMenuOpen(false)}
            className="text-texto text-xl tracking-widest text-center sm:text-2xl sm:tracking-[0.2em] hover:text-azul-medio transition-all duration-300"
          >
            {t.nav.home}
          </a>
          <a
            href={ancora('#exemplos')}
            onClick={() => setIsMenuOpen(false)}
            className="text-texto text-xl tracking-widest text-center sm:text-2xl sm:tracking-[0.2em] hover:text-azul-medio transition-all duration-300"
          >
            {t.nav.services}
          </a>
          <Link
            to={enderecoNexuFood(lang)}
            onClick={() => setIsMenuOpen(false)}
            className="relative text-nf-preto text-xl font-semibold tracking-widest text-center sm:text-2xl sm:tracking-[0.2em] transition-all duration-300"
          >
            {t.nav.nexufood}
            <Novo className="absolute left-full top-1/2 ml-2 -translate-y-1/2">{t.nav.novo}</Novo>
          </Link>
          <Link
            to={enderecoSobre}
            onClick={() => setIsMenuOpen(false)}
            className="text-texto text-xl tracking-widest text-center sm:text-2xl sm:tracking-[0.2em] hover:text-azul-medio transition-all duration-300"
          >
            {t.nav.about}
          </Link>
          <button
            onClick={() => {
              setIsMenuOpen(false);
              navigate(lang === 'pt' ? '/faq' : '/us/faq');
            }}
            className="text-texto text-xl tracking-widest text-center sm:text-2xl sm:tracking-[0.2em] hover:text-azul-medio transition-all duration-300 cursor-pointer"
          >
            {t.nav.faq}
          </button>
          <button
            onClick={() => {
              setIsMenuOpen(false);
              navigate(lang === 'pt' ? '/contacto' : '/us/contact');
            }}
            className="text-texto text-xl tracking-widest text-center sm:text-2xl sm:tracking-[0.2em] hover:text-azul-medio transition-all duration-300 cursor-pointer"
          >
            {t.nav.contact}
          </button>

          {/* Bandeira para trocar idioma - Mobile */}
          <button
            onClick={() => {
              setIsMenuOpen(false);
              toggleLanguage();
            }}
            className="w-10 h-10 rounded-full overflow-hidden border border-linha hover:border-azul-medio mt-4 [@media(max-height:500px)]:mt-1 [@media(max-height:500px)]:w-8 [@media(max-height:500px)]:h-8 transition-all duration-300"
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
