import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { BOTAO_NEXUFOOD, Telemovel, enderecoNexuFood } from '../components/NexuFood';
import VideoDoPrato from '../components/VideoDoPrato';

/**
 * O que os quatro designs têm em comum: medidas, letras, botões e os
 * telemóveis da NexuFood. Os textos são os da página inicial, do
 * translations.js. Aqui não se escreve nenhum.
 */

// A mesma largura e as mesmas margens do menu, do topo e do rodapé
export const CONTENTOR = 'mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16';

export const ROTULO = 'font-display text-xs font-semibold uppercase tracking-[0.22em]';

// O título de cada secção: o da página inicial
export const TITULO =
  'font-display text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-azul-profundo md:text-[42px] lg:text-[44px] xl:text-[48px]';

// A frase por baixo de um título
export const FRASE = 'text-[17px] leading-[1.6] text-texto md:text-[18px]';

/** Os dois algarismos da ordem: 01, 02... */
export const ordem = (i) => String(i + 1).padStart(2, '0');

/**
 * Um texto partido nas frases que o compõem, sem lhe mudar uma letra. Sem a
 * procura para trás das expressões regulares, que os iPhones antigos não têm.
 */
export const frases = (texto) => (texto.match(/[^.]+\.\s*/g) || [texto]).map((frase) => frase.trim());

/** Um texto em que as palavras com hífen ("conte-nos") não se partem ao meio. */
export function Texto({ children }) {
  return children
    .split(/([^\s-]+(?:-[^\s-]+)+)/)
    .map((parte, i) =>
      i % 2 ? (
        <span key={i} className="whitespace-nowrap">
          {parte}
        </span>
      ) : (
        parte
      )
    );
}

/** O número de ordem, num círculo com um fio à volta. */
export function Numero({ children, className = '' }) {
  return (
    <span
      className={`inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-linha bg-white font-display text-[14px] font-bold leading-none text-azul-medio ${className}`}
    >
      {children}
    </span>
  );
}

/** O título dos restaurantes, com cada frase na sua linha. */
export function TituloRestaurantes({ className = TITULO }) {
  const { t } = useLanguage();
  const titulo = t.nexufood.titulo;
  return (
    <h2 id="restaurantes-titulo" className={className}>
      <span className="block [text-wrap:balance]"><Texto>{titulo[0]}</Texto></span>{' '}
      <span className="block [text-wrap:balance]"><Texto>{titulo[1]}</Texto></span>
    </h2>
  );
}

export function BotaoNexuFood() {
  const { lang, t } = useLanguage();
  return (
    <Link to={enderecoNexuFood(lang)} className={BOTAO_NEXUFOOD}>
      {t.exemplos.nexufood.botao}
    </Link>
  );
}

/** O botão cheio do site, a azul, para o formulário de contacto. */
export function BotaoContacto({ children, className = '' }) {
  const { lang } = useLanguage();
  return (
    <Link
      to={lang === 'pt' ? '/contacto' : '/us/contact'}
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full bg-azul-medio px-9 py-4 text-sm font-semibold tracking-[0.06em] text-white shadow-azul transition-colors duration-300 hover:bg-azul-profundo active:scale-95 sm:text-base ${className}`}
    >
      {children}
    </Link>
  );
}

/** O telemóvel com o vídeo do prato, igual ao da página da NexuFood. */
export function TelemovelVideo({ escuro, className }) {
  const { t } = useLanguage();
  return (
    <Telemovel escuro={escuro} className={className}>
      <VideoDoPrato descricao={t.nexufood.video} />
    </Telemovel>
  );
}

/** Uma captura da app, inteira, na moldura do telemóvel. */
function TelemovelCaptura({ ficheiro, descricao, escuro, className }) {
  return (
    <Telemovel escuro={escuro} className={className}>
      <img
        src={`/images/nexufood/${ficheiro}-420.webp`}
        alt={descricao}
        width="420"
        height="909"
        loading="lazy"
        decoding="async"
        className="block h-full w-full object-cover"
      />
    </Telemovel>
  );
}

/** O ecrã de um dos estilos de menu. */
export function TelemovelEstilo({ estilo, ...resto }) {
  const { t } = useLanguage();
  const nome = estilo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return (
    <TelemovelCaptura
      ficheiro={`menu-${nome}`}
      descricao={t.nexufood.menu.replace('{estilo}', estilo)}
      {...resto}
    />
  );
}

/**
 * Outra parte da app, que não o menu: 'empregado' ou 'pedido'. São capturas da
 * demo publicada (nexufood-demo, /mesa/7), com os dados da Tasca Nexu e sem
 * nada editado. O empregado está no estilo Programa e o pedido no Créditos: a
 * folha clara dos dois lê-se em pequeno. No Cartaz, o do vídeo, era preto sobre
 * preto.
 */
export function TelemovelEcra({ ecra, ...resto }) {
  const { t } = useLanguage();
  return <TelemovelCaptura ficheiro={`app-${ecra}`} descricao={t.nexufood.ecras[ecra]} {...resto} />;
}

/**
 * O telemóvel do vídeo e, ao lado, dois ecrãs um por cima do outro, com a
 * mesma altura dos dois lados: dois estilos de menu (`estilos`) ou duas partes
 * da app (`ecras`, que ganham aos estilos). A largura do telemóvel vem da
 * variável --p (por exemplo [--p:180px]); a dos ecrãs é a conta que a faz
 * bater certo com o espaço de 16px entre eles.
 */
export function Montra({ estilos, ecras, escuro, className = '' }) {
  const medida = '[--w:calc(var(--p)/2-4px)]';
  return (
    <div className={`flex items-center justify-center gap-4 md:gap-6 ${className}`}>
      <TelemovelVideo escuro={escuro} className="[--w:var(--p)]" />
      <ul className="flex flex-col gap-4">
        {ecras
          ? ecras.map((ecra) => (
              <li key={ecra}>
                <TelemovelEcra ecra={ecra} escuro={escuro} className={medida} />
              </li>
            ))
          : estilos.map((estilo) => (
              <li key={estilo}>
                <TelemovelEstilo estilo={estilo} escuro={escuro} className={medida} />
              </li>
            ))}
      </ul>
    </div>
  );
}
