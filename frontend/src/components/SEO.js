import React from 'react';
import { Helmet } from 'react-helmet-async';
import translations from '../i18n/translations';
import { semDestaques } from '../utils/destaques';

/**
 * Componente SEO reutilizável: etiquetas do cabeçalho por página, mais JSON-LD.
 *
 * Props:
 *  - lang: 'pt' | 'en'
 *  - page: 'home' | 'contact' | 'faq' | 'privacy' | 'nexufood' | 'about'
 *
 * Cada etiqueta tem UM só sítio que a escreve. Quando havia dois (o
 * public/index.html e a biblioteca), cada página ficava com dois canonical, duas
 * descrições e hreflang a dizer coisas diferentes.
 *
 * - public/index.html: título, descrição e etiquetas de partilha (og:, twitter:)
 *   da página inicial em português. Ficam lá porque o WhatsApp e as redes sociais
 *   não correm JavaScript e só leem esse ficheiro. Não tem canonical nem hreflang:
 *   o ficheiro é o mesmo para todas as páginas, e lá só podiam estar errados.
 *   Exceção: / e /us. No fim do build, o scripts/pre-renderizar.js grava-as já
 *   desenhadas, com estas etiquetas preenchidas com os valores de cada uma
 *   (cabecalhoDaPagina, mais abaixo), o canonical e o que a biblioteca escreve.
 * - O efeito, mais abaixo: reescreve essas mesmas etiquetas com os valores da
 *   página em que se está, e cria o canonical.
 * - A biblioteca (Helmet): só os hreflang e o JSON-LD, que não existem no
 *   public/index.html.
 *
 * Uma etiqueta nova entra num destes três sítios, e só num.
 */

const BASE_URL = process.env.REACT_APP_SITE_URL || 'https://www.nexugal.com';

// A mesma frase descreve a página inicial e a empresa (Organization, no JSON-LD
// mais abaixo). A portuguesa está também escrita à mão no public/index.html e
// no public/manifest.json. Começa pelo título do topo da página.
const DESCRICAO = {
  pt: 'Restauração digital, só com a Nexugal: menu com vídeos, pedidos direto para a cozinha e reservas online. E menos trabalho manual em qualquer empresa.',
  en: 'Restaurants go digital, only with Nexugal: video menus, orders straight to the kitchen and online reservations. And less manual work in any business.',
};

// Dados SEO por idioma e página
const seoData = {
  pt: {
    // O título e a descrição da página inicial estão também escritos à mão no
    // public/index.html, que é o que o WhatsApp e as redes sociais leem. Mudar
    // aqui obriga a mudar lá.
    home: {
      title: 'Nexugal',
      description: DESCRICAO.pt,
      canonical: `${BASE_URL}/`,
      alternate: `${BASE_URL}/us`,
      ogLocale: 'pt_PT',
    },
    contact: {
      title: 'Contacto, Nexugal | Fale Connosco',
      description:
        'Entre em contacto com a Nexugal. Preencha o formulário e a nossa equipa responde no prazo de um dia útil.',
      canonical: `${BASE_URL}/contacto`,
      alternate: `${BASE_URL}/us/contact`,
      ogLocale: 'pt_PT',
    },
    faq: {
      title: 'FAQ, Nexugal | Perguntas frequentes sobre automação de processos',
      description:
        'Perguntas frequentes sobre automação de processos para empresas de qualquer dimensão. Serviços, prazos, como trabalhamos, custos, avaliação gratuita e suporte.',
      canonical: `${BASE_URL}/faq`,
      alternate: `${BASE_URL}/us/faq`,
      ogLocale: 'pt_PT',
    },
    privacy: {
      title: 'Política de Privacidade, Nexugal | Proteção de Dados e RGPD',
      description:
        'Política de Privacidade da Nexugal. Saiba como recolhemos, tratamos e protegemos os seus dados pessoais em conformidade com o RGPD.',
      canonical: `${BASE_URL}/privacidade`,
      alternate: `${BASE_URL}/us/privacy`,
      ogLocale: 'pt_PT',
    },
    // A app para restaurantes. Só o que a página diz: os cinco pontos e o preço,
    // que vem do translations.js.
    nexufood: {
      title: 'NexuFood, a app para restaurantes da Nexugal',
      description:
        `Traga os clientes até ao seu restaurante. E faça-os voltar. Menu digital com vídeos dos pratos, pedidos direto para a cozinha e reservas online. A partir de ${translations.pt.nexufood.preco.valor} + IVA/mês.`,
      canonical: `${BASE_URL}/nexufood`,
      alternate: `${BASE_URL}/us/nexufood`,
      ogLocale: 'pt_PT',
    },
    // A descrição é o primeiro parágrafo da página (translations.js)
    about: {
      title: 'Sobre, Nexugal | O nosso percurso',
      description: translations.pt.about.paragrafos[0],
      canonical: `${BASE_URL}/sobre`,
      alternate: `${BASE_URL}/us/about`,
      ogLocale: 'pt_PT',
    },
  },
  en: {
    home: {
      title: 'Nexugal',
      description: DESCRICAO.en,
      canonical: `${BASE_URL}/us`,
      alternate: `${BASE_URL}/`,
      ogLocale: 'en_US',
    },
    contact: {
      title: 'Contact, Nexugal | Get in Touch',
      description:
        'Get in touch with Nexugal. Fill out the form and our team will respond within one business day.',
      canonical: `${BASE_URL}/us/contact`,
      alternate: `${BASE_URL}/contacto`,
      ogLocale: 'en_US',
    },
    faq: {
      title: 'FAQ, Nexugal | Frequently asked questions about process automation',
      description:
        'Frequently asked questions about process automation for businesses of any size. Services, timelines, how we work, costs, free assessment and support.',
      canonical: `${BASE_URL}/us/faq`,
      alternate: `${BASE_URL}/faq`,
      ogLocale: 'en_US',
    },
    privacy: {
      title: 'Privacy Policy, Nexugal | Data Protection & GDPR',
      description:
        'Nexugal Privacy Policy. Learn how we collect, process and protect your personal data in compliance with GDPR.',
      canonical: `${BASE_URL}/us/privacy`,
      alternate: `${BASE_URL}/privacidade`,
      ogLocale: 'en_US',
    },
    nexufood: {
      title: 'NexuFood, the restaurant app by Nexugal',
      description:
        `Bring customers to your restaurant. And keep them coming back. Digital menu with videos of the dishes, orders straight to the kitchen and online reservations. From ${translations.en.nexufood.preco.valor} + VAT/month.`,
      canonical: `${BASE_URL}/us/nexufood`,
      alternate: `${BASE_URL}/nexufood`,
      ogLocale: 'en_US',
    },
    about: {
      title: 'About, Nexugal | Our journey',
      description: translations.en.about.paragrafos[0],
      canonical: `${BASE_URL}/us/about`,
      alternate: `${BASE_URL}/sobre`,
      ogLocale: 'en_US',
    },
  },
};

// Texto alternativo da imagem de partilha. A versão portuguesa está também
// escrita à mão no public/index.html (og:image:alt e twitter:image:alt).
const ALT_IMAGEM = {
  // Diz o que a imagem mostra (regra do Rui, 07/11/2026): desde 09/11, só o
  // logótipo.
  pt: 'Logótipo da Nexugal.',
  en: 'Nexugal logo.',
};

// Imagem de partilha (og:image, twitter:image): só o logótipo, grande, porque
// o WhatsApp a reduz a uma miniatura em que o slogan não se lê (e o slogan já
// aparece escrito ao lado dela, na descrição). Sem texto, serve às duas línguas.
// JPEG de 2400 por 1260. Uma imagem nova entra com nome novo, porque o WhatsApp
// e as redes guardam a antiga pelo endereço. Está também escrita à mão no
// public/index.html.
const IMAGEM = `${BASE_URL}/images/nexugal-partilha-5.jpg`;

// A página da NexuFood tem a sua imagem de partilha, com o logótipo dela. O
// mesmo formato da outra (JPEG de 2400 por 1260), porque o tipo e as medidas
// estão escritos uma vez só, no public/index.html, para todas as páginas.
const IMAGEM_NEXUFOOD = `${BASE_URL}/images/nexufood-partilha-1.jpg`;
const ALT_IMAGEM_NEXUFOOD = {
  pt: 'Logótipo da NexuFood.',
  en: 'NexuFood logo.',
};

/**
 * O que o cabeçalho de uma página diz: título, descrição, endereços, língua e
 * imagem de partilha. Usado pelo efeito do SEO, no browser, e pelo
 * scripts/pre-renderizar.js, que grava / e /us já preenchidas.
 */
export function cabecalhoDaPagina(lang = 'pt', page = 'home') {
  const l = seoData[lang] ? lang : 'pt';
  const data = seoData[l][page] || seoData[l].home;
  const nexufood = data === seoData[l].nexufood;
  return {
    titulo: data.title,
    descricao: data.description,
    canonical: data.canonical,
    alternate: data.alternate,
    htmlLang: l === 'pt' ? 'pt-PT' : 'en-US',
    ogLocale: data.ogLocale,
    ogLocaleAlternativo: l === 'pt' ? 'en_US' : 'pt_PT',
    imagem: nexufood ? IMAGEM_NEXUFOOD : IMAGEM,
    altImagem: nexufood ? ALT_IMAGEM_NEXUFOOD[l] : ALT_IMAGEM[l],
  };
}

// Onde a Nexugal trabalha: Portugal inteiro, e também empresas de fora do país.
// Para o Google e as ferramentas de IA, que leem estes dados. Na página já não
// está escrito em lado nenhum (CLAUDE.md, 7.44).
const AREA_SERVIDA = [{ '@type': 'Country', name: 'Portugal' }, 'Worldwide'];

// Schema.org JSON-LD — Organization
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Nexugal',
  url: BASE_URL,
  logo: `${BASE_URL}/icons/icon-512.png`,
  // A description entra no componente, na língua da página (DESCRICAO)
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Braga',
    addressCountry: 'PT',
  },
  areaServed: AREA_SERVIDA,
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'geral@nexugal.com',
    contactType: 'customer service',
    availableLanguage: ['Portuguese', 'English'],
  },
  founder: {
    '@type': 'Person',
    name: 'Rui Machado',
    sameAs: ['https://www.linkedin.com/in/rui-machado-8330812a9/'],
  },
  sameAs: [
    'https://www.linkedin.com/company/nexugal',
  ],
};

// Schema.org JSON-LD — WebSite (ativa sitelinks no Google)
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Nexugal',
  url: BASE_URL,
  inLanguage: ['pt-PT', 'en-US'],
  potentialAction: {
    '@type': 'SearchAction',
    target: `${BASE_URL}/?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
};

// Schema.org JSON-LD — LocalBusiness (SEO local)
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Nexugal',
  image: `${BASE_URL}/icons/icon-512.png`,
  url: BASE_URL,
  email: 'geral@nexugal.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Braga',
    addressRegion: 'Braga',
    addressCountry: 'PT',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 41.5518,
    longitude: -8.4229,
  },
  priceRange: '$$',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  // Desde 10/11/2026 o site diz onde a Nexugal trabalha, por decisão do Rui:
  // é da zona Norte e trabalha com empresas de todo o país e do estrangeiro
  // (CLAUDE.md, 7.40).
  areaServed: AREA_SERVIDA,
  serviceType: [
    'Desenvolvimento Web',
    'Soluções na Nuvem',
    'Consultoria em IA',
    'Análise de Dados',
    'Suporte e Manutenção',
  ],
};

// Schema.org JSON-LD — BreadcrumbList
function getBreadcrumbs(lang, page) {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: lang === 'pt' ? `${BASE_URL}/` : `${BASE_URL}/us`,
    },
  ];

  if (page === 'contact') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: lang === 'pt' ? 'Contacto' : 'Contact',
      item: lang === 'pt' ? `${BASE_URL}/contacto` : `${BASE_URL}/us/contact`,
    });
  }

  if (page === 'faq') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: 'FAQ',
      item: lang === 'pt' ? `${BASE_URL}/faq` : `${BASE_URL}/us/faq`,
    });
  }

  if (page === 'privacy') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: lang === 'pt' ? 'Privacidade' : 'Privacy',
      item: lang === 'pt' ? `${BASE_URL}/privacidade` : `${BASE_URL}/us/privacy`,
    });
  }

  if (page === 'nexufood') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: 'NexuFood',
      item: lang === 'pt' ? `${BASE_URL}/nexufood` : `${BASE_URL}/us/nexufood`,
    });
  }

  if (page === 'about') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: lang === 'pt' ? 'Sobre' : 'About',
      item: lang === 'pt' ? `${BASE_URL}/sobre` : `${BASE_URL}/us/about`,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  };
}

// Schema.org — Service (para página home)
const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Serviços Nexugal',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'Service',
        name: 'Desenvolvimento Web',
        description:
          'Aplicações web modernas, responsivas e de alto desempenho com as tecnologias mais recentes do mercado.',
        provider: { '@type': 'Organization', name: 'Nexugal' },
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'Service',
        name: 'Soluções na Nuvem',
        description:
          'Migração, gestão e otimização de infraestrutura em nuvem para máxima escalabilidade e disponibilidade.',
        provider: { '@type': 'Organization', name: 'Nexugal' },
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': 'Service',
        name: 'Consultoria em IA',
        description:
          'Integração de inteligência artificial e automação nos seus processos para aumentar a eficiência operacional.',
        provider: { '@type': 'Organization', name: 'Nexugal' },
      },
    },
    {
      '@type': 'ListItem',
      position: 4,
      item: {
        '@type': 'Service',
        name: 'Análise de Dados',
        description:
          'Transforme dados em decisões estratégicas com painéis inteligentes e relatórios personalizados.',
        provider: { '@type': 'Organization', name: 'Nexugal' },
      },
    },
    {
      '@type': 'ListItem',
      position: 5,
      item: {
        '@type': 'Service',
        name: 'Suporte e Manutenção',
        description:
          'Suporte técnico contínuo 24/7 e manutenção proativa para manter os seus sistemas sempre operacionais.',
        provider: { '@type': 'Organization', name: 'Nexugal' },
      },
    },
  ],
};

// Schema.org JSON-LD, FAQPage (rich results no Google)
//
// As perguntas vêm do translations.js, que é onde vive o texto do site. Já
// estiveram escritas aqui outra vez, à mão, e as duas cópias afastaram-se: o
// ecrã dizia uma coisa e o Google era informado de outra. Uma fonte só.
function getFaqSchema(lang) {
  const items = (translations[lang] || translations.pt).faq.items;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        // As respostas trazem destaques entre [ ] para a página; o Google
        // recebe o texto simples, sem as marcas.
        text: semDestaques(item.answer),
      },
    })),
  };
}

function SEO({ lang = 'pt', page = 'home' }) {
  const data = seoData[lang]?.[page] || seoData.pt.home;
  const altLang = lang === 'pt' ? 'en' : 'pt';

  // Compor todos os schemas JSON-LD
  const organizacao = { ...organizationSchema, description: DESCRICAO[lang] || DESCRICAO.pt };
  const schemas = [organizacao, websiteSchema, localBusinessSchema, getBreadcrumbs(lang, page)];
  if (page === 'home') {
    schemas.push(serviceSchema);
  }
  if (page === 'faq') {
    schemas.push(getFaqSchema(lang));
  }

  // A versão portuguesa de cada página é a de omissão (x-default). Apontava
  // sempre para a página inicial, mesmo na FAQ, e o Google só aceita o x-default
  // se a página para onde aponta também apontar de volta.
  const versaoPortuguesa = lang === 'pt' ? data.canonical : data.alternate;

  // Efeito direto no DOM. Não depende da biblioteca, que só escreve quando o
  // browser desenha o ecrã seguinte (num separador escondido, nunca). Reescreve
  // as etiquetas que já vêm no public/index.html e cria o canonical.
  React.useEffect(() => {
    const cabecalho = cabecalhoDaPagina(lang, page);
    document.title = cabecalho.titulo;
    document.documentElement.lang = cabecalho.htmlLang;

    const setMeta = (attr, attrValue, content) => {
      let el = document.querySelector(`meta[${attr}="${attrValue}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const setLink = (rel, href) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    setMeta('name', 'description', cabecalho.descricao);
    setLink('canonical', cabecalho.canonical);
    setMeta('property', 'og:title', cabecalho.titulo);
    setMeta('property', 'og:description', cabecalho.descricao);
    setMeta('property', 'og:url', cabecalho.canonical);
    setMeta('property', 'og:locale', cabecalho.ogLocale);
    setMeta('property', 'og:locale:alternate', cabecalho.ogLocaleAlternativo);
    setMeta('property', 'og:image', cabecalho.imagem);
    setMeta('property', 'og:image:secure_url', cabecalho.imagem);
    setMeta('property', 'og:image:alt', cabecalho.altImagem);
    setMeta('name', 'twitter:title', cabecalho.titulo);
    setMeta('name', 'twitter:description', cabecalho.descricao);
    setMeta('name', 'twitter:image', cabecalho.imagem);
    setMeta('name', 'twitter:image:alt', cabecalho.altImagem);
  }, [lang, page]);

  // A biblioteca fica só com o que não existe no public/index.html. Tudo o que
  // lá existe (título, descrição, og:, twitter:, robots) é do efeito acima: se
  // a biblioteca também o escrevesse, ficava repetido.
  return (
    <Helmet>
      {/* Hreflang */}
      <link rel="alternate" hreflang={lang} href={data.canonical} />
      <link rel="alternate" hreflang={altLang} href={data.alternate} />
      <link rel="alternate" hreflang="x-default" href={versaoPortuguesa} />

      {/* JSON-LD Structured Data */}
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}

export default SEO;
