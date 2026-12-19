import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// O que já foi uma secção da página inicial e agora é uma página
const PAGINAS = {
  '#sobre': { pt: '/sobre', en: '/us/about' },
  '#faq': { pt: '/faq', en: '/us/faq' },
};

/**
 * Leva à página certa quem chega à página inicial com o endereço antigo de uma
 * secção: /#sobre (até 16/12/2026) ou /#faq (até 19/12/2026), e o mesmo em /us.
 *
 * Com a navegação do react-router, e nunca com window.location. Entre 02/10 e
 * 16/12/2026 a Vercel respondia ao /sobre com um redirecionamento permanente
 * (308) para /#sobre, e há browsers que o têm guardado. O router muda o
 * endereço sem pedir a página ao servidor; com window.location, esses browsers
 * voltavam ao /#sobre, e daí ao /sobre, sem parar.
 *
 * useEffect, e não antes de pintar: só depois dele é que o BrowserRouter está
 * à escuta das mudanças de endereço.
 */
export function useSeccoesAntigas(lang) {
  const { hash, search } = useLocation();
  const navigate = useNavigate();
  // O redirecionamento antigo podia deixar a query depois do # (#sobre?x=1)
  const pagina = PAGINAS[hash.split('?')[0]];
  const destino = pagina ? pagina[lang] : null;

  useEffect(() => {
    if (destino) navigate(`${destino}${search}`, { replace: true });
  }, [destino, navigate, search]);
}
