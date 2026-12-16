import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Leva à página do Sobre quem chega à página inicial com o endereço antigo,
 * /#sobre ou /us#sobre, de quando o "O nosso percurso" era uma secção dela.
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
export function useSobreAntigo(lang) {
  const { hash, search } = useLocation();
  const navigate = useNavigate();
  // O redirecionamento antigo podia deixar a query depois do # (#sobre?x=1)
  const antigo = hash.split('?')[0] === '#sobre';

  useEffect(() => {
    if (antigo) navigate(`${lang === 'pt' ? '/sobre' : '/us/about'}${search}`, { replace: true });
  }, [antigo, lang, navigate, search]);
}
