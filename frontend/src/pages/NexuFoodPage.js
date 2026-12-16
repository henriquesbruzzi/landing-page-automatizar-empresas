import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { useAntesDePintar } from '../utils/antesDePintar';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { BOTAO_NEXUFOOD, CAPA_PRATO, LogoNexuFood, Telemovel } from '../components/NexuFood';

/**
 * Página da NexuFood, a app para restaurantes da Nexugal: /nexufood e
 * /us/nexufood. Desenho escolhido pelo Rui a 04/12/2026 ("a montra"): o
 * telemóvel ao centro, com o vídeo de um prato a correr, e os cinco pontos à
 * volta, cada um ligado ao telemóvel por um fio vermelho.
 *
 * Regras do Rui para esta página:
 * - não promete nada além dos cinco pontos e do preço (translations.js);
 * - não tem ligação para a demo;
 * - não usa cookies nem rastreio (o vídeo e as imagens vêm do próprio site).
 *
 * Vem já desenhada no HTML (scripts/pre-renderizar.js), para o WhatsApp
 * mostrar o logótipo e o título dela. Por isso o primeiro desenho não pode
 * depender do ecrã nem do que está guardado no browser (CLAUDE.md, 7.4).
 */

const VIDEO_PRATO = '/video/nexufood-prato.mp4';

// Os quatro estilos de menu, pela ordem da tira
const MENUS = [
  { estilo: 'Cartaz', imagem: '/images/nexufood/menu-cartaz-420.webp' },
  { estilo: 'Programa', imagem: '/images/nexufood/menu-programa-420.webp' },
  { estilo: 'Mosaico', imagem: '/images/nexufood/menu-mosaico-420.webp' },
  { estilo: 'Créditos', imagem: '/images/nexufood/menu-creditos-420.webp' },
];

/**
 * O vídeo do prato, dentro do telemóvel. Corre sozinho, sem som e em
 * repetição.
 *
 * Para não atrasar a página, o HTML traz só a capa (o primeiro quadro), e o
 * vídeo (1,1 MB) só é pedido depois de a página acabar de carregar. Fica pela
 * capa quem pediu menos movimento ou poupança de dados no sistema, e quem tem
 * um telemóvel que não deixa os vídeos arrancar sozinhos (o iPhone em modo de
 * poupança de bateria). Fora do ecrã, o vídeo para.
 */
function VideoDoPrato({ descricao }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;

    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const poupaDados = Boolean(navigator.connection && navigator.connection.saveData);
    if (menosMovimento || poupaDados) return undefined;

    let pedido = false;
    let aVista = true;
    const tocar = () => {
      const promessa = video.play();
      if (promessa && promessa.catch) promessa.catch(() => {});
    };

    const comecar = () => {
      // Sem som, dito das três maneiras: há browsers que só deixam o vídeo
      // arrancar sozinho se o atributo estiver mesmo no elemento
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute('muted', '');
      video.src = VIDEO_PRATO;
      pedido = true;
      if (aVista) tocar();
    };

    if (document.readyState === 'complete') comecar();
    else window.addEventListener('load', comecar, { once: true });

    const observador =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entrada]) => {
              aVista = entrada.isIntersecting;
              if (!pedido) return;
              if (aVista) tocar();
              else video.pause();
            },
            { threshold: 0.1 }
          )
        : null;
    if (observador) observador.observe(video);

    return () => {
      window.removeEventListener('load', comecar);
      if (observador) observador.disconnect();
    };
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={CAPA_PRATO}
      aria-label={descricao}
      className="block h-full w-full object-cover"
    />
  );
}

/**
 * Um dos cinco pontos. No computador fica ao lado do telemóvel, com um fio
 * vermelho que acaba num ponto junto à moldura: os da esquerda com o texto
 * alinhado à direita, os da direita ao contrário. Abaixo de 1024px o fio
 * passa a um ponto vermelho antes do texto, numa lista com fios a separar.
 */
function Ponto({ ponto, lado }) {
  const esquerda = lado === 'esquerda';

  return (
    <li
      className={`flex flex-row-reverse items-start justify-end border-b border-nf-linha py-[15px] text-left lg:items-center lg:border-0 lg:py-0 ${
        esquerda ? 'lg:flex-row lg:text-right' : ''
      }`}
    >
      <div className="min-w-0 flex-1 lg:max-w-[300px] lg:flex-initial">
        <b className="block font-display text-[20px] font-semibold leading-[1.18] tracking-[-0.02em] xl:text-[24px]">
          {ponto.titulo}
        </b>
        <span className="mt-[3px] block font-sans text-[15.5px] font-normal leading-[1.4] text-nf-cinza lg:mt-[5px] xl:text-[16.5px]">
          {ponto.mais}
        </span>
      </div>
      <span
        aria-hidden="true"
        className={`relative mr-3.5 mt-2 block h-2.5 w-2.5 flex-none rounded-full bg-nf-vermelho lg:mt-0 lg:h-[1.5px] lg:w-12 lg:rounded-none xl:w-[88px] ${
          esquerda ? 'lg:ml-[22px] lg:mr-0' : 'lg:mr-[22px]'
        }`}
      >
        <span
          className={`absolute -top-[4.5px] hidden h-[10.5px] w-[10.5px] rounded-full bg-nf-vermelho lg:block ${
            esquerda ? '-right-1.5' : '-left-1.5'
          }`}
        />
      </span>
    </li>
  );
}

function NexuFoodPage() {
  const { lang, t } = useLanguage();
  const n = t.nexufood;
  // O formulário é o do site. O ?assunto=nexufood não mostra campo nenhum: faz
  // o contacto chegar à folha e ao email marcado como "NexuFood"
  // (ContactPage.js).
  const contacto = `${lang === 'pt' ? '/contacto' : '/us/contact'}?assunto=nexufood`;

  // Quem chega pelo menu ou pela secção de exemplos vinha a meio da página
  // inicial: sem isto, a página abria nessa mesma altura.
  useAntesDePintar(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const preco = (
    <>
      {n.preco.antes} <b className="font-bold text-nf-vermelho">{n.preco.valor}</b>
      {n.preco.depois}
    </>
  );

  return (
    <div className="relative overflow-hidden bg-white text-nf-preto">
      <Header />

      <main>
        {/* ---------------- a montra ---------------- */}
        <section className="pb-[76px] pt-28 text-center lg:pb-[120px] lg:pt-[150px]">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16">
            <p className="inline-flex flex-col items-center gap-2.5">
              <LogoNexuFood className="text-[30px] md:text-[38px]" />
              <span className="font-sans text-[14px] font-medium leading-[1.3] text-nf-cinza">{n.produto}</span>
            </p>

            <h1 className="mx-auto mt-[30px] max-w-[1080px] font-display text-[length:clamp(34px,10.6vw,40px)] font-bold leading-[1.02] tracking-[-0.045em] md:mt-11 md:text-[56px] lg:text-[64px] xl:text-[78px] xl:leading-[0.99] xl:tracking-[-0.05em]">
              <span className="block [text-wrap:balance]">{n.titulo[0]}</span>{' '}
              <span className="mt-[0.1em] block [text-wrap:balance]">{n.titulo[1]}</span>
            </h1>

            <div className="mt-12 grid grid-cols-1 justify-items-center text-left lg:mt-20 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:justify-items-stretch">
              {/* No telemóvel fica entre o telemóvel desenhado (order-first) e
                  a lista; no computador, numa linha só sua por cima de tudo,
                  ao centro das duas colunas */}
              <p className="mt-11 w-full max-w-[520px] font-display text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] lg:col-span-3 lg:mb-10 lg:mt-0 lg:max-w-none lg:text-center lg:text-[24px]">
                {n.opcoes}
              </p>
              <ul className="mt-2 w-full max-w-[520px] lg:mt-0 lg:flex lg:max-w-none lg:flex-col lg:justify-around lg:py-[50px]">
                {n.pontos.slice(0, 3).map((ponto) => (
                  <Ponto key={ponto.titulo} ponto={ponto} lado="esquerda" />
                ))}
              </ul>

              <Telemovel className="order-first [--w:236px] md:[--w:270px] lg:order-none lg:mx-[7px] lg:[--w:280px] xl:[--w:310px]">
                <VideoDoPrato descricao={n.video} />
              </Telemovel>

              <ul className="w-full max-w-[520px] lg:flex lg:max-w-none lg:flex-col lg:justify-around lg:py-[50px]">
                {n.pontos.slice(3).map((ponto) => (
                  <Ponto key={ponto.titulo} ponto={ponto} lado="direita" />
                ))}
              </ul>
            </div>

            <p className="mt-11 font-display text-[23px] font-semibold leading-[1.2] tracking-[-0.025em] lg:mt-[72px] lg:text-[30px]">
              {preco}
            </p>
            <Link to={contacto} className={`mt-7 ${BOTAO_NEXUFOOD}`}>
              {n.botao}
            </Link>
          </div>
        </section>

        {/* ---------------- os quatro estilos de menu ---------------- */}
        <section className="bg-nf-preto pt-[72px] text-white lg:pt-[108px]">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16">
            <h2 className="mb-11 text-center font-display text-[31px] font-bold leading-[1.05] tracking-[-0.04em] [text-wrap:balance] lg:mb-[68px] lg:text-[46px]">
              {n.estilos}
            </h2>

            <ul className="grid grid-cols-[repeat(2,auto)] justify-evenly gap-x-3 gap-y-7 md:grid-cols-[repeat(4,auto)] md:justify-between md:gap-6">
              {MENUS.map((menu) => (
                <li key={menu.estilo}>
                  <Telemovel escuro className="[--w:124px] min-[360px]:[--w:146px] md:[--w:150px] lg:[--w:200px] xl:[--w:222px]">
                    <img
                      src={menu.imagem}
                      alt={n.menu.replace('{estilo}', menu.estilo)}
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

            <div className="mt-[68px] flex flex-col items-start gap-[26px] border-t border-nf-aro pb-12 pt-9 lg:mt-[100px] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:pb-[54px] lg:pt-[46px]">
              <p className="flex flex-col items-start gap-2 lg:flex-row lg:items-center lg:gap-[18px]">
                <LogoNexuFood escuro className="text-[30px] lg:text-[34px]" />
                <span className="font-sans text-[14px] font-medium leading-[1.3] text-nf-claro lg:border-l lg:border-nf-divisor lg:pl-[18px]">
                  {n.produto}
                </span>
              </p>
              <div className="flex flex-col items-start gap-[18px] lg:flex-row lg:items-center lg:gap-7">
                <p className="font-sans text-[17px] font-medium leading-[1.3] text-nf-creme">
                  {n.preco.antes}{' '}
                  <b className="font-display text-[22px] font-bold leading-none text-white">{n.preco.valor}</b>
                  {n.preco.depois}
                </p>
                <Link to={contacto} className={BOTAO_NEXUFOOD}>
                  {n.botao}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default NexuFoodPage;
