import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { comDestaques } from '../utils/destaques';

/**
 * As perguntas frequentes na página inicial (#faq), para onde vai o FAQ do
 * menu. As perguntas e as respostas são as da página /faq (faq.items, no
 * translations.js), que continua igual e é a única com os dados da FAQ para o
 * Google (SEO.js): repetidos em duas páginas, contradiziam-se.
 *
 * Cada pergunta é um título com o botão lá dentro, e cada resposta abre até à
 * altura do próprio texto (a linha da grelha passa de 0fr a 1fr), como na
 * FAQPage.js. Fechada, a resposta fica `invisible`: sai do caminho dos leitores
 * de ecrã, mas continua no HTML.
 */
function PerguntasFrequentes() {
  const { t } = useLanguage();
  const f = t.faq;
  const [aberta, setAberta] = useState(null);

  return (
    <section id="faq" className="bg-neve" aria-labelledby="faq-titulo">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-x-16 gap-y-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:px-16 lg:py-32">
        <div>
          <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.22em] text-azul-medio">
            {f.subtitle}
          </p>
          <h2
            id="faq-titulo"
            className="font-display text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-azul-profundo md:text-[42px] lg:text-[44px] xl:text-[48px]"
          >
            {f.title}
            <span className="text-azul-vivo">{f.titleHighlight}</span>
          </h2>
          <p className="mt-5 max-w-md text-[17px] leading-[1.6] text-texto [text-wrap:balance] md:text-[18px]">{f.description}</p>
        </div>

        <ul className="space-y-3">
          {f.items.map((item, i) => {
            const eEsta = aberta === i;
            return (
              <li key={item.question} className="rounded-[20px] bg-white">
                <h3>
                  <button
                    type="button"
                    id={`faq-pergunta-${i}`}
                    aria-expanded={eEsta}
                    aria-controls={`faq-resposta-${i}`}
                    onClick={() => setAberta(eEsta ? null : i)}
                    className="flex w-full items-center justify-between gap-6 rounded-[20px] px-6 py-5 text-left md:px-7 md:py-6"
                  >
                    <span
                      className={`font-display text-[17px] font-semibold leading-[1.4] transition-colors duration-300 md:text-[18px] ${
                        eEsta ? 'text-azul-medio' : 'text-azul-profundo'
                      }`}
                    >
                      {item.question}
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      className={`h-5 w-5 flex-none text-azul-medio transition-transform duration-500 motion-reduce:transition-none ${
                        eEsta ? 'rotate-45' : ''
                      }`}
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                </h3>
                <div
                  id={`faq-resposta-${i}`}
                  role="region"
                  aria-labelledby={`faq-pergunta-${i}`}
                  className={`grid transition-all duration-500 motion-reduce:transition-none ${
                    eEsta ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-base text-texto md:px-7 md:pb-7">{comDestaques(item.answer)}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default PerguntasFrequentes;
