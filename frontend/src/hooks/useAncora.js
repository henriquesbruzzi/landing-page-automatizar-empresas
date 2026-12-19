import { useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * As ligações do menu e do rodapé que descem até uma secção (#outros-servicos,
 * #processo) só funcionam na página inicial, que é onde as secções estão.
 *
 * Devolve uma função que deixa essas ligações como estão na página inicial e,
 * nas outras páginas que usam o mesmo menu e o mesmo rodapé (NexuFood e
 * Sobre), as faz levar à página inicial, já na secção: #processo passa a
 * /#processo (ou /us#processo). Quem depois faz a página cair na secção é o
 * useAncoraAoChegar.
 */
export function useAncora() {
  const { pathname } = useLocation();
  const { lang } = useLanguage();
  const inicio = lang === 'pt' ? '/' : '/us';
  const semBarra = (caminho) => caminho.replace(/\/+$/, '');
  const naInicial = semBarra(pathname) === semBarra(inicio);

  return (href) => (naInicial || !href.startsWith('#') ? href : `${inicio}${href}`);
}
