const translations = {
  pt: {
    nav: {
      nexufood: 'NEXUFOOD',
      outros: 'OUTROS SERVIÇOS',
      about: 'SOBRE',
      faq: 'FAQ',
      // O botão cheio, no fim do menu
      contactar: 'Contactar',
    },
    // O topo da página inicial (Topo.js). Textos do pedido do Rui de
    // 16/12/2026, ainda provisórios.
    topo: {
      titulo: 'Automação de processos para empresas.',
      // A segunda frase do título. O `foco` sai a vermelho.
      segunda: 'O nosso foco: ',
      foco: 'restaurantes.',
      // Os seis títulos em teste, do Rui (19/12/2026), para as páginas
      // /exemplo-1 a /exemplo-3. Uma frase por linha, e a parte a vermelho
      // entre [ ]. O \u00A0 é um espaço que não deixa partir a linha ali.
      // Quando ele escolher um, passa para cima e a lista sai.
      titulos: [
        ['Mais clientes [à mesa].', 'Menos papelada no escritório.'],
        ['Do [menu] à\u00A0fatura, tudo a\u00A0trabalhar por\u00A0si.'],
        ['[Clientes que voltam].', 'Trabalho que se faz sozinho.'],
        ['Tecnologia que [enche\u00A0mesas] e\u00A0esvazia secretárias.'],
        ['O seu [restaurante] cheio.', 'O resto, tratamos nós.'],
        ['Feito para [restaurantes].', 'Pronto para qualquer empresa.'],
      ],
      frase: 'Para a restauração criámos a NexuFood, a app que ajuda a fidelizar clientes, a servir melhor e a faturar mais.',
      botao: 'Conhecer a NexuFood',
      ligacao: 'Outros serviços',
      // Texto alternativo da fotografia
      fotografia: 'Uma mão segura um telemóvel com a app NexuFood aberta, numa mesa de restaurante.',
    },
    // O botão de contacto que acompanha a página (BotaoContactoFlutuante.js)
    flutuante: 'Falar connosco',
    // SEM USO desde 16/12/2026: são os textos do topo antigo (Hero.js, com o
    // esquema de setas). Ficam, com os ficheiros, até o Rui aprovar a página
    // inicial nova.
    hero: {
      title_line1: 'Automação de processos',
      title_line2_start: 'para ',
      title_line2_highlight: 'empresas',
      // Uma frase por linha
      subtitle: ['A sua empresa em piloto automático.'],
      cta: 'Falar connosco',
      ctaSecundario: 'Ver exemplos',
      esquema: {
        // Lido por quem usa leitor de ecrã, em vez do desenho
        descricao: 'Quatro origens de informação, email, Excel, o seu ERP e WhatsApp, juntam-se num sítio só e dão origem a um resumo semanal.',
        // A ORDEM destas quatro é a mesma das linhas do resumo, e é ela que faz
        // a correspondência entre origem e resultado. Mexer numa obriga a mexer
        // na outra, senão o esquema passa a mentir.
        origens: [
          { id: 'email', nome: 'Email' },
          { id: 'excel', nome: 'Excel' },
          { id: 'erp', nome: 'O seu ERP' },
          { id: 'whatsapp', nome: 'WhatsApp' },
        ],
        resumo: {
          titulo: 'O seu resumo de segunda-feira',
          entrega: 'chega ao email às 7h30',
          // Uma linha por origem, pela mesma ordem. Os números ganham peso
          // sozinhos, o componente encontra-os: não é preciso marcá-los aqui.
          linhas: [
            { texto: '47 faturas lançadas, 2 por rever' },
            // A `nota` continua a linha em vez de abrir uma nova: o cartão tem
            // de ficar com quatro linhas, uma por cada caixa do esquema.
            {
              texto: '3 artigos em rutura de stock',
              nota: 'fornecedor alertado a *8/09*, sem resposta há *2 dias*',
            },
            { texto: '18 420 € vendidos, 6 310 € por receber' },
            // O `destaque` é a única parte realçada do cartão, porque é a
            // única que pede acção a quem o lê
            { texto: '20 pedidos respondidos,', destaque: '3 à espera de si' },
          ],
          rodape: 'agende este resumo ao seu gosto',
        },
      },
    },
    // SEM USO desde 16/12/2026: o vídeo que estava ao lado do cabeçalho dos
    // exemplos (VideoNexugal.js) saiu da página inicial.
    video: {
      // false esconde o vídeo nesta língua
      mostrar: true,
      // O botão que põe o vídeo a tocar
      aria: 'Ver o vídeo da Nexugal',
      // O vídeo em si, já a tocar
      rotuloVideo: 'Vídeo da Nexugal',
      // Os botões da vista grande
      aumentar: 'Ver o vídeo em grande',
      fechar: 'Fechar o vídeo',
      // Os controlos do vídeo
      reproduzir: 'Reproduzir',
      pausar: 'Pausar',
      ligarSom: 'Ligar o som',
      desligarSom: 'Desligar o som',
      volume: 'Volume',
      tempo: 'Tempo do vídeo',
      // Para o leitor de ecrã, enquanto o vídeo demora a arrancar
      aCarregar: 'A carregar',
      // Para o leitor de ecrã: "0:12 de 0:42"
      de: 'de',
      // Ficheiros em public/video. `vertical` (9:16) no telemóvel, abaixo de
      // 640px; `larga` (3:2) no tablet e no computador. Sem `larga`, a
      // vertical serve todas as larguras.
      versoes: {
        vertical: { ficheiro: '/video/nexugal-video.mp4', capa: '/video/nexugal-video-poster.jpg', largura: 720, altura: 1280 },
        larga: { ficheiro: '/video/nexugal-video-3x2.mp4', capa: '/video/nexugal-video-poster-3x2.jpg', largura: 1440, altura: 960 },
      },
    },
    // Os exemplos da página inicial: os restaurantes (Restaurantes.js), os
    // outros serviços (OutrosServicos.js) e a tira das integrações
    // (Integracoes.js). SEM USO desde 16/12/2026, com o Exemplos.js antigo:
    // rotulo, titulo, indiceTitulo, convite, e em cada bloco o `visual` e a
    // `arte` (os desenhos do VisuaisExemplos.js).
    exemplos: {
      rotulo: 'EXEMPLOS',
      titulo: 'Isto é o que fazemos, em concreto',
      // Uma frase só, de propósito. A anterior dava a entender que estava aqui
      // tudo o que a Nexugal faz, e não está.
      subtitulo: 'Alguns exemplos do que fazemos.',
      // O título da secção com os quatro blocos (#outros-servicos)
      tituloOutros: 'Outros serviços',
      indiceTitulo: 'Saltar para',
      // A entrada para a página da NexuFood (/nexufood), a app para
      // restaurantes: o primeiro exemplo, e o maior. Fora de `blocos` de
      // propósito: os blocos são também a lista de serviços do rodapé, e este
      // tem um botão que leva a outra página. O título do bloco é o da página
      // (nexufood.titulo).
      nexufood: {
        indice: 'Restaurantes',
        novo: 'Novo',
        rotulo: 'RESTAURANTES',
        texto: 'NexuFood, um produto Nexugal.',
        botao: 'Conhecer a NexuFood',
        imagem: 'O menu de um restaurante na NexuFood, num telemóvel.',
        // Texto alternativo da fotografia do bloco
        fotografia: 'Um telemóvel com a app NexuFood aberta, numa mesa de esplanada com amêijoas, pão e cerveja.',
      },
      // Cada bloco tem uma fotografia (OutrosServicos.js). O campo `fotografia`
      // é o texto alternativo dela, e o `indice` o nome no rodapé.
      blocos: [
        {
          id: 'exemplo-faturacao',
          visual: 'papel',
          indice: 'Contabilidade e faturação',
          rotulo: 'CONTABILIDADE E FATURAÇÃO',
          fotografia: 'Uma pessoa confere faturas em papel, com uma calculadora e um portátil na mesa.',
          dor: 'Alguém passa duas manhãs por mês a lançar faturas de fornecedor.',
          explicacao: 'Chegam por email, por WhatsApp e em papel. Passam a ser lidas e transformadas em dados sozinhas, e o que precisa mesmo de olhos fica numa lista curta.',
          arte: {
            descricao: 'Uma pilha de faturas em papel dá origem a uma tabela de dados já preenchida.',
            papelEtiqueta: 'FATURA',
            papelLegenda: 'Não interessa como chega, em PDF, em papel ou numa foto.',
            colunas: ['FORNECEDOR', 'DOC', 'VALOR'],
            linhas: [
              { fornecedor: 'Malhas do Ave', doc: 'FT 1184', valor: '1 240,00' },
              { fornecedor: 'Tintex', doc: 'FT A/9042', valor: '418,60' },
              { fornecedor: 'Fios e Cores', doc: 'FT 331', valor: '96,40' },
            ],
            // Duas linhas por preencher, desenhadas como barras: mostram que o
            // trabalho continua a andar depois de a imagem ficar parada.
            porPreencher: 2,
            // "sozinhas" é o argumento todo: sem essa palavra o 214 não prova nada
            resumo: { total: '214', totalTexto: 'faturas lançadas sozinhas em setembro,', rever: '3', reverTexto: 'precisaram de si' },
          },
        },
        {
          id: 'exemplo-pedidos',
          visual: 'conversa',
          indice: 'Pedidos de clientes',
          rotulo: 'PEDIDOS DE CLIENTES',
          fotografia: 'Uma pessoa vê mensagens no telemóvel ao balcão de uma loja, ao lado de encomendas embaladas.',
          dor: 'As mesmas cinco perguntas todos os dias, e as encomendas anotadas num papel.',
          explicacao: 'O que chega por email, por WhatsApp e pelo formulário é lido, cruzado com a encomenda, e a resposta fica escrita à espera de um clique. Nada sai sem alguém aprovar.',
          arte: {
            descricao: 'Uma pergunta de cliente e a resposta já escrita, ao lado do que o dia rendeu.',
            pergunta: 'Boa tarde, a minha encomenda 4471 ainda não chegou.',
            perguntaOrigem: 'cliente, WhatsApp, 14h02',
            resposta: 'Saiu do armazém ontem às 17h20, entrega prevista para amanhã, dia 10.',
            contadores: [
              { numero: '34', legenda: 'mensagens tratadas hoje' },
              { numero: '0', legenda: 'chamadas atendidas', realce: true },
            ],
            nota: '5 à espera de si',
          },
        },
        {
          id: 'exemplo-stock',
          visual: 'discordancia',
          indice: 'Stock e compras',
          rotulo: 'STOCK E COMPRAS',
          fotografia: 'Uma pessoa confere caixas nas prateleiras de um armazém, com um tablet na mão.',
          dor: 'O stock do programa diz uma coisa e o armazém diz outra.',
          explicacao: 'O ERP, a loja e o portal da transportadora passam a falar entre si. As diferenças aparecem numa lista de manhã, em vez de aparecerem ao cliente na hora de entregar.',
          arte: {
            descricao: 'O mesmo artigo com dois números diferentes, um no programa e outro na loja e armazém, e o resultado da verificação da manhã.',
            // Um artigo só, em grande. Quatro artigos obrigavam quem lia a
            // comparar número a número para encontrar a diferença.
            //
            // A ordem dos números é a da frase de baixo: o programa promete 19,
            // na prateleira há 12, e faltam sete. Ao contrário, as correias
            // existiam todas e a frase não tinha pé. O mesmo no bloco EN.
            colunas: ['NO PROGRAMA', 'NA LOJA/ARMAZÉM'],
            artigo: 'Correias',
            numeros: ['19', '12'],
            consequencia: 'Sete clientes iam comprar uma coisa que não existe.',
            cartao: {
              titulo: 'Hoje, 6h05',
              linhas: [
                { numero: '5 487', texto: 'referências verificadas', proprioBloco: true },
                { numero: '9', texto: 'corrigidas sozinhas' },
                { numero: '3', texto: 'precisam de decisão', destaque: true },
              ],
            },
          },
        },
        {
          id: 'exemplo-numeros',
          visual: 'margem',
          indice: 'Números do negócio',
          rotulo: 'NÚMEROS DO NEGÓCIO',
          fotografia: 'Uma pessoa vê gráficos num portátil, numa mesa junto à janela.',
          dor: 'Só se sabe se o mês correu bem quando o contabilista fecha as contas.',
          explicacao: 'Os números que andam espalhados por quatro programas juntam-se num só e chegam por email na segunda de manhã. Ninguém refaz tabelas no fim do mês.',
          arte: {
            descricao: 'Margem por artigo na semana 37: quatro artigos acima de zero e um abaixo.',
            titulo: 'MARGEM POR ARTIGO, SEMANA 37',
            zero: '0%',
            // `valor` é o número que manda no comprimento da barra. Negativo
            // atravessa para a esquerda do zero e acende a cor de alerta.
            barras: [
              { nome: 'Filtros', valor: 38, etiqueta: '38%' },
              { nome: 'Correias', valor: 31, etiqueta: '31%' },
              { nome: 'Baterias', valor: 22, etiqueta: '22%' },
              { nome: 'Juntas', valor: 9, etiqueta: '9%' },
              { nome: 'Óleos', valor: -7, etiqueta: '-7%' },
            ],
            remate: 'Um artigo a dar prejuízo, e ninguém sabia.',
          },
        },
      ],
      convite: {
        frase: 'Tem tarefas que se repetem todas as semanas e comem tempo a alguém? Conte-nos qual é. Muitas vezes há forma de ganhar esse tempo.',
        botao: 'Entre em contacto',
      },
      // A tira cresce quando houver capacidade real de integrar mais uma coisa,
      // não se enche à partida. Cada entrada leva `logo` quando o ficheiro
      // existir, e passa a imagem sem a tira ser refeita.
      //
      // O Moloni fica como nome. O ficheiro que chegou tem as letras a branco,
      // é a versão para fundo escuro, e nesta tira branca só se via a flor.
      // Quando houver a versão para fundo claro, é acrescentar o `logo`.
      tira: {
        texto: 'Fazemos integrações com',
        ferramentas: [
          { id: 'gmail', nome: 'Gmail', logo: '/logos/gmail.svg' },
          { id: 'outlook', nome: 'Outlook', logo: '/logos/outlook.svg' },
          { id: 'excel', nome: 'Excel', logo: '/logos/excel.svg' },
          { id: 'google-sheets', nome: 'Google Sheets', logo: '/logos/google-sheets.svg' },
          { id: 'primavera', nome: 'Cegid Primavera', logo: '/logos/cegid.svg' },
          { id: 'moloni', nome: 'Moloni' },
          { id: 'invoicexpress', nome: 'InvoiceXpress', logo: '/logos/invoicexpress.png' },
          { id: 'shopify', nome: 'Shopify', logo: '/logos/shopify.svg' },
          { id: 'woocommerce', nome: 'WooCommerce', logo: '/logos/woocommerce.svg' },
        ],
      },
    },
    process: {
      subtitle: 'Como trabalhamos',
      title: 'Do primeiro dia até ',
      titleHighlight: 'andar sozinho',
      steps: [
        // O Diagnóstico e o Planeamento juntaram-se numa fase só a 02/10/2026.
        // Os nomes das fases estão também na resposta da FAQ sobre o processo,
        // mais abaixo: mudar aqui obriga a mudar lá.
        {
          number: '01',
          keyword: 'Avaliação',
          description: 'Avaliamos a empresa, sem custo: como o trabalho corre hoje, ao pormenor, e o que dá para melhorar.',
        },
        {
          number: '02',
          keyword: 'Proposta',
          description: 'Apresentamos um relatório com o que pode mudar, o que isso traz à empresa e o plano para lá chegar: o que vamos fazer, quanto custa e em quanto tempo.',
        },
        {
          number: '03',
          keyword: 'Desenvolvimento',
          description: 'Fazemos por partes e vai vendo a funcionar antes de estar tudo pronto, para se corrigir cedo o que for preciso.',
        },
        {
          number: '04',
          keyword: 'Acompanhamento',
          description: 'Fica a funcionar e nós ficamos por perto, com alguém a quem ligar quando for preciso.',
        },
      ],
    },
    contact: {
      subtitle: 'Vamos conversar',
      title: 'Fale ',
      titleHighlight: 'Connosco',
      description: 'Preencha o formulário abaixo e a nossa equipa entrará em contacto consigo no prazo de um dia útil.',
      form: {
        name: 'Primeiro e Último Nome',
        namePlaceholder: 'João Silva',
        email: 'Email',
        emailPlaceholder: 'seuemail@exemplo.com',
        phone: 'Telefone',
        phonePlaceholder: '+351 912 345 678',
        phoneHint: 'Aceita o sinal + e o indicativo de qualquer país, por exemplo +351 912 345 678.',
        company: 'Empresa',
        companyPlaceholder: 'Nome da sua empresa',
        source: 'Como soube de nós?',
        sourcePlaceholder: 'Selecione uma opção',
        sourceOptions: [
          'Pesquisa online',
          'LinkedIn',
          'Evento ou conferência',
          'Notícia ou imprensa',
          'Recomendação de amigo ou colega',
          'Já era cliente',
          'Contacto direto da Nexugal',
          // "Outro" tem de ficar sempre em último: o formulário identifica-o
          // pela última posição da lista para abrir a caixa de texto.
          'Outro',
        ],
        sourceError: 'Selecione uma opção para continuarmos.',
        sourceOtherPlaceholder: 'Diga-nos onde nos encontrou',
        sourceOtherError: 'Escreva onde nos encontrou.',
        messageOptional: 'Mensagem (opcional)',
        messageAutoPrefix: 'Pedido de contacto. Soube de nós através de: ',
        messagePlaceholder: 'Descreva brevemente o seu projeto ou necessidade...',
        submit: 'Enviar Mensagem',
        sending: 'A enviar...',
        success: 'Mensagem enviada com sucesso! Entraremos em contacto em breve.',
        // Avisos de recusa. Os quatro primeiros correspondem aos campos que o
        // backend valida, e são escolhidos pelo campo que ele aponta na
        // resposta. Os dois últimos cobrem uma recusa sem campo identificado e
        // uma falha de rede. Sem eles, o visitante via "[object Object]" ou
        // "Failed to fetch", que não dizem nada a ninguém.
        nameError: 'Escreva o seu nome, com pelo menos 2 letras.',
        emailError: 'Confirme o email: parece estar incompleto.',
        phoneError: 'Confirme o número de telefone.',
        // O "{email}" é trocado pelo endereço corrigido, que fica clicável
        emailSuggestion: 'Quis dizer {email}?',
        phoneDigitsError: 'O número não parece certo. Escreva os 9 dígitos, ou o número completo com o indicativo do país.',
        companyError: 'Confirme o nome da empresa.',
        messageError: 'A mensagem é facultativa, mas escrita tem de ter pelo menos 5 caracteres.',
        sendError: 'Não foi possível enviar a mensagem. Tente outra vez dentro de momentos.',
        networkError: 'Não foi possível enviar a mensagem neste momento. Escreva-nos para geral@nexugal.com.',
      },
      back: 'Voltar ao início',
      logo: 'Nexugal, ir para a página inicial',
    },
    // A página do Sobre (/sobre e /us/about). O texto português é do Rui,
    // palavra por palavra.
    about: {
      subtitle: 'Quem somos',
      titulo: 'O nosso percurso',
      // Um parágrafo por entrada, pela ordem em que aparecem. Uma entrada que
      // seja uma lista de frases é um parágrafo só, com cada frase na sua linha.
      paragrafos: [
        'Começámos em 2026 a automatizar o dia a dia das empresas. Hoje, o nosso foco são os restaurantes.',
        'O pedido que demora a chegar à cozinha. O telefone a tocar com reservas a meio do serviço. O cliente que gostou e nunca mais voltou. Foi para isto que criámos a NexuFood: menu com vídeos dos pratos, pedidos direto para a cozinha, reservas online e descontos para quem volta, tudo na mesma aplicação.',
        [
          'Trazemos a experiência de outros setores: um sistema para uma empresa de manutenção, a contabilidade e o apoio ao cliente de lojas online, entre outros.',
          'Cada negócio tem os seus desafios, mas o padrão repete-se: processos que consomem tempo e atenção que deviam estar no crescimento.',
        ],
        'Num restaurante, esse tempo é para quem está sentado à mesa.',
      ],
    },
    faq: {
      subtitle: 'Perguntas Frequentes',
      title: 'Dúvidas ',
      titleHighlight: 'Frequentes',
      description: 'Encontre respostas para as perguntas mais comuns sobre os nossos serviços, processos e formas de trabalho.',
      back: '← Voltar ao início',
      // Nas respostas, o que fica entre [ ] sai a azul e a negrito na página,
      // (utils/destaques.js): no máximo 2 por resposta, e nada nas perguntas.
      // Os dados da FAQ para o Google recebem o texto sem as marcas (SEO.js).
      items: [
        {
          question: 'Que tipo de serviços a Nexugal oferece?',
          answer: 'Oferecemos uma gama completa de serviços tecnológicos, com foco em tirar das empresas o trabalho manual e repetitivo: [automação de processos] (faturas, encomendas, pedidos de clientes, stock e relatórios deixam de passar à mão), consultoria em [inteligência artificial] aplicada ao negócio, ligação entre os programas que a empresa já usa (ERP, contabilidade, loja online), desenvolvimento web (sites, aplicações e plataformas), análise de dados com dashboards personalizados, soluções cloud (migração e gestão) e suporte técnico contínuo 24/7.',
        },
        {
          question: 'Quanto tempo demora um projeto de desenvolvimento web?',
          answer: 'O prazo varia conforme a complexidade do projeto. Um site institucional pode estar pronto em 1 a 3 semanas, enquanto uma aplicação web mais complexa pode levar entre 1 e 6 meses. Na proposta, dizemos o que fica pronto em cada etapa e quando.',
        },
        {
          question: 'Como funciona o processo de trabalho da Nexugal?',
          answer: 'O nosso processo tem [quatro etapas]. Avaliação, percebemos como o trabalho corre hoje, ao pormenor, e o que dá para melhorar. Proposta, apresentamos um relatório com o que pode mudar, o que isso traz à empresa e o plano para lá chegar: o que vamos fazer, quanto custa e em quanto tempo. Desenvolvimento, fazemos por partes e vai vendo a funcionar antes de estar tudo pronto, para se corrigir cedo o que for preciso. Acompanhamento, fica a funcionar e nós ficamos por perto, com alguém a quem ligar quando for preciso.',
        },
        {
          question: 'A Nexugal trabalha com empresas de que dimensão?',
          answer: 'Trabalhamos com empresas de [todas as dimensões], das mais pequenas às grandes, em qualquer setor. As nossas soluções são [personalizadas] para se adaptarem às necessidades e ao orçamento de cada cliente.',
        },
        {
          question: 'Oferecem suporte após a entrega do projeto?',
          answer: 'Sim! Oferecemos [suporte técnico contínuo 24/7] e [manutenção proativa]. Após a entrega, acompanhamos o desempenho da solução, aplicamos atualizações de segurança e corrigimos o que for aparecendo.',
        },
        {
          question: 'Qual é o custo dos vossos serviços?',
          // A avaliação e a proposta que sai dela não têm custo; o cliente só
          // paga se aceitar avançar (Rui, 02/10/2026). A ordem destas frases
          // segue a das fases do "Como trabalhamos".
          answer: 'Cada projeto é único, por isso o custo depende dos requisitos específicos, da complexidade e do prazo desejado. Começamos por uma [avaliação gratuita e sem compromisso], e daí sai uma proposta com um orçamento personalizado e transparente, também sem custo. Só paga se aceitar avançar.',
        },
        {
          // A "primeira consulta" era a própria avaliação: não há uma conversa
          // à parte antes dela.
          question: 'A avaliação é gratuita?',
          answer: 'Sim, a avaliação é [totalmente gratuita e sem compromisso]. Nela, analisamos as suas necessidades, apresentamos possíveis soluções e respondemos a todas as suas questões. A proposta que sai dela também não tem custo: só paga se aceitar avançar. Pode agendar a avaliação através do nosso formulário de contacto.',
        },
        // As da NexuFood, aprovadas pelo Rui a 19/12/2026. Só dizem o que está
        // na página da NexuFood ou o que ele confirmou.
        {
          question: 'O que é a NexuFood?',
          answer: 'É a [app da Nexugal para restaurantes]. Tem opções como menu digital e dinâmico, com vídeos dos pratos, pedidos direto para a cozinha, reservas online, ligação à equipa do restaurante e contacto com os clientes, para fidelizações e ofertas promocionais.',
        },
        {
          question: 'Como é que o cliente abre o menu?',
          answer: 'Lê o QR code ou encosta o telemóvel ao NFC da mesa, e o menu abre no telemóvel, [sem instalar nada].',
        },
        {
          question: 'Em que línguas está o menu?',
          answer: 'Nas línguas que o restaurante quiser.',
        },
        {
          question: 'O menu pode ter o visual do meu restaurante?',
          answer: 'Sim. [Cada restaurante tem o seu visual]. O menu é digital e dinâmico, com vídeos dos pratos.',
        },
        {
          question: 'O cliente pode chamar o empregado pela app?',
          answer: 'Sim. A app tem o botão "Chamar empregado", e a equipa do restaurante [recebe o aviso na hora].',
        },
        {
          question: 'Como chegam os pedidos à cozinha?',
          answer: 'Os pedidos vão [direto para a cozinha], e a equipa do restaurante recebe os avisos na hora.',
        },
        {
          question: 'Quanto custa a NexuFood?',
          answer: 'A partir de [19,95 € + IVA por mês]. O que está incluído depende do plano.',
        },
      ],
    },
    cta: {
      title_start: 'Pronto para pôr a sua empresa ',
      title_highlight: 'em piloto automático',
      title_end: '?',
      description: 'Falamos primeiro, sem custo, para perceber se há aqui trabalho para fazer.',
      button: 'Iniciar Conversa',
      note: 'Sem compromisso. Resposta no prazo de um dia útil.',
    },
    privacy: 'Política de Privacidade',
    cookieBanner: {
      title: 'Respeito pela sua privacidade',
      description: 'Utilizamos cookies essenciais para garantir o funcionamento do site e, com o seu consentimento, podemos usar cookies para análise e melhoria da experiência. Pode gerir as suas preferências a qualquer momento.',
      acceptAll: 'Aceitar Todos',
      acceptEssential: 'Apenas Essenciais',
      learnMore: 'Política de Privacidade',
      essentialOnly: 'Apenas cookies essenciais ativados',
    },
    // Página da NexuFood (/nexufood e /us/nexufood), a app para restaurantes.
    // Regra do Rui: a página não promete nada além destes cinco pontos e do
    // preço, e não tem ligação para a demo.
    nexufood: {
      produto: 'um produto Nexugal',
      // Uma frase por linha
      titulo: ['Traga os clientes até ao seu restaurante.', 'E faça-os voltar.'],
      // Por cima dos cinco pontos
      opcoes: 'Opções como:',
      // Os três primeiros ficam à esquerda do telemóvel e os dois últimos à
      // direita (no telemóvel, todos por baixo, por esta ordem)
      pontos: [
        { titulo: 'Menu digital e dinâmico', mais: 'com vídeos dos pratos' },
        { titulo: 'Ligação à equipa do restaurante', mais: 'com os avisos na hora' },
        { titulo: 'Pedidos', mais: 'direto para a cozinha' },
        { titulo: 'Reservas', mais: 'online' },
        { titulo: 'Contactar os clientes', mais: 'fidelizações e ofertas promocionais' },
      ],
      preco: { antes: 'A partir de', valor: '19,95 €', depois: ' + IVA/mês' },
      botao: 'Falar connosco',
      estilos: 'Cada restaurante com o seu visual',
      // Só para leitores de ecrã
      video: 'O menu de um restaurante na NexuFood, com o vídeo de um prato a correr.',
      menu: 'O menu de um restaurante na NexuFood, no estilo {estilo}.',
      ecras: {
        empregado: 'O ecrã da NexuFood para chamar o empregado: quero pedir, tenho uma dúvida ou pedir a conta.',
        pedido: 'O ecrã da NexuFood com o pedido da mesa, pronto a enviar.',
      },
    },
    footer: {
      brand: {
        name: 'NEXUGAL',
        tagline: 'A sua empresa em piloto automático. Menos trabalho manual, mais tempo para o que interessa.',
      },
      contact: {
        title: 'Contacto',
        email: 'geral@nexugal.com',
        address: 'Braga, Portugal',
      },
      links: {
        title: 'Links Rápidos',
        items: [
          // A ordem do menu de cima. A FAQ e o Contacto vêm a seguir (Footer.js).
          { label: 'NexuFood', href: '/nexufood' },
          { label: 'Outros serviços', href: '#outros-servicos' },
          { label: 'Como trabalhamos', href: '#processo' },
          { label: 'Sobre', href: '/sobre' },
        ],
      },
      legalLinks: [
        { label: 'Política de Privacidade', href: '/privacidade' },
        { label: 'Política de Cookies', href: '/privacidade#cookies' },
      ],
      services: {
        title: 'Serviços',
      },
      social: {
        title: 'Redes Sociais',
        // {rede} fica com o nome da rede, por exemplo LinkedIn. Só é lido
        // por leitores de ecrã, no ícone de cada rede.
        aria: 'Nexugal no {rede}',
      },
      copyright: '© {year} Nexugal. Todos os direitos reservados.',
    },
  },
  en: {
    nav: {
      nexufood: 'NEXUFOOD',
      outros: 'OTHER SERVICES',
      about: 'ABOUT',
      faq: 'FAQ',
      contactar: 'Contact us',
    },
    topo: {
      titulo: 'Process automation for businesses.',
      segunda: 'Our focus: ',
      foco: 'restaurants.',
      titulos: [
        ['More guests [at the table].', 'Less paperwork in the office.'],
        ['From [menu] to\u00A0invoice, it\u00A0all works for\u00A0you.'],
        ['[Customers who come back].', 'Work that does itself.'],
        ['Technology that [fills\u00A0tables] and\u00A0clears desks.'],
        ['Your [restaurant], full.', 'We take care of the rest.'],
        ['Made for [restaurants].', 'Ready for any business.'],
      ],
      frase: 'For restaurants we created NexuFood, the app that helps you build loyalty, serve better and sell more.',
      botao: 'Discover NexuFood',
      ligacao: 'Other services',
      fotografia: 'A hand holding a phone with the NexuFood app open, at a restaurant table.',
    },
    flutuante: 'Talk to us',
    // SEM USO desde 16/12/2026 (ver o mesmo bloco em português)
    hero: {
      title_line1: 'Process automation',
      title_line2_start: 'for ',
      title_line2_highlight: 'businesses',
      subtitle: ['Your business on autopilot.'],
      cta: 'Talk to us',
      ctaSecundario: 'See examples',
      esquema: {
        descricao: 'Four sources of information, email, Excel, your ERP and WhatsApp, come together in one place and produce a weekly summary.',
        // Same order as the summary lines below. The order is what pairs each
        // source with its result, so the two lists move together or not at all.
        origens: [
          { id: 'email', nome: 'Email' },
          { id: 'excel', nome: 'Excel' },
          { id: 'erp', nome: 'Your ERP' },
          { id: 'whatsapp', nome: 'WhatsApp' },
        ],
        resumo: {
          titulo: 'Your Monday summary',
          entrega: 'arrives by email at 7:30',
          linhas: [
            { texto: '47 invoices posted, 2 to review' },
            {
              texto: '3 items out of stock',
              nota: 'supplier alerted on *Sep 8*, no reply for *2 days*',
            },
            { texto: '€18,420 sold, €6,310 outstanding' },
            { texto: '20 requests answered,', destaque: '3 waiting on you' },
          ],
          rodape: 'schedule this summary to suit you',
        },
      },
    },
    // SEM USO desde 16/12/2026 (ver o mesmo bloco em português)
    video: {
      // O vídeo e a capa em inglês (17/10/2026). `mostrar: false` esconde-o.
      mostrar: true,
      aria: 'Watch the Nexugal video',
      rotuloVideo: 'Nexugal video',
      aumentar: 'Watch the video full size',
      fechar: 'Close the video',
      reproduzir: 'Play',
      pausar: 'Pause',
      ligarSom: 'Unmute',
      desligarSom: 'Mute',
      volume: 'Volume',
      tempo: 'Video time',
      aCarregar: 'Loading',
      de: 'of',
      versoes: {
        vertical: { ficheiro: '/video/nexugal-video-en.mp4', capa: '/video/nexugal-video-poster-en.jpg', largura: 720, altura: 1280 },
        larga: { ficheiro: '/video/nexugal-video-en-3x2.mp4', capa: '/video/nexugal-video-poster-en-3x2.jpg', largura: 1440, altura: 960 },
      },
    },
    exemplos: {
      rotulo: 'EXAMPLES',
      titulo: 'This is what we do, in practice',
      subtitulo: 'Some examples of what we do.',
      tituloOutros: 'Other services',
      indiceTitulo: 'Jump to',
      nexufood: {
        indice: 'Restaurants',
        novo: 'New',
        rotulo: 'RESTAURANTS',
        texto: 'NexuFood, a Nexugal product.',
        botao: 'Discover NexuFood',
        imagem: 'A restaurant menu in NexuFood, on a phone.',
        fotografia: 'A phone with the NexuFood app open, at an outdoor table with clams, bread and beer.',
      },
      blocos: [
        {
          id: 'exemplo-faturacao',
          visual: 'papel',
          indice: 'Accounting and invoicing',
          rotulo: 'ACCOUNTING AND INVOICING',
          fotografia: 'A person checking paper invoices, with a calculator and a laptop on the table.',
          dor: 'Someone spends two mornings a month entering supplier invoices.',
          explicacao: 'They arrive by email, by WhatsApp and on paper. They start being read and turned into data on their own, and whatever really needs a human eye ends up on a short list.',
          arte: {
            descricao: 'A stack of paper invoices turns into a table of data that is already filled in.',
            papelEtiqueta: 'INVOICE',
            papelLegenda: 'It does not matter how it arrives, as a PDF, on paper or in a photo.',
            colunas: ['SUPPLIER', 'DOC', 'AMOUNT'],
            linhas: [
              { fornecedor: 'Malhas do Ave', doc: 'FT 1184', valor: '1 240,00' },
              { fornecedor: 'Tintex', doc: 'FT A/9042', valor: '418,60' },
              { fornecedor: 'Fios e Cores', doc: 'FT 331', valor: '96,40' },
            ],
            porPreencher: 2,
            resumo: { total: '214', totalTexto: 'invoices entered on their own in September,', rever: '3', reverTexto: 'needed you' },
          },
        },
        {
          id: 'exemplo-pedidos',
          visual: 'conversa',
          indice: 'Customer requests',
          rotulo: 'CUSTOMER REQUESTS',
          fotografia: 'A person reading messages on a phone at a shop counter, next to packed orders.',
          dor: 'The same five questions every day, and orders written down on a piece of paper.',
          explicacao: 'What arrives by email, by WhatsApp and through the form is read, matched against the order, and the reply is written and waiting for one click. Nothing goes out without someone approving it.',
          arte: {
            descricao: 'A customer question and the reply already written, next to what the day brought in.',
            pergunta: 'Good afternoon, my order 4471 still has not arrived.',
            perguntaOrigem: 'customer, WhatsApp, 14:02',
            resposta: 'It left the warehouse yesterday at 17:20, delivery expected tomorrow, the 10th.',
            contadores: [
              { numero: '34', legenda: 'messages handled today' },
              { numero: '0', legenda: 'calls answered', realce: true },
            ],
            nota: '5 waiting on you',
          },
        },
        {
          id: 'exemplo-stock',
          visual: 'discordancia',
          indice: 'Stock and purchasing',
          rotulo: 'STOCK AND PURCHASING',
          fotografia: 'A person checking boxes on warehouse shelves, with a tablet in hand.',
          dor: 'The stock in the system says one thing and the warehouse says another.',
          explicacao: 'The ERP, the shop and the carrier portal start talking to each other. Differences show up on a list in the morning, instead of showing up to the customer at delivery time.',
          arte: {
            descricao: 'The same product with two different numbers, one in the system and one in the shop and warehouse, and the result of the morning check.',
            // O \u200B é um ponto de quebra invisível: lê-se "IN THE
            // SHOP/WAREHOUSE", mas a linha pode partir depois da barra. Sem
            // ele, o browser não parte ali, e a partir de 1280px
            // "SHOP/WAREHOUSE" saía 6px da coluna do número.
            colunas: ['IN THE SYSTEM', 'IN THE SHOP/\u200BWAREHOUSE'],
            artigo: 'Belts',
            numeros: ['19', '12'],
            consequencia: 'Seven customers were about to buy something that does not exist.',
            cartao: {
              titulo: 'Today, 6:05',
              linhas: [
                { numero: '5 487', texto: 'references checked', proprioBloco: true },
                { numero: '9', texto: 'corrected on their own' },
                { numero: '3', texto: 'need a decision', destaque: true },
              ],
            },
          },
        },
        {
          id: 'exemplo-numeros',
          visual: 'margem',
          indice: 'Business numbers',
          rotulo: 'BUSINESS NUMBERS',
          fotografia: 'A person looking at charts on a laptop, at a table by the window.',
          dor: 'You only know whether the month went well once the accountant closes the books.',
          explicacao: 'The numbers scattered across four systems come together in one place and arrive by email on Monday morning. Nobody rebuilds spreadsheets at the end of the month.',
          arte: {
            descricao: 'Margin per product in week 37: four products above zero and one below.',
            titulo: 'MARGIN PER PRODUCT, WEEK 37',
            zero: '0%',
            barras: [
              { nome: 'Filters', valor: 38, etiqueta: '38%' },
              { nome: 'Belts', valor: 31, etiqueta: '31%' },
              { nome: 'Batteries', valor: 22, etiqueta: '22%' },
              { nome: 'Gaskets', valor: 9, etiqueta: '9%' },
              { nome: 'Oils', valor: -7, etiqueta: '-7%' },
            ],
            remate: 'One product losing money, and nobody knew.',
          },
        },
      ],
      convite: {
        frase: 'Do you have tasks that repeat every week and eat up someone\'s time? Tell us which one. There is often a way to win that time back.',
        botao: 'Get in touch',
      },
      tira: {
        texto: 'We integrate with',
        ferramentas: [
          { id: 'gmail', nome: 'Gmail', logo: '/logos/gmail.svg' },
          { id: 'outlook', nome: 'Outlook', logo: '/logos/outlook.svg' },
          { id: 'excel', nome: 'Excel', logo: '/logos/excel.svg' },
          { id: 'google-sheets', nome: 'Google Sheets', logo: '/logos/google-sheets.svg' },
          { id: 'primavera', nome: 'Cegid Primavera', logo: '/logos/cegid.svg' },
          { id: 'moloni', nome: 'Moloni' },
          { id: 'invoicexpress', nome: 'InvoiceXpress', logo: '/logos/invoicexpress.png' },
          { id: 'shopify', nome: 'Shopify', logo: '/logos/shopify.svg' },
          { id: 'woocommerce', nome: 'WooCommerce', logo: '/logos/woocommerce.svg' },
        ],
      },
    },
    process: {
      subtitle: 'How we work',
      title: 'From the first day until ',
      titleHighlight: 'it runs on its own',
      steps: [
        {
          number: '01',
          keyword: 'Assessment',
          description: 'We assess the company, at no cost: how the work runs today, in detail, and what can be improved.',
        },
        {
          number: '02',
          keyword: 'Proposal',
          description: 'We present a report with what can change, what that brings to the company and the plan to get there: what we will do, what it costs and how long it takes.',
        },
        {
          number: '03',
          keyword: 'Development',
          description: 'We build it in parts and you see it working before everything is finished, so whatever needs correcting is caught early.',
        },
        {
          number: '04',
          keyword: 'Ongoing support',
          description: 'It keeps running and we stay close by, with someone to call when you need it.',
        },
      ],
    },
    contact: {
      subtitle: "Let's talk",
      title: 'Get in ',
      titleHighlight: 'Touch',
      description: 'Fill in the form below and our team will get back to you within one business day.',
      form: {
        name: 'First and Last Name',
        namePlaceholder: 'John Smith',
        email: 'Email',
        emailPlaceholder: 'youremail@example.com',
        phone: 'Phone',
        phonePlaceholder: '+351 912 345 678',
        phoneHint: 'Accepts the + sign and any country code, for example +351 912 345 678.',
        company: 'Company',
        companyPlaceholder: 'Your company name',
        source: 'How did you hear about us?',
        sourcePlaceholder: 'Please Select',
        sourceOptions: [
          'Online Search',
          'LinkedIn',
          'Event or Conference',
          'News Article or Press Coverage',
          'Friend or Colleague Recommendation',
          'Already a client',
          'Direct contact from Nexugal',
          // "Other" must stay last: the form identifies it by the list's final
          // position in order to open the free-text box.
          'Other',
        ],
        sourceError: 'Please select an option so we can continue.',
        sourceOtherPlaceholder: 'Tell us where you found us',
        sourceOtherError: 'Please tell us where you found us.',
        messageOptional: 'Message (optional)',
        messageAutoPrefix: 'Contact request. Heard about us through: ',
        messagePlaceholder: 'Briefly describe your project or need...',
        submit: 'Send Message',
        sending: 'Sending...',
        success: 'Message sent successfully! We will get in touch soon.',
        nameError: 'Please enter your name, with at least 2 letters.',
        emailError: 'Please check your email address: it looks incomplete.',
        phoneError: 'Please check the phone number.',
        emailSuggestion: 'Did you mean {email}?',
        phoneDigitsError: 'The number does not look right. Please enter the 9 digits, or the full number with the country code.',
        companyError: 'Please check the company name.',
        messageError: 'The message is optional, but if you write one it needs at least 5 characters.',
        sendError: 'We could not send your message. Please try again in a moment.',
        networkError: 'We could not send your message right now. Please write to us at geral@nexugal.com.',
      },
      back: 'Back to home',
      logo: 'Nexugal, go to the home page',
    },
    about: {
      subtitle: 'Who we are',
      titulo: 'Our journey',
      paragrafos: [
        'We started in 2026, automating the day-to-day work of businesses. Today, our focus is restaurants.',
        'The order that takes too long to reach the kitchen. The phone ringing with reservations in the middle of service. The customer who enjoyed it and never came back. This is why we created NexuFood: a menu with videos of the dishes, orders straight to the kitchen, online reservations and discounts for those who return, all in the same app.',
        [
          'We bring experience from other sectors: a system for a maintenance company, accounting and customer support for online stores, among others.',
          'Every business has its own challenges, but the pattern repeats itself: processes that eat up time and attention that should be going into growth.',
        ],
        'In a restaurant, that time is for the people sitting at the table.',
      ],
    },
    faq: {
      subtitle: 'Frequently Asked Questions',
      title: 'Common ',
      titleHighlight: 'Questions',
      description: 'Find answers to the most common questions about our services, processes and ways of working.',
      back: '← Back to home',
      items: [
        {
          question: 'What type of services does Nexugal offer?',
          answer: 'We offer a complete range of technology services, focused on taking manual, repetitive work out of businesses: [process automation] (invoices, orders, customer requests, stock and reports are no longer handled by hand), consulting on [artificial intelligence] applied to the business, connecting the systems the company already uses (ERP, accounting, online store), web development (websites, applications and platforms), data analytics with customized dashboards, cloud solutions (migration and management) and continuous 24/7 technical support.',
        },
        {
          question: 'How long does a web development project take?',
          answer: 'The timeframe varies depending on the complexity of the project. A corporate website can be ready in 1 to 3 weeks, while a more complex web application can take between 1 and 6 months. In the proposal, we tell you what is ready at each stage and when.',
        },
        {
          question: 'How does Nexugal\'s work process function?',
          answer: 'Our process has [four stages]. Assessment, we look in detail at how the work runs today and what can be improved. Proposal, we present a report with what can change, what that brings to the company and the plan to get there: what we will do, what it costs and how long it takes. Development, we build it in parts and you see it working before everything is finished, so whatever needs correcting is caught early. Ongoing support, it keeps running and we stay close by, with someone to call when you need it.',
        },
        {
          question: 'What size companies does Nexugal work with?',
          answer: 'We work with companies of [all sizes], from the smallest to the largest, in any sector. Our solutions are [customized] to adapt to each client\'s needs and budget.',
        },
        {
          question: 'Do you offer support after project delivery?',
          answer: 'Yes! We offer [continuous 24/7 technical support] and [proactive maintenance]. After delivery, we monitor the solution\'s performance, apply security updates and fix whatever comes up.',
        },
        {
          question: 'What is the cost of your services?',
          answer: 'Each project is unique, so the cost depends on the specific requirements, complexity and desired timeline. We start with a [free, no-obligation assessment], followed by a proposal with a personalized and transparent quote, also at no cost. You only pay if you agree to go ahead.',
        },
        {
          question: 'Is the assessment free?',
          answer: 'Yes, the assessment is [completely free and with no obligation]. In it, we analyze your needs, present possible solutions and answer all your questions. The proposal that comes out of it is also free: you only pay if you agree to go ahead. You can schedule the assessment through our contact form.',
        },
        {
          question: 'What is NexuFood?',
          answer: 'NexuFood is [Nexugal\'s app for restaurants]. It has options such as a digital, dynamic menu with videos of the dishes, orders straight to the kitchen, online reservations, a connection to the restaurant team and a way to reach your customers, with loyalty and promotional offers.',
        },
        {
          question: 'How do customers open the menu?',
          answer: 'They scan the QR code or hold their phone to the NFC tag on the table, and the menu opens on the phone, [with nothing to install].',
        },
        {
          question: 'What languages is the menu in?',
          answer: 'Any languages the restaurant wants.',
        },
        {
          question: 'Can the menu have my restaurant\'s own look?',
          answer: 'Yes. [Every restaurant has its own look]. The menu is digital and dynamic, with videos of the dishes.',
        },
        {
          question: 'Can customers call the waiter from the app?',
          // "Call waiter" é o que o botão diz na app, em inglês
          answer: 'Yes. The app has a "Call waiter" button, and the restaurant team [gets the alert right away].',
        },
        {
          question: 'How do orders reach the kitchen?',
          answer: 'Orders go [straight to the kitchen], and the restaurant team gets alerts as they happen.',
        },
        {
          question: 'How much does NexuFood cost?',
          answer: 'From [€19.95 + VAT per month]. What is included depends on the plan.',
        },
      ],
    },
    cta: {
      title_start: 'Ready to put your business ',
      title_highlight: 'on autopilot',
      title_end: '?',
      description: 'We talk first, at no cost, to see whether there is work here to do.',
      button: 'Start a Conversation',
      note: 'No commitment. Reply within one business day.',
    },
    privacy: 'Privacy Policy',
    cookieBanner: {
      title: 'We respect your privacy',
      description: 'We use essential cookies to ensure the website works properly and, with your consent, we may use cookies for analytics and experience improvement. You can manage your preferences at any time.',
      acceptAll: 'Accept All',
      acceptEssential: 'Essential Only',
      learnMore: 'Privacy Policy',
      essentialOnly: 'Essential cookies only enabled',
    },
    nexufood: {
      produto: 'a Nexugal product',
      titulo: ['Bring customers to your restaurant.', 'And keep them coming back.'],
      opcoes: 'Options such as:',
      pontos: [
        { titulo: 'Digital, dynamic menu', mais: 'with videos of the dishes' },
        { titulo: 'Connected to the restaurant team', mais: 'with alerts as they happen' },
        { titulo: 'Orders', mais: 'straight to the kitchen' },
        { titulo: 'Reservations', mais: 'online' },
        { titulo: 'Reach your customers', mais: 'loyalty and promotional offers' },
      ],
      preco: { antes: 'From', valor: '€19.95', depois: ' + VAT/month' },
      botao: 'Talk to us',
      estilos: 'Every restaurant with its own look',
      video: 'A restaurant menu in NexuFood, with the video of a dish playing.',
      menu: 'A restaurant menu in NexuFood, in the {estilo} style.',
      ecras: {
        empregado: 'The NexuFood screen to call the waiter: ready to order, a question, or asking for the bill.',
        pedido: 'The NexuFood screen with the table\'s order, ready to send.',
      },
    },
    footer: {
      brand: {
        name: 'NEXUGAL',
        tagline: 'Your business on autopilot. Less manual work, more time for what matters.',
      },
      contact: {
        title: 'Contact',
        email: 'geral@nexugal.com',
        address: 'Braga, Portugal',
      },
      links: {
        title: 'Quick Links',
        items: [
          { label: 'NexuFood', href: '/us/nexufood' },
          { label: 'Other services', href: '#outros-servicos' },
          { label: 'How we work', href: '#processo' },
          { label: 'About', href: '/us/about' },
        ],
      },
      legalLinks: [
        { label: 'Privacy Policy', href: '/us/privacy' },
        { label: 'Cookie Policy', href: '/us/privacy#cookies' },
      ],
      services: {
        title: 'Services',
      },
      social: {
        title: 'Social Media',
        aria: 'Nexugal on {rede}',
      },
      copyright: '© {year} Nexugal. All rights reserved.',
    },
  },
};

export default translations;
