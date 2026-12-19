/**
 * Auditoria de contraste WCAG 2.1 dos pares de cor da página inicial: os da
 * página nova (16/12/2026), e os do topo antigo, que ficam enquanto os
 * ficheiros dele cá estiverem (Hero.js e EsquemaIntegracoes.js, sem uso).
 *
 * Corre com:  npm test -- contraste
 *
 * Os valores vêm do tailwind.config.js. Se lá mudarem, mudam aqui: este
 * ficheiro é a rede que apanha uma cor bonita que ninguem consegue ler.
 *
 * Limiares (texto sobre fundo):
 *   AA  normal  4.5:1     AA  grande (>=24px, ou >=18.66px a bold)  3:1
 *   AAA normal  7:1       AAA grande                                4.5:1
 * Elementos gráficos que carregam informação: 3:1. As setas do esquema
 * contam, porque é delas que se percebe o sentido do desenho.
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
 * que o olho vê. O subtítulo do cabeçalho do cartão é branco a 80% sobre
 * azul-profundo: sem isto media-se um branco que não está lá.
 */
function sobrepor(hex, alfa, fundoHex) {
  const f = paraRGB(hex);
  const t = paraRGB(fundoHex);
  const m = f.map((c, i) => Math.round(alfa * c + (1 - alfa) * t[i]));
  return '#' + m.map((c) => c.toString(16).padStart(2, '0')).join('');
}

const BRANCO_80_SOBRE_PROFUNDO = sobrepor(COR.branco, 0.8, COR.azulProfundo);

/* Onde cada par aparece no hero, e que limiar tem de cumprir. */
const PARES = [
  // coluna esquerda
  { onde: 'título (azul-profundo sobre branco)', fg: COR.azulProfundo, bg: COR.branco, minimo: 3, nota: 'texto grande' },
  { onde: 'destaque do título (azul-vivo sobre branco)', fg: COR.azulVivo, bg: COR.branco, minimo: 3, nota: 'texto grande' },
  { onde: 'subtítulo (texto sobre branco)', fg: COR.texto, bg: COR.branco, minimo: 4.5, nota: 'texto normal' },
  { onde: 'botão cheio (branco sobre azul-medio)', fg: COR.branco, bg: COR.azulMedio, minimo: 4.5, nota: 'texto normal' },
  { onde: 'ligação Ver exemplos (azul-medio sobre branco)', fg: COR.azulMedio, bg: COR.branco, minimo: 4.5, nota: 'texto normal' },
  { onde: 'sublinhado da ligação (azul-claro sobre branco)', fg: COR.azulClaro, bg: COR.branco, minimo: 3, nota: 'elemento gráfico', divida: true },

  // esquema
  { onde: 'nome da origem (azul-profundo sobre branco)', fg: COR.azulProfundo, bg: COR.branco, minimo: 4.5, nota: 'texto normal' },
  { onde: 'símbolo da origem (azul-medio sobre branco)', fg: COR.azulMedio, bg: COR.branco, minimo: 3, nota: 'elemento gráfico' },
  { onde: 'setas convergentes (azul-claro sobre branco)', fg: COR.azulClaro, bg: COR.branco, minimo: 3, nota: 'elemento gráfico', divida: true },
  { onde: 'seta de saída (azul-medio sobre branco)', fg: COR.azulMedio, bg: COR.branco, minimo: 3, nota: 'elemento gráfico' },

  // cartão de resultado
  { onde: 'cartão, título do cabeçalho (branco sobre azul-profundo)', fg: COR.branco, bg: COR.azulProfundo, minimo: 4.5, nota: 'texto normal' },
  { onde: 'cartão, hora de entrega (branco a 80% sobre azul-profundo)', fg: BRANCO_80_SOBRE_PROFUNDO, bg: COR.azulProfundo, minimo: 4.5, nota: 'texto normal' },
  { onde: 'cartão, números (azul-profundo sobre branco)', fg: COR.azulProfundo, bg: COR.branco, minimo: 4.5, nota: 'texto normal' },
  { onde: 'cartão, texto corrido (texto sobre branco)', fg: COR.texto, bg: COR.branco, minimo: 4.5, nota: 'texto normal' },
  { onde: 'cartão, linha destacada (azul-medio sobre branco)', fg: COR.azulMedio, bg: COR.branco, minimo: 4.5, nota: 'texto normal' },
  { onde: 'nota sob o cartão (suave sobre branco)', fg: COR.suave, bg: COR.branco, minimo: 4.5, nota: 'texto normal' },
];

describe('contraste do hero', () => {
  PARES.filter((p) => !p.divida).forEach(({ onde, fg, bg, minimo, nota }) => {
    test(`${onde} cumpre ${minimo}:1 (${nota})`, () => {
      const r = contraste(fg, bg);
      expect(Number(r.toFixed(2))).toBeGreaterThanOrEqual(minimo);
    });
  });

  /**
   * Dívida conhecida, à espera de decisão do Rui.
   *
   * O azul-claro (#4FA3DC) dá 2.76:1 sobre branco e o mínimo para um
   * elemento gráfico que carrega informação é 3:1. É a cor das setas, e são
   * as setas que dizem que aquilo tudo converge num sítio só.
   *
   * Não se muda a cor por iniciativa própria: é escolha de desenho e está
   * escrita no pedido. Mas também não se finge que passa. Estes testes
   * travam a PIORA e imprimem o número, para não cair no esquecimento.
   *
   * Sair daqui é escolher uma de duas: escurecer o azul-claro 5%, para
   * #4B9BD1, que dá 3.04:1 e é indistinguível a olho, ou passar as setas
   * para azul-medio, que já dá 6.83:1.
   */
  PARES.filter((p) => p.divida).forEach(({ onde, fg, bg, minimo }) => {
    test(`DIVIDA CONHECIDA, nao piora: ${onde} (minimo ${minimo}:1)`, () => {
      const r = contraste(fg, bg);
      expect(Number(r.toFixed(2))).toBeGreaterThanOrEqual(2.76);
    });
  });

  test('o destaque do cartão não depende só da cor', () => {
    // O azul-medio do destaque e o texto corrido têm quase a mesma
    // luminosidade (1.19:1): quem não distinga matizes não vê ali cor
    // nenhuma a mudar. O que faz a linha saltar é o peso da letra, e é
    // por isso que ela tem de continuar a bold. Colorir sem engrossar
    // deixaria o destaque invisível para essas pessoas.
    const soCor = contraste(COR.azulMedio, COR.texto);
    expect(soCor).toBeLessThan(1.5);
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

/* A página inicial nova: cada texto sobre o fundo do seu bloco. Os fundos com
   transparência contam-se já misturados com o branco da página. */
const FUNDO_RESTAURANTES = sobrepor(COR.nfCreme, 0.45, COR.branco);
const FUNDO_INTEGRACOES = sobrepor(COR.azulClaro, 0.1, COR.branco);

const PARES_INICIO = [
  // menu
  { onde: 'menu, NEXUFOOD (nf-preto sobre branco)', fg: COR.nfPreto, bg: COR.branco, minimo: 4.5 },
  { onde: 'menu, itens (texto sobre branco)', fg: COR.texto, bg: COR.branco, minimo: 4.5 },
  { onde: 'menu, botão Contactar (branco sobre azul-medio)', fg: COR.branco, bg: COR.azulMedio, minimo: 4.5 },

  // topo
  { onde: 'topo, título (azul-profundo sobre branco)', fg: COR.azulProfundo, bg: COR.branco, minimo: 3 },
  { onde: 'topo, "restaurantes." (nf-vermelho sobre branco)', fg: COR.nfVermelho, bg: COR.branco, minimo: 3 },
  { onde: 'topo, botão da NexuFood (branco sobre nf-vermelho)', fg: COR.branco, bg: COR.nfVermelho, minimo: 4.5 },
  { onde: 'topo, ligação Outros serviços (azul-medio sobre branco)', fg: COR.azulMedio, bg: COR.branco, minimo: 4.5 },

  // restaurantes, sobre o creme
  { onde: 'restaurantes, rótulo (nf-escuro sobre creme)', fg: COR.nfEscuro, bg: FUNDO_RESTAURANTES, minimo: 4.5 },
  { onde: 'restaurantes, título (azul-profundo sobre creme)', fg: COR.azulProfundo, bg: FUNDO_RESTAURANTES, minimo: 3 },
  { onde: 'restaurantes, frase (texto sobre creme)', fg: COR.texto, bg: FUNDO_RESTAURANTES, minimo: 4.5 },

  // integrações, sobre o azul claro
  { onde: 'integrações, título (suave sobre azul claro)', fg: COR.suave, bg: FUNDO_INTEGRACOES, minimo: 4.5 },
  { onde: 'integrações, nomes escritos (texto sobre azul claro)', fg: COR.texto, bg: FUNDO_INTEGRACOES, minimo: 4.5 },

  // como trabalhamos e convite final, sobre branco
  { onde: 'passos, números (azul-vivo sobre branco)', fg: COR.azulVivo, bg: COR.branco, minimo: 3 },
  { onde: 'passos, nomes (azul-profundo sobre branco)', fg: COR.azulProfundo, bg: COR.branco, minimo: 4.5 },

  // perguntas frequentes, sobre neve
  { onde: 'FAQ, rótulo (azul-medio sobre neve)', fg: COR.azulMedio, bg: COR.neve, minimo: 4.5 },
  { onde: 'FAQ, destaque do título (azul-vivo sobre neve)', fg: COR.azulVivo, bg: COR.neve, minimo: 3 },
  { onde: 'FAQ, descrição (texto sobre neve)', fg: COR.texto, bg: COR.neve, minimo: 4.5 },
];

describe('contraste da página inicial nova', () => {
  PARES_INICIO.forEach(({ onde, fg, bg, minimo }) => {
    test(`${onde} cumpre ${minimo}:1`, () => {
      expect(Number(contraste(fg, bg).toFixed(2))).toBeGreaterThanOrEqual(minimo);
    });
  });

  test('tabela', () => {
    const linhas = PARES_INICIO.map(({ onde, fg, bg, minimo }) => {
      const r = contraste(fg, bg);
      return `${r.toFixed(2).padStart(6)}:1  min ${String(minimo).padStart(3)}  ${r >= minimo ? 'passa' : 'FALHA'}  ${onde}`;
    });
    // eslint-disable-next-line no-console
    console.log('\n' + linhas.join('\n') + '\n');
    expect(linhas.length).toBe(PARES_INICIO.length);
  });
});

/* Os quatro designs em teste (src/designs): os fundos que a página inicial
   ainda não tinha. O fundo geral é o neve, e os cartões são brancos. */
const CLARO_15 = sobrepor(COR.azulClaro, 0.15, COR.neve);
const CLARO_20 = sobrepor(COR.azulClaro, 0.2, COR.branco);
const CLARO_25 = sobrepor(COR.azulClaro, 0.25, COR.neve);

const PARES_DESIGNS = [
  { onde: 'restaurantes, rótulo (nf-escuro sobre neve)', fg: COR.nfEscuro, bg: COR.neve, minimo: 4.5 },
  { onde: 'restaurantes, rótulo (nf-escuro sobre branco)', fg: COR.nfEscuro, bg: COR.branco, minimo: 4.5 },
  { onde: 'design 3, frase dos restaurantes (texto sobre creme)', fg: COR.texto, bg: COR.nfCreme, minimo: 4.5 },
  { onde: 'design 4, rótulo dos restaurantes (creme sobre nf-preto)', fg: COR.nfCreme, bg: COR.nfPreto, minimo: 4.5 },
  { onde: 'design 4, título dos restaurantes (branco sobre nf-preto)', fg: COR.branco, bg: COR.nfPreto, minimo: 3 },
  { onde: 'títulos (azul-profundo sobre neve)', fg: COR.azulProfundo, bg: COR.neve, minimo: 3 },
  { onde: 'design 2, integrações (suave sobre neve)', fg: COR.suave, bg: COR.neve, minimo: 4.5 },
  { onde: 'design 2, convite (azul-profundo sobre azul claro)', fg: COR.azulProfundo, bg: CLARO_15, minimo: 4.5 },
  { onde: 'design 3, integrações (azul-profundo sobre azul claro)', fg: COR.azulProfundo, bg: CLARO_25, minimo: 4.5 },
  { onde: 'design 3, nota do convite final (texto sobre azul claro)', fg: COR.texto, bg: CLARO_25, minimo: 4.5 },
  { onde: 'design 4, números dos passos (azul-medio sobre azul claro)', fg: COR.azulMedio, bg: CLARO_20, minimo: 4.5 },
  { onde: 'designs 3 e 4, rótulo e título (branco sobre azul-profundo)', fg: COR.branco, bg: COR.azulProfundo, minimo: 4.5 },
  { onde: 'designs 3 e 4, destaque do título (azul-claro sobre azul-profundo)', fg: COR.azulClaro, bg: COR.azulProfundo, minimo: 3 },
];

describe('contraste dos quatro designs em teste', () => {
  PARES_DESIGNS.forEach(({ onde, fg, bg, minimo }) => {
    test(`${onde} cumpre ${minimo}:1`, () => {
      expect(Number(contraste(fg, bg).toFixed(2))).toBeGreaterThanOrEqual(minimo);
    });
  });
});

module.exports = { contraste, luminancia, sobrepor, COR };
