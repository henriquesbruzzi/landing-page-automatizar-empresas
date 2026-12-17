import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { comDestaques } from '../utils/destaques';
import { useAntesDePintar } from '../utils/antesDePintar';
import Entrada from './Entrada';

function FAQPage() {
  const { lang, t } = useLanguage();
  // Quem chega pelo menu, pelo rodapé ou pelo botão flutuante vinha a meio de
  // outra página: sem isto, esta abria nessa mesma altura, já descida.
  useAntesDePintar(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState(null);


  const goHome = () => {
    navigate(lang === 'pt' ? '/' : '/us');
  };

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="relative min-h-screen bg-white overflow-hidden">
      {/* Havia aqui um vídeo de fundo (1,7 MB), do tempo do site preto, com um
          véu branco a 90-95% por cima: via-se a 2%. Saiu a 21/09/2026. */}

      {/* Conteúdo */}
      <main className="relative z-10 min-h-screen flex flex-col">
        {/* Header simples */}
        <div className="px-6 md:px-10 lg:px-16 pt-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <button
              onClick={goHome}
              className="text-texto text-xs sm:text-sm tracking-[0.15em] hover:text-azul-medio transition-colors duration-300"
            >
              {t.faq.back}
            </button>
            <a
              href={lang === 'pt' ? '/' : '/us'}
              className="font-orbitron text-azul-medio text-lg font-bold tracking-[0.2em] hover:text-azul-profundo transition-colors duration-300"
              aria-label="Nexugal, ir para a página principal"
            >
              NEXUGAL
            </a>
          </div>
        </div>

        {/* FAQ Content */}
        <div className="flex-1 flex items-start justify-center px-6 py-16">
          <div className="w-full max-w-3xl">
            {/* Header */}
            <Entrada className="text-center mb-16">
              <span className="font-display text-azul-medio text-xs tracking-[0.3em] uppercase mb-4 block">
                {t.faq.subtitle}
              </span>
              <h1 id="faq-title" className="font-display text-azul-profundo text-3xl md:text-4xl lg:text-5xl font-bold tracking-[0.05em] mb-4">
                {t.faq.title}
                <span className="text-azul-vivo">{t.faq.titleHighlight}</span>
              </h1>
              <p className="text-texto text-sm md:text-base max-w-lg mx-auto leading-relaxed">
                {t.faq.description}
              </p>
            </Entrada>

            {/* Accordion FAQ */}
            <div className="space-y-4" role="list" aria-labelledby="faq-title">
              {t.faq.items.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <Entrada key={index} role="listitem">
                  <div
                    className={`rounded-2xl border transition-all duration-500 ${
                      isOpen
                        ? 'border-azul-claro bg-white shadow-azul'
                        : 'border-linha bg-neve hover:border-azul-claro'
                    }`}
                  >
                    {/* A pergunta é um título com o botão lá dentro, como no
                        padrão de acordeão da W3C. Até 03/10/2026 era ao
                        contrário, o título dentro do botão: aí deixa de contar
                        como título, e quem saltava de título em título com um
                        leitor de ecrã não encontrava as perguntas. O h2 não
                        traz estilo nenhum (o Tailwind tira-lhe margens, tamanho
                        e peso); o texto da pergunta tem as classes que o h2
                        tinha.
                        O id do botão é o que a resposta, mais abaixo, usa como
                        nome (aria-labelledby): um leitor de ecrã anuncia-a com
                        o texto da pergunta. */}
                    <h2>
                      <button
                        id={`faq-question-${index}`}
                        onClick={() => toggleQuestion(index)}
                        className="w-full flex items-center justify-between p-6 md:p-8 text-left group cursor-pointer"
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${index}`}
                      >
                        <span className={`font-display text-sm md:text-base font-semibold tracking-[0.03em] pr-6 leading-relaxed transition-colors duration-300 ${
                          isOpen ? 'text-azul-medio' : 'text-texto group-hover:text-azul-profundo'
                        }`}>
                          {item.question}
                        </span>

                        {/* Ícone +/- */}
                        <span className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-500 ${
                          isOpen
                            ? 'border-azul-claro bg-azul-vivo/10 rotate-45'
                            : 'border-linha bg-white group-hover:border-azul-claro'
                        }`}>
                          <svg
                            className={`w-4 h-4 transition-colors duration-300 ${
                              isOpen ? 'text-azul-medio' : 'text-texto'
                            }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                          </svg>
                        </span>
                      </button>
                    </h2>

                    {/* Resposta com animação. Abre até à altura do próprio
                        texto: a linha da grelha passa de 0fr a 1fr, e a caixa
                        de dentro esconde o que ainda não cabe. Até 02/10/2026
                        abria até uma altura máxima fixa (max-h-96, 384px), e a
                        resposta sobre o processo ficava cortada nos telemóveis
                        mais estreitos. Assim nenhuma resposta fica cortada,
                        por mais comprida que seja. */}
                    <div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      className={`grid transition-all duration-500 ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 md:px-8 pb-6 md:pb-8">
                          <div className="h-[1px] bg-gradient-to-r from-azul-claro via-azul-claro to-transparent mb-5"></div>
                          <p className="text-texto text-sm leading-relaxed">
                            {comDestaques(item.answer)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  </Entrada>
                );
              })}
            </div>

            {/* CTA após FAQ */}
            <Entrada className="mt-16 text-center">
              <p className="text-texto text-sm mb-6">
                {lang === 'pt'
                  ? 'Não encontrou a resposta que procura?'
                  : "Didn't find the answer you're looking for?"}
              </p>
              <button
                onClick={() => navigate(lang === 'pt' ? '/contacto' : '/us/contact')}
                className="rounded-full bg-azul-medio px-9 py-4 text-sm font-semibold tracking-[0.06em] text-white shadow-azul transition-colors duration-300 hover:bg-azul-profundo active:scale-95 sm:text-base"
              >
                {lang === 'pt' ? 'Fale Connosco' : 'Contact Us'}
              </button>
            </Entrada>
          </div>
        </div>

        {/* Footer */}
        <footer className="pb-8">
          {/* O ano do HTML já desenhado é o do build (ver o Footer.js) */}
          <p className="text-center text-texto text-xs tracking-[0.15em]" suppressHydrationWarning>
            © {new Date().getFullYear()} Nexugal
          </p>
        </footer>
      </main>
    </div>
  );
}

export default FAQPage;
