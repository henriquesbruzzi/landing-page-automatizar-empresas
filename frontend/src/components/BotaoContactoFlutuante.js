import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { EVENTO_AVISO, consentimentoDado } from '../utils/avisoCookies';
import { useAntesDePintar } from '../utils/antesDePintar';

/**
 * Botão de contacto que acompanha o scroll. Só abaixo de 1024px, onde o
 * "Contactar" do menu não está à vista: a partir daí eram dois botões iguais no
 * mesmo ecrã (pedido do Rui, 19/12/2026).
 *
 * Só aparece entre os outros serviços e o convite final:
 *
 * - Enquanto o topo ou o bloco dos restaurantes estiverem no ecrã, fica
 *   escondido. Os dois têm um telemóvel com a NexuFood aberta, e este botão não
 *   lhe pode passar por cima (pedido do Rui, 16/12/2026).
 * - Quando a secção final de contacto entra, desaparece: são dois botões
 *   iguais a competir pelo mesmo clique.
 *
 * Quem decide é um IntersectionObserver sobre os próprios elementos, e não uma
 * posição de scroll em pixels: as secções mudam de altura entre o telemóvel e
 * o computador, e entre o português e o inglês. Uma medida fixa partia-se ao
 * primeiro ajuste.
 *
 * No telemóvel divide o canto de baixo com o aviso de cookies. Enquanto o
 * aviso estiver no ecrã este botão não aparece: o aviso é uma decisão a tomar
 * primeiro, já traz dois botões seus, e é temporário.
 */

// Ids dos elementos que mandam neste botão. Se algum deles for renomeado, o
// botão deixa de aparecer em silêncio, sem partir nada: daí estarem aqui.
const ID_TOPO = 'home';
const ID_RESTAURANTES = 'restaurantes';
const ID_SECCAO_FINAL = 'contacto-final';

/**
 * Observa um elemento e diz se está à vista.
 *
 * O `inicial` é o que se assume enquanto o observador não responde, e tem de
 * ser sempre o valor que mantém o botão escondido. Se um observador nunca
 * disparar, por o browser não o suportar ou por a página estar num contexto
 * que o suspende, o pior que acontece é o botão não aparecer. O contrário,
 * aparecer sempre, punha-o em cima da fotografia logo no topo da página.
 */
function useEstaNoEcra(id, margem, inicial) {
  const [noEcra, setNoEcra] = useState(inicial);
  const [existe, setExiste] = useState(false);

  useEffect(() => {
    const alvo = document.getElementById(id);
    if (!alvo) return undefined;
    setExiste(true);

    // Sem IntersectionObserver o botão fica quieto, em vez de aparecer sempre
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const observador = new IntersectionObserver(
      ([entrada]) => setNoEcra(entrada.isIntersecting),
      { root: null, rootMargin: margem, threshold: 0 }
    );
    observador.observe(alvo);
    return () => observador.disconnect();
  }, [id, margem]);

  return { noEcra, existe };
}

function BotaoContactoFlutuante() {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const semAnimacao = usePrefersReducedMotion();

  // Até o observador falar, assume-se que o topo e os restaurantes estão à
  // vista, que é o que mantém este botão escondido.
  const topoNoEcra = useEstaNoEcra(ID_TOPO, '0px', true);
  const restaurantesNoEcra = useEstaNoEcra(ID_RESTAURANTES, '0px', true);
  // Antecipa a secção final: começa a sair antes de ela chegar ao fundo do ecrã
  const finalNoEcra = useEstaNoEcra(ID_SECCAO_FINAL, '0px 0px -25% 0px', false);

  // Enquanto não houver resposta ao aviso, conta-se com ele no ecrã
  // (true no primeiro desenho, que tem de ser igual ao HTML já desenhado da
  // página inicial; acerta antes de o browser pintar)
  const [avisoNoEcra, setAvisoNoEcra] = useState(true);

  useAntesDePintar(() => {
    setAvisoNoEcra(!consentimentoDado());
  }, []);

  useEffect(() => {
    const ouvir = (evento) => setAvisoNoEcra(!!evento.detail);
    window.addEventListener(EVENTO_AVISO, ouvir);
    return () => window.removeEventListener(EVENTO_AVISO, ouvir);
  }, []);

  const visivel =
    topoNoEcra.existe &&
    !topoNoEcra.noEcra &&
    !restaurantesNoEcra.noEcra &&
    !finalNoEcra.noEcra &&
    !avisoNoEcra;

  return (
    <button
      type="button"
      onClick={() => navigate(lang === 'pt' ? '/contacto' : '/us/contact')}
      aria-hidden={!visivel}
      tabIndex={visivel ? 0 : -1}
      className={`
        fixed bottom-[calc(1.25rem+var(--barra-de-teste,0px))] right-5 z-40
        rounded-full bg-azul-medio px-5 py-3 text-xs
        font-semibold tracking-[0.06em] text-white shadow-azul-lg
        hover:bg-azul-profundo active:scale-95
        sm:bottom-[calc(1.5rem+var(--barra-de-teste,0px))] sm:right-6 sm:px-7 sm:py-3.5 sm:text-sm
        lg:hidden
        ${semAnimacao ? '' : 'transition-all duration-300'}
        ${visivel ? 'pointer-events-auto opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-3'}
      `}
    >
      {t.flutuante}
    </button>
  );
}

export default BotaoContactoFlutuante;
