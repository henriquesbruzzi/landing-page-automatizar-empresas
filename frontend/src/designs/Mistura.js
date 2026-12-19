import React from 'react';
import { OutrosServicos } from './Design2';
import { ComoTrabalhamos, ConviteFinal, Restaurantes } from './Design4';

/**
 * A mistura que o Rui pediu a 19/12/2026, depois de ver os quatro designs: os
 * restaurantes, o "Como trabalhamos" e o convite final são os do design 4, e
 * os outros serviços, com o cartão da frase "Tem tarefas que se repetem...",
 * os do design 2. A tira das integrações sai. No telemóvel, cada parte leva a
 * solução do design de onde vem.
 *
 * Os três exemplos (/exemplo-1 a /exemplo-3) só mudam no bloco dos
 * restaurantes, no que está ao lado do vídeo do prato: dois estilos de menu,
 * dois ecrãs da app, ou nada.
 */

const RESTAURANTES = {
  1: { versao: 'video', estilos: ['Programa', 'Créditos'] },
  2: { versao: 'video', ecras: ['empregado', 'pedido'] },
  3: { versao: 'sem-imagem' },
};

function Mistura({ exemplo }) {
  return (
    <div className="bg-neve">
      <Restaurantes {...RESTAURANTES[exemplo]} />
      <OutrosServicos />
      <ComoTrabalhamos />
      <ConviteFinal />
    </div>
  );
}

export default Mistura;
