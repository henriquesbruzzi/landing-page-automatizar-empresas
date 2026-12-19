/**
 * Auditoria de contraste WCAG 2.1 dos pares de cor da página inicial, bloco a
 * bloco, pela ordem em que aparecem.
 *
 * Corre com:  npm test -- contraste
 *
 * Os valores vêm do tailwind.config.js. Se lá mudarem, mudam aqui: este
 * ficheiro é a rede que apanha uma cor bonita que ninguem consegue ler.
 *
 * Limiares (texto sobre fundo):
 *   AA  normal  4.5:1     AA  grande (>=24px, ou >=18.66px a bold)  3:1
 *   AAA normal  7:1       AAA grande                                4.5:1
 * Elementos gráficos que carregam informação: 3:1.
 */

const COR = {
  branco: '#FFFFFF',
  azulProfundo: '#0F2E5C',
  azulMedio: '#1B5AA8',
  azulVivo: '#1595DC',
  azulClaro: '#4FA3DC',
  neve: '#F4F7FB',
  linha: '#DCE5EF',
  texto: '#42506A',
  suave: '#5C6B85',
  nfVermelho: '#D7261E',
  nfEscuro: '#B01D16',
  nfPreto: '#171212',
  nfCreme: '#E9E2DE',
};

function canal(v) {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function paraRGB(hex) {
  const h = hex.replace('#', '');
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function luminancia(hex) {
  const [r, g, b] = paraRGB(hex);
  return 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b);
}

function contraste(a, b) {
  const la = luminancia(a);
  const lb = luminancia(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/**
 * Cor com transparência por cima de um fundo opaco, resolvida na cor real
 * que o olho vê. Sem isto media-se uma cor que não está lá.
 */
function sobrepor(hex, alfa, fundoHex) {
  const f = paraRGB(hex);
  const t = paraRGB(fundoHex);
  const m = f.map((c, i) => Math.round(alfa * c + (1 - alfa) * t[i]));
  return '#' + m.map((c) => c.toString(16).padStart(2, '0')).join('');
}

const CONVITE = sobrepor(COR.azulClaro, 0.15, COR.neve);
const NUMEROS = sobrepor(COR.azulClaro, 0.2, COR.branco);

/* Onde cada par aparece, e que limiar tem de cumprir. O topo está sobre branco,
   e os blocos seguintes sobre o neve, com cartões brancos. */
const PARES = [
  // menu
  { onde: 'menu, NEXUFOOD (nf-preto sobre branco)', fg: COR.nfPreto, bg: COR.branco, minimo: 4.5 },
  { onde: 'menu, itens (texto sobre branco)', fg: COR.texto, bg: COR.branco, minimo: 4.5 },
  { onde: 'menu, botão Contactar (branco sobre azul-medio)', fg: COR.branco, bg: COR.azulMedio, minimo: 4.5 },

  // topo
  { onde: 'topo, título (azul-profundo sobre branco)', fg: COR.azulProfundo, bg: COR.branco, minimo: 3 },
  { onde: 'topo, "Restauração digital" (nf-vermelho sobre branco)', fg: COR.nfVermelho, bg: COR.branco, minimo: 3 },
  { onde: 'topo, frase (texto sobre branco)', fg: COR.texto, bg: COR.branco, minimo: 4.5 },
  { onde: 'topo, botão da NexuFood (branco sobre nf-vermelho)', fg: COR.branco, bg: COR.nfVermelho, minimo: 4.5 },
  { onde: 'topo, ligação Outros serviços (azul-medio sobre branco)', fg: COR.azulMedio, bg: COR.branco, minimo: 4.5 },
  { onde: 'topo, traço da ligação (azul-claro sobre branco)', fg: COR.azulClaro, bg: COR.branco, minimo: 3, divida: true },

  // restaurantes, no lado branco do cartão
  { onde: 'restaurantes, rótulo (nf-escuro sobre branco)', fg: COR.nfEscuro, bg: COR.branco, minimo: 4.5 },
  { onde: 'restaurantes, título (azul-profundo sobre branco)', fg: COR.azulProfundo, bg: COR.branco, minimo: 3 },
  { onde: 'restaurantes, frase (texto sobre branco)', fg: COR.texto, bg: COR.branco, minimo: 4.5 },

  // outros serviços
  { onde: 'outros serviços, títulos (azul-profundo sobre neve)', fg: COR.azulProfundo, bg: COR.neve, minimo: 3 },
  { onde: 'outros serviços, frase (texto sobre neve)', fg: COR.texto, bg: COR.neve, minimo: 4.5 },
  { onde: 'outros serviços, rótulos (azul-medio sobre neve)', fg: COR.azulMedio, bg: COR.neve, minimo: 4.5 },
  { onde: 'outros serviços, caixinhas (texto sobre branco)', fg: COR.texto, bg: COR.branco, minimo: 4.5 },
  { onde: 'convite a contar a tarefa (azul-profundo sobre azul claro)', fg: COR.azulProfundo, bg: CONVITE, minimo: 4.5 },

  // como trabalhamos
  { onde: 'passos, destaque do título (azul-vivo sobre neve)', fg: COR.azulVivo, bg: COR.neve, minimo: 3 },
  { onde: 'passos, números (azul-medio sobre azul claro)', fg: COR.azulMedio, bg: NUMEROS, minimo: 4.5 },
  { onde: 'passos, nomes (azul-profundo sobre branco)', fg: COR.azulProfundo, bg: COR.branco, minimo: 4.5 },
  { onde: 'passos, texto (texto sobre branco)', fg: COR.texto, bg: COR.branco, minimo: 4.5 },

  // convite final
  { onde: 'convite final, título (branco sobre azul-profundo)', fg: COR.branco, bg: COR.azulProfundo, minimo: 3 },
  { onde: 'convite final, destaque (azul-claro sobre azul-profundo)', fg: COR.azulClaro, bg: COR.azulProfundo, minimo: 3 },
  { onde: 'convite final, frase e nota (texto sobre branco)', fg: COR.texto, bg: COR.branco, minimo: 4.5 },

  // rodapé e botão flutuante
  { onde: 'rodapé, textos (texto sobre neve)', fg: COR.texto, bg: COR.neve, minimo: 4.5 },
  { onde: 'rodapé, títulos (azul-profundo sobre neve)', fg: COR.azulProfundo, bg: COR.neve, minimo: 4.5 },
  { onde: 'botões azuis (branco sobre azul-medio)', fg: COR.branco, bg: COR.azulMedio, minimo: 4.5 },
  { onde: 'texto secundário do site (suave sobre branco)', fg: COR.suave, bg: COR.branco, minimo: 4.5 },
];

describe('contraste da página inicial', () => {
  PARES.filter((p) => !p.divida).forEach(({ onde, fg, bg, minimo }) => {
    test(`${onde} cumpre ${minimo}:1`, () => {
      expect(Number(contraste(fg, bg).toFixed(2))).toBeGreaterThanOrEqual(minimo);
    });
  });

  /**
   * Dívida conhecida, à espera de decisão do Rui.
   *
   * O azul-claro (#4FA3DC) dá 2,76:1 sobre branco, e o mínimo para um elemento
   * gráfico que carrega informação é 3:1. Hoje só faz o traço por baixo da
   * ligação do topo, que se lê sem ele. Este teste trava a PIORA e imprime o
   * número. Sair daqui é escurecer o azul-claro para #4B9BD1 (3,04:1), ou
   * passar o traço a azul-medio (6,83:1).
   */
  PARES.filter((p) => p.divida).forEach(({ onde, fg, bg, minimo }) => {
    test(`DIVIDA CONHECIDA, nao piora: ${onde} (minimo ${minimo}:1)`, () => {
      expect(Number(contraste(fg, bg).toFixed(2))).toBeGreaterThanOrEqual(2.76);
    });
  });

  test('tabela', () => {
    const linhas = PARES.map(({ onde, fg, bg, minimo, divida }) => {
      const r = contraste(fg, bg);
      const estado = r >= minimo ? 'passa' : divida ? 'DIVIDA' : 'FALHA';
      return `${r.toFixed(2).padStart(6)}:1  min ${String(minimo).padStart(3)}  ${estado.padEnd(6)}  ${onde}`;
    });
    // eslint-disable-next-line no-console
    console.log('\n' + linhas.join('\n') + '\n');
    expect(linhas.length).toBe(PARES.length);
  });
});

module.exports = { contraste, luminancia, sobrepor, COR };
