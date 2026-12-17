import React from 'react';

/**
 * Uma fotografia da página inicial, da pasta public/images/inicio.
 *
 * Cada fotografia existe em várias larguras, em WebP, e o ficheiro chama-se
 * nome-largura.webp (topo-tasca-1280.webp). O browser escolhe a que precisa
 * pelo `sizes`, que diz a largura a que a fotografia aparece.
 *
 * - `larguras`: as que existem em ficheiro, da mais pequena para a maior.
 * - `original`: [largura, altura] do ficheiro maior, para reservar o espaço.
 * - `noTelemovel`: outra versão para ecrãs até 479px, cortada ao alto:
 *   { nome, larguras, sizes }. Sem ela, serve a mesma em todo o lado.
 * - `logo`: carrega logo, com prioridade. Só a do topo; as outras esperam que
 *   o visitante se aproxime (loading="lazy").
 *
 * Uma fotografia nova entra com um nome novo: o browser e as redes guardam a
 * antiga pelo endereço.
 */

const PASTA = '/images/inicio';

const lista = (nome, larguras) => larguras.map((l) => `${PASTA}/${nome}-${l}.webp ${l}w`).join(', ');

function Fotografia({ nome, larguras, original, sizes, alt, noTelemovel, logo = false, className = '' }) {
  const imagem = (
    <img
      src={`${PASTA}/${nome}-${larguras[0]}.webp`}
      srcSet={lista(nome, larguras)}
      sizes={sizes}
      alt={alt}
      width={original[0]}
      height={original[1]}
      loading={logo ? 'eager' : 'lazy'}
      decoding="async"
      // Em minúsculas: é assim que o React 18 o deixa passar para o HTML
      {...(logo ? { fetchpriority: 'high' } : {})}
      className={className}
    />
  );

  if (!noTelemovel) return imagem;

  return (
    <picture>
      <source
        media="(max-width: 479px)"
        type="image/webp"
        srcSet={lista(noTelemovel.nome, noTelemovel.larguras)}
        sizes={noTelemovel.sizes}
      />
      {imagem}
    </picture>
  );
}

export default Fotografia;
