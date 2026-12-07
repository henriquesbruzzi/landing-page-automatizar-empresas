import React, { useEffect, useRef, useState } from 'react';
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
function VideoDoPrato({ descricao, comSom, aoTempo }) {
  const ref = useRef(null);
  const aoTempoRef = useRef(aoTempo);
  aoTempoRef.current = aoTempo;

  // O altifalante liga e desliga a voz. O vídeo arranca sempre sem som.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = !comSom;
    if (comSom) {
      video.removeAttribute('muted');
      const promessa = video.play();
      if (promessa && promessa.catch) promessa.catch(() => {});
    }
  }, [comSom]);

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

    // As legendas seguem o tempo do vídeo
    const tempo = () => aoTempoRef.current && aoTempoRef.current(video.currentTime);
    video.addEventListener('timeupdate', tempo);

    return () => {
      window.removeEventListener('load', comecar);
      video.removeEventListener('timeupdate', tempo);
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
 * As setas. Cada ponto tem uma seta que acaba no sítio exato do ecrã de onde
 * vem. O desenho é um SVG por cima do aparelho, com as medidas em milésimos da
 * largura dele: assim cresce e encolhe com o aparelho, em qualquer ecrã, sem
 * contas feitas no browser (a página vem já desenhada no HTML).
 *
 * Os sítios (ALVOS_*) são frações do ecrã do aparelho: x da esquerda para a
 * direita, y de cima para baixo. Mudam quando as imagens mudarem.
 */
const VERMELHO = '#D7261E';

// O telemóvel (components/NexuFood.js): 9 por 18,77, moldura de 3,4%
const TEL = { l: 1000, a: 2086, aro: 34 };
// A calha entre o telemóvel e os textos, por onde as setas saem
const CALHA_TEL = 170;
// A que altura do telemóvel fica cada texto, de cima para baixo
const ALTURAS = [0.17, 0.5, 0.83];
// PROVISÓRIO (esboço de 07/12/2026): só o primeiro aponta para o que lá está
// (o vídeo do prato). O ecrã atual não mostra reservas nem o registo.
const ALVOS_CLIENTE = [
  { x: 0.63, y: 0.43 },
  { x: 0.8, y: 0.585 },
  { x: 0.74, y: 0.925 },
];

// O ecrã do estabelecimento: um tablet deitado, 4 por 3, moldura de 2,4%
const TAB = { l: 1000, a: 750, aro: 24 };
const CALHA_TAB = 100;
// Onde fica o meio de cada texto, por baixo do tablet
const COLUNAS = [0.25, 0.75];
// PROVISÓRIO: a imagem do estabelecimento ainda não chegou
const ALVOS_ESTABELECIMENTO = [
  { x: 0.27, y: 0.62 },
  { x: 0.73, y: 0.62 },
];

function Traco({ d }) {
  return (
    <>
      <path d={d} stroke="#fff" strokeWidth="5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <path d={d} stroke={VERMELHO} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </>
  );
}

function Ponta({ pontos, x, y, raio }) {
  return (
    <>
      <circle cx={x} cy={y} r={raio} fill={VERMELHO} fillOpacity="0.28" />
      <polygon
        points={pontos}
        fill={VERMELHO}
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinejoin="round"
        paintOrder="stroke"
        vectorEffect="non-scaling-stroke"
      />
    </>
  );
}

/** Setas que saem da direita do telemóvel e entram no ecrã. */
function SetasDoTelemovel({ alvos }) {
  const p = 58;
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${TEL.l + CALHA_TEL} ${TEL.a}`}
      fill="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {alvos.map((alvo, i) => {
        const x = TEL.aro + alvo.x * (TEL.l - 2 * TEL.aro);
        const y = TEL.aro + alvo.y * (TEL.a - 2 * TEL.aro);
        const cotovelo = TEL.l + CALHA_TEL * (0.3 + 0.2 * i);
        return (
          <g key={`${alvo.x}-${alvo.y}`}>
            <Traco d={`M${TEL.l + CALHA_TEL} ${ALTURAS[i] * TEL.a}H${cotovelo}V${y}H${x + p}`} />
            <Ponta x={x} y={y} raio={36} pontos={`${x},${y} ${x + p},${y - p * 0.5} ${x + p},${y + p * 0.5}`} />
          </g>
        );
      })}
    </svg>
  );
}

/** Setas que sobem de baixo do tablet e entram no ecrã. */
function SetasDoTablet({ alvos }) {
  const p = 30;
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${TAB.l} ${TAB.a + CALHA_TAB}`}
      fill="none"
      className="pointer-events-none absolute left-0 top-0 w-full"
    >
      {alvos.map((alvo, i) => {
        const x = TAB.aro + alvo.x * (TAB.l - 2 * TAB.aro);
        const y = TAB.aro + alvo.y * (TAB.a - 2 * TAB.aro);
        return (
          <g key={`${alvo.x}-${alvo.y}`}>
            <Traco d={`M${COLUNAS[i] * TAB.l} ${TAB.a + CALHA_TAB}V${TAB.a + CALHA_TAB * 0.5}H${x}V${y + p}`} />
            <Ponta x={x} y={y} raio={19} pontos={`${x},${y} ${x - p * 0.5},${y + p} ${x + p * 0.5},${y + p}`} />
          </g>
        );
      })}
    </svg>
  );
}

function TextoDoPonto({ ponto }) {
  return (
    <>
      <b className="block font-display text-[14px] font-semibold leading-[1.18] tracking-[-0.02em] min-[360px]:text-[15px] min-[400px]:text-[16px] md:text-[20px] lg:text-[18px] xl:text-[22px]">
        {ponto.titulo}
      </b>
      <span className="mt-[3px] block font-sans text-[12.5px] font-normal leading-[1.35] text-nf-cinza min-[360px]:text-[13px] md:text-[15.5px] lg:text-[14.5px] xl:text-[16px]">
        {ponto.mais}
      </span>
    </>
  );
}

/** A moldura de um tablet deitado, com o ecrã lá dentro. */
function Tablet({ children }) {
  return (
    <div className="aspect-[4/3] w-full rounded-[5%/6.67%] bg-nf-preto p-[2.4%] shadow-[0_34px_60px_-28px_rgba(23,18,18,0.5)]">
      <div className="relative h-full w-full overflow-hidden rounded-[3%/4%] bg-white">{children}</div>
    </div>
  );
}

/**
 * SÓ PARA O ESBOÇO: o lugar da imagem do estabelecimento, que ainda não
 * chegou. Sai daqui quando ela chegar.
 */
function EcraPorChegar() {
  const zona =
    'flex flex-1 items-start justify-center rounded-[6%/8%] pt-[7%] border-[1.5px] border-dashed border-[#B5ABA6] text-center font-sans text-[11px] font-medium text-nf-cinza md:text-[13px]';
  return (
    <div className="flex h-full w-full flex-col bg-[#F4F0ED] p-[5%]">
      <p className="font-display text-[13px] font-semibold leading-tight text-nf-preto md:text-[16px]">
        Ecrã do estabelecimento
      </p>
      <p className="font-sans text-[11px] text-nf-cinza md:text-[13px]">imagem a chegar</p>
      <div className="mt-[4%] flex flex-1 gap-[4%]">
        <div className={zona}>avisos da equipa</div>
        <div className={zona}>pedidos</div>
      </div>
    </div>
  );
}

function Altifalante({ ligado }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9.5h3l4.5-3.7v12.4L7 14.5H4z" fill="currentColor" />
      {ligado ? (
        <path d="M15.2 9.2a4 4 0 0 1 0 5.6M17.8 6.6a7.6 7.6 0 0 1 0 10.8" />
      ) : (
        <path d="M15.6 9.6l4.8 4.8M20.4 9.6l-4.8 4.8" />
      )}
    </svg>
  );
}

/**
 * O ecrã do cliente: o telemóvel com o vídeo do prato, os três pontos ao
 * lado, cada um com a sua seta, e as legendas por baixo. O vídeo arranca sem
 * som; a voz ouve-se ao tocar no altifalante.
 */
function EcraDoCliente({ n }) {
  const [comSom, setComSom] = useState(false);
  const [legenda, setLegenda] = useState(n.legendas[0].texto);
  const aoTempo = (t) => {
    const atual = n.legendas.find((l) => t >= l.de && t < l.ate);
    if (atual) setLegenda(atual.texto);
  };

  return (
    <section aria-labelledby="nf-cliente" className="mx-auto w-full max-w-[540px] lg:mx-0 lg:max-w-none">
      <h2 id="nf-cliente" className="mb-5 font-display text-[18px] font-semibold leading-tight tracking-[-0.02em] md:text-[21px] lg:mb-6">
        {n.cliente.titulo}
      </h2>

      <div className="grid grid-cols-[auto_minmax(0,1fr)] [--w:150px] min-[360px]:[--w:172px] min-[400px]:[--w:190px] md:[--w:240px] lg:[--w:206px] xl:[--w:250px]">
        <div className="relative w-[calc(var(--w)*1.17)]">
          <Telemovel>
            <VideoDoPrato descricao={n.video} comSom={comSom} aoTempo={aoTempo} />
            <button
              type="button"
              onClick={() => setComSom(!comSom)}
              aria-pressed={comSom}
              aria-label={comSom ? n.som.desligar : n.som.ligar}
              className="absolute right-[5%] top-[2.6%] flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition-colors duration-300 hover:bg-black/80 md:h-10 md:w-10"
            >
              <Altifalante ligado={comSom} />
            </button>
          </Telemovel>
          <SetasDoTelemovel alvos={ALVOS_CLIENTE} />
        </div>

        <ul className="relative">
          {n.cliente.pontos.map((ponto, i) => (
            <li key={ponto.titulo} className="absolute inset-x-0 -translate-y-1/2 pl-2 md:pl-3" style={{ top: `${ALTURAS[i] * 100}%` }}>
              <TextoDoPonto ponto={ponto} />
            </li>
          ))}
        </ul>
      </div>

      {/* As legendas: o que a voz diz, para quem vê sem som */}
      <p className="mt-5 flex min-h-[58px] items-center justify-center rounded-[14px] bg-nf-preto px-4 py-2.5 text-center font-sans text-[14.5px] font-medium leading-[1.3] text-white md:text-[16px]">
        {legenda}
      </p>
    </section>
  );
}

/**
 * O ecrã do estabelecimento: o tablet, com os dois pontos por baixo, cada um
 * com a sua seta a subir até ao sítio do ecrã de onde vem.
 */
function EcraDoEstabelecimento({ n }) {
  return (
    <section aria-labelledby="nf-estabelecimento" className="mx-auto w-full max-w-[540px] lg:mx-0 lg:max-w-none">
      <h2 id="nf-estabelecimento" className="mb-5 font-display text-[18px] font-semibold leading-tight tracking-[-0.02em] md:text-[21px] lg:mb-6">
        {n.estabelecimento.titulo}
      </h2>

      <div className="relative">
        <Tablet>
          <EcraPorChegar />
        </Tablet>
        <SetasDoTablet alvos={ALVOS_ESTABELECIMENTO} />
      </div>

      <ul className="mt-[11.5%] grid grid-cols-2 gap-x-4 text-center">
        {n.estabelecimento.pontos.map((ponto) => (
          <li key={ponto.titulo}>
            <TextoDoPonto ponto={ponto} />
          </li>
        ))}
      </ul>
    </section>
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

            <div className="mt-12 grid grid-cols-1 gap-y-14 text-left lg:mt-20 lg:grid-cols-2 lg:items-start lg:gap-x-14 xl:gap-x-[72px]">
              <EcraDoCliente n={n} />
              <EcraDoEstabelecimento n={n} />
            </div>

            <p className="mt-12 font-display text-[23px] font-semibold leading-[1.2] tracking-[-0.025em] lg:mt-[72px] lg:text-[30px]">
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
