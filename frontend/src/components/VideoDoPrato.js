import React, { useEffect, useRef } from 'react';
import { CAPA_PRATO } from './NexuFood';

const VIDEO_PRATO = '/video/nexufood-prato.mp4';

/**
 * O vídeo do prato, dentro do telemóvel (Telemovel, no NexuFood.js). Corre
 * sozinho, sem som e em repetição. Serve a página da NexuFood e o bloco dos
 * restaurantes da página inicial.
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
    // O React não escreve o muted no HTML já desenhado, e em desenvolvimento
    // queixava-se da diferença. Quem tira o som é o efeito, antes de tocar.
    <video
      ref={ref}
      suppressHydrationWarning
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

export default VideoDoPrato;
