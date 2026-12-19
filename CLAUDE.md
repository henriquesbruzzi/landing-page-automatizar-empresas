# NEXUGAL — site da empresa

Contexto permanente para qualquer sessão de Claude Code / Cowork neste repo.
Lê isto antes de tocar em ficheiros.

---

## 1. Quem é quem

- **Rui** — sócio. Trata do **frontend**. Não programa: dirige, decide e aprova.
  Explica-lhe as coisas em português de Portugal, curto e direto, sem jargão desnecessário.
- **Henrique (`henriquesbruzzi`)** — sócio. Trata do **backend** e é o dono do repo no GitHub.

**Regra:** a pasta `backend/` é dele. Não alterar nada lá dentro sem o Rui pedir
explicitamente. Se um problema do frontend só se resolver mexendo no backend,
dizer ao Rui em vez de avançar — ele fala com o Henrique.

---

## 2. O que é este repo

Monorepo com as duas metades do site:

```
frontend/    React (Create React App 5 + Tailwind + react-router 7), PT/EN
backend/     FastAPI (Python) — main.py, ~331 linhas
vercel.json  na raiz: manda a Vercel construir SÓ o frontend
```

### Frontend (`frontend/`)

Estado a 17/12/2026, no `main`. O que cada peça faz, e porquê, está na secção 7.

- `src/components/`
  - **A página inicial, por ordem (desde 17/12, 7.48):** `Header` (menu fixo),
    `Topo`, `Restaurantes`, `OutrosServicos`, `Integracoes` (a tira das
    ferramentas), `Process` ("Como trabalhamos"), `PerguntasFrequentes`,
    `CallToAction` (convite final) e `Footer`; por cima, `CookieBanner` e
    `BotaoContactoFlutuante`. A `Fotografia` mostra uma fotografia em várias
    larguras
  - **Sem uso desde 17/12, à espera do OK do Rui para saírem (7.48):** `Hero` (o
    topo antigo), `EsquemaIntegracoes` (o desenho dele), `Exemplos`,
    `VisuaisExemplos` (os quatro desenhos dos exemplos) e `VideoNexugal`
  - `ContactPage`, `FAQPage`, `Dropdown` (lista de escolha do formulário de
    contacto). O `About`, o "quem somos" da página do Sobre, saiu a 02/10 (7.18)
  - `NexuFood` (as peças da NexuFood, a app para restaurantes: o logótipo, a
    moldura do telemóvel, a etiqueta "Novo" e o botão vermelho; desde 04/12, 7.42)
  - `SEO` (título, descrição, canonical e JSON-LD de cada página), `Entrada`
    (invólucro que hoje não anima nada, ver 7.4)
  - `VideoDoPrato` (o vídeo do prato, da página da NexuFood e dos designs em
    teste, desde 19/12, 7.49)
- `src/designs/`: **os quatro designs da página inicial em teste** (7.49) e **os
  três exemplos da mistura deles** (7.50), desde 19/12. Só existe no ramo
  `rui/quatro-designs`
- `src/pages/`: `PrivacyPolicyPage`, `AdminLoginPage`, `AdminLeadsPage`.
  Desde 21/09 (no ramo `rui/velocidade`) a política de privacidade e as duas do
  admin vêm em ficheiros à parte, só quando são abertas (7.11). A `SobrePage`
  saiu a 02/10 (7.18) e voltou a 16/12, com texto novo (7.46). A `NexuFoodPage` (a página da NexuFood, desde 04/12,
  7.42) vai no ficheiro principal, porque vem já desenhada no HTML
- `src/hooks/`: `useTypewriter` (o título do hero antigo a escrever-se; sem uso
  desde 17/12, 7.48),
  `usePrefersReducedMotion`, `useAncoraAoChegar` (quem chega com `/#faq` cai
  na secção, 7.18), `useSobreAntigo` (quem chega com `/#sobre` vai para a página
  do Sobre, 7.46), `useAncora` (no menu e no rodapé, faz as ligações às
  secções levarem à página inicial quando se está noutra página, 7.42),
  `useRevealOnScroll` (sem uso, ver 7.4)
- `src/utils/`: `avisoCookies.js` (liga o aviso de cookies ao botão flutuante),
  `menuTelemovel.js` (diz ao aviso de cookies que saia do ecrã enquanto o menu
  de telemóvel está aberto; desde 18/10, 7.30),
  `entrada.js` (a entrada animada que o hero usava; sem uso desde 21/09, 7.11),
  `destaques.js` (o texto entre `[ ]` a azul e a negrito, e o mesmo texto sem as
  marcas para o Google; desde 03/10, 7.24), `contraste.test.js` (teste de
  contraste, ver 7.5)
- `src/fonts/`: as três letras do site (Inter, Space Grotesk, Orbitron), desde
  21/09 alojadas no próprio site e declaradas no `index.css` (7.11)
- `src/i18n/translations.js`: **quase todo o texto do site em PT e EN vive aqui**.
  Para mudar palavras no site, é quase sempre este ficheiro, não os componentes.
  As exceções estão em 7.4.
- `public/`: as fotografias da página inicial em `images/inicio/` (desde 17/12,
  7.48), imagens (`images/nexugal-partilha-2.png` a imagem das
  pré-visualizações do WhatsApp e das redes, desde 18/09, 7.10), ícones, `logos/`
  (tira de ferramentas), sitemap.xml, robots.txt. A `images/foto principal.png`
  (o hero antigo, 5 MB) foi apagada a 18/09 (7.8). **No ramo `rui/velocidade`
  (21/09, 7.11)** as imagens passaram ao tamanho a que aparecem, com nomes novos:
  o N do hero é `images/nexugal-n-132.png` (era `nexugal-n.png`, 1001 px e 464 KB),
  a fotografia do Sobre `images/rui-240.jpg` (apagada a 02/10 com a página, 7.18),
  o ícone do site `icons/favicon-48.png`,
  `icons/apple-touch-icon.png`, `icons/icon-192.png` e `icons/icon-512.png` (era um
  só `favicon.png` de 623 KB), as bandeiras `icons/portugal-120.png` e
  `icons/united-states-120.png`; e saiu o vídeo `videos/landingpage.mp4`, que
  estava por trás do contacto e da FAQ
- `tailwind.config.js`: cores e tipografia. As cores estão repetidas em
  `src/index.css` (ver 7.1)

Rotas: `/`, `/sobre`, `/contacto`, `/faq`, `/privacidade`, `/nexufood`; em inglês
`/us`, `/us/about`, `/us/contact`, `/us/faq`, `/us/privacy`, `/us/nexufood`; e `/admin/login`,
`/admin/leads`. A `/nexufood` é a página da NexuFood, a app para restaurantes
da Nexugal (desde 04/12, 7.42).
O `/sobre` e o `/us/about` voltaram a ser páginas a 16/12 (7.46); entre 02/10 e
essa data levavam à secção `#sobre` da página inicial (7.18).

**Desde 07/11 (7.32), `/`, `/us`, `/faq` e `/us/faq` chegam já desenhadas no
HTML**, geradas no fim do `npm run build` por `frontend/scripts/pre-renderizar.js`.
As outras rotas recebem o `build/app.html`, com o `#root` vazio, como antes.
**Desde 04/12 (7.42), também a `/nexufood` e a `/us/nexufood`, e desde 16/12
(7.46) a `/sobre` e a `/us/about`.**

### Backend (`backend/`)

FastAPI + Postgres (SQLite em local). Endpoints:

| Método | Rota               | Para quê                                  |
|--------|--------------------|-------------------------------------------|
| POST   | `/api/leads`       | recebe o formulário de contacto (público) |
| GET    | `/api/leads`       | lista os leads (exige token JWT)          |
| POST   | `/api/auth/login`  | login do admin, devolve o JWT             |
| GET    | `/api/health`      | verificação de vida                       |

---

## 3. Onde corre cada coisa

```
Visitante → nexusgal-laddingpage.vercel.app   ← Vercel constrói e serve o React
              │ submete o formulário
              ▼ POST /api/leads
           Railway (FastAPI)  →  Postgres do Railway
```

O endereço público é www.nexugal.com, servido por este mesmo projeto da Vercel.

**A ligação entre as duas metades é uma única variável de ambiente na Vercel:
`REACT_APP_API_URL`.** Se estiver errada ou em falta, o frontend cai no valor
por omissão `http://localhost:8000` — o formulário parece funcionar no site e
não grava lead nenhum. É a primeira coisa a verificar se os contactos deixarem
de chegar.

**Desde 09/11/2026 o formulário não passa por aqui** (7.36): grava numa folha do
Google Sheets. O `REACT_APP_API_URL` só serve o admin, enquanto o backend estiver
em baixo. O diagrama de cima é o caminho antigo, guardado no ramo
`rui/formulario-railway`.

---

## 4. Como se trabalha aqui (fluxo acordado)

1. `git pull` antes de começar, sempre. **Mesmo quando a pasta parece estar em
   dia:** a 24/09 não se fez, e repetiu-se trabalho que o Henrique já tinha
   feito (7.13).
2. Nunca commitar direto no `main`. Ramo próprio: `rui/<assunto>`.
   **Desde 25/09 o `main` é o ramo de onde tudo sai** (7.15): é o que está
   publicado, e é dele que se faz o ramo novo. Antes disso o `main` esteve meses
   atrás do site, e havia três ramos por juntar.
3. O Claude altera os ficheiros e **verifica que o build passa** antes de dar
   por concluído: `cd frontend && npm install && npm run build`. A Vercel
   constrói com `CI=true`, que trata os avisos como erros: testar também assim
   (comandos em 7.5).
4. **O Claude faz o commit e o push do ramo** (`git push -u origin rui/<assunto>`).
   Não mandar o Rui publicar pelo GitHub Desktop — ele já tem o ramo no GitHub
   sem fazer nada. **Publicar no site real é outro passo, e pede sempre
   confirmação expressa do Rui.** Hoje faz-se à mão (ver secção 6). Se a Vercel
   voltar a publicar sozinha a partir de um ramo, o push para esse ramo passa a
   ser publicar, e pede a mesma confirmação. Como saber, na secção 6.
5. O Rui vê o resultado localmente, no `npm start` (ver abaixo), ou pela
   pré-visualização da Vercel do ponto 6. **O GitHub não dá link de
   pré-visualização por ramo**, porque a Vercel não está ligada a ele (secção 6).
6. **Quem junta ao `main`, e quando.** Regra do Rui, de 25/09/2026, e depende do
   que a mudança muda:
   - **Mudança que um visitante não vê:** documentação, correções internas,
     arrumação de código, testes, configuração de build. **O Claude abre o Pull
     Request e faz o merge sozinho**, sem esperar por ninguém.
   - **Mudança que se vê:** textos, desenho, páginas novas, o formulário.
     **Antes do merge**, o Claude faz uma pré-visualização com `vercel` (sem o
     `--prod`), manda o link ao Rui e **espera pelo OK dele**.

   **Na dúvida, é das que se veem.** Uma mudança de uma classe de CSS num
   componente conta como visível; apagar código que ninguém importa, não.
   O merge faz-se com **commit de merge, nunca com squash**, para o Henrique ver
   o histórico.
7. **Publicar no site real é sempre um passo à parte**, com `vercel --prod` a
   partir do `main`, e pede sempre confirmação expressa do Rui (secção 6).

O GitHub CLI (`gh`) está instalado desde 25/09/2026, com sessão iniciada na conta
do Rui, e é com ele que o Claude abre e junta os Pull Requests. Se um dia disser
que não há sessão: `gh auth login --web`, que dá um código para o Rui pôr em
github.com/login/device.

Para ver o site localmente: `cd frontend && npm install && npm start`
(precisa de Node.js instalado; abre em http://localhost:3000).

**No PowerShell que vem com o Windows (5.1) o `&&` não funciona.** Lá, os
comandos vão um por linha. Ver 7.5.

---

## 5. Armadilhas deste repo — parece errado e não é (ou é mesmo)

- **`frontend/vercel.json` está morto.** Quem manda é o `vercel.json` da raiz.
  Editar o de dentro não faz nada. Não vale a pena tentar.
- **O chatbot foi apagado a 25/09/2026** (`a5157f5`, 7.15). A regra antiga desta
  secção dizia para não o apagar; **deixou de valer**, por decisão do Rui. Saiu a
  pasta `src/chatbot/` inteira, com os treze ficheiros, e os blocos `chatbot:` do
  `translations.js` em PT e EN. Não é preciso voltar a confirmar que o widget
  está fora do site, nem a procurar `simulateAIResponse` ou `ChatWidget` no
  build: já não existem no repositório. Com o código foi-se a afirmação falsa dos
  "10+ anos de experiência e 200+ projetos entregues", que estava lá escrita à
  mão e que nenhum visitante chegou a ver. **Se um dia voltar a haver widget de
  chat, escreve-se de novo**: o antigo está no histórico do git, mas era um
  simulador com respostas fixas, não servia para nada a sério.
- **SEO dinâmico corrigido em `src/components/SEO.js`.** Corrigido a 13/09/2026.
  O `react-helmet-async` foi ajustado para a versão `1.3.0` (estável com React 18) e o componente `SEO.js` foi equipado com um efeito de sincronização DOM para garantir que os títulos, descrições, links canonical, hreflang e Open Graph sejam aplicados de forma fiável em todas as rotas (`/`, `/contacto`, `/faq`, `/sobre`, `/privacidade` e equivalentes em `/us`).
- **O ponto de cima foi completado a 16/09/2026** (`18a2135`). Até aí ficavam
  etiquetas repetidas e `hreflang` contraditórios: as fixas do
  `public/index.html` conviviam com as que a biblioteca escrevia. Agora cada
  etiqueta tem um só sítio que a escreve, explicado no topo do `SEO.js`.
  Verificado nas dez páginas. A "falha intermitente" de 14/09 não era do site: a
  biblioteca só escreve quando o browser desenha o ecrã, e o painel de
  pré-visualização do Claude escondido não desenha (7.4). Detalhe em 7.2, ponto 5.
- **O site é 100% renderizado no browser.** Quem abrir sem JavaScript vê página
  em branco. Mau para SEO / pré-visualização de subpáginas no WhatsApp sem JS (Caminho 2 — pré-renderização no servidor pendente para quando a estrutura final do site estiver concluída).
  O que seria preciso para as pré-visualizações por página está em 7.2, ponto 11.
- **`backend/main.py` tem valores por omissão perigosos**
  (`ADMIN_PASSWORD="admin123"`, `JWT_SECRET="change-this-in-production"`,
  `allow_origins=["*"]`). É território do Henrique — reportar, não corrigir.
- **Há mais armadilhas, do trabalho de setembro de 2026, em 7.4.**

---

## 6. Estado da infraestrutura

- **Vercel:** projeto `nexusgal-laddingpage`. Já mudou várias vezes, por isso
  vai por ordem:
  - Até 30/08/2026 estava ligada ao GitHub e publicava sozinha a cada push para
    o ramo `rui/frontend`.
  - A 02/09/2026 o projeto apareceu **desligado do GitHub** ("This Project is
    not connected to a Git repository"). Desde então o site publica-se **à
    mão**, com a ferramenta da Vercel, a partir da pasta do repositório no
    computador de quem publica: `vercel --prod`. A Vercel constrói com
    `CI=true`, e com isso os avisos do build contam como erros.
  - A 06/09/2026 o ramo `rui/frontend` foi **apagado** do GitHub, a pedido do
    Rui, com `rui/formulario-contacto`, `rui/email-rotulo-origem` e
    `rui/scraper-fix`. O trabalho do scraper que não estava no `main` ficou
    guardado na etiqueta `arquivo/scraper-fix`. Ficou o recado para o Henrique:
    quando voltar a ligar a Vercel ao GitHub, pôr o ramo de produção em `main`.
  - A 14/09/2026 o nexugal.com mostra o ramo `rui/site-branco` (ver 7.0), numa
    publicação feita a partir de uma pasta local: o site traz uma alteração do
    Henrique que só foi commitada às 19h23 de 13/09, e uma cópia da página em
    cache já a mostrava às 19h22.
  - **Por confirmar com o Henrique:** se a Vercel voltou a estar ligada ao
    GitHub, e com que ramo de produção. Há dois indícios de que não. O `4e00f5f`
    chegou ao GitHub depois da publicação de 13/09, e o site continuou a indicar
    o `d3f292e`. E a 14/09, depois do push do `e2abf3e` (o commit que instalou a
    secção 7), o site ficou cinco minutos seguidos no mesmo ficheiro e no mesmo
    commit. Se estivesse ligada com produção no `rui/site-branco`, esses pushes
    tinham publicado. Até haver confirmação, não assumir nada: publicar
    é um passo à parte, e depois de cada push para o `rui/site-branco` ver se o
    site mudou de commit (como, logo abaixo). Se mudar, a Vercel está a publicar
    a cada push, e a partir daí o push para esse ramo pede confirmação expressa
    do Rui.
  - **A 18/09/2026 o Rui publicou à mão o `2af828b`** (o fim do lote de 18/09,
    7.9). Durante os 6 minutos a seguir ao push desse commit o site continuou
    no `d3f292e`; mais tarde o site passou a indicar `2af828b`
    (`main.8c01c5da.js`), e a imagem de partilha servida traz `Last-Modified`
    de 18/09 às 18h09 GMT (19h09 em Lisboa). O Rui disse "publico eu". Desde
    então o site público mostra tudo até ao `2af828b`; o que vier depois não
    está publicado até ele publicar outra vez.
  - **Visto a 21/09/2026: o site serve o `04e4f0a`** (`main.21018ade.js`, o
    último commit do `rui/site-branco`, com `nexugal-partilha-2.png`), com
    `Last-Modified` do HTML de 18/09 às 18h33 GMT (19h33 em Lisboa). Houve,
    portanto, uma segunda publicação na noite de 18/09, já com a imagem de
    partilha de 7.10. O trabalho de 21/09 (ramo `rui/velocidade`, 7.11) **não
    está publicado**.
  - **A 22/09/2026, às 00h36 (Lisboa), o Rui publicou o `rui/velocidade`**
    (`77cbc5b`, 7.11) com `vercel --prod` na pasta principal: deployment
    `dpl_69aSnq8BqaLMBNyHZjBpccgJNnNQ`, "Aliased https://www.nexugal.com". Desde
    então **o site público serve o `rui/velocidade`** (`main.d629c167.js`, com
    `VERCEL_GIT_COMMIT_REF: "rui/velocidade"`). **O `rui/site-branco` ficou no
    `04e4f0a`: publicar a partir dele tira do site o trabalho de 21/09.** Juntar os
    dois ramos ficou por fazer (7.11).
  - **A 24/09/2026 o Rui publicou o `rui/formulario-erros`** (`aa99001`, 7.12),
    outra vez com `vercel --prod` na pasta principal. Desde então **o site público
    serve o `rui/formulario-erros`** (`main.69c904a1.js`, com
    `VERCEL_GIT_COMMIT_REF: "rui/formulario-erros"`). Esse ramo saiu do
    `rui/velocidade` no `dd8315c`, por isso leva também todo o trabalho de 21/09.
    **Ficam três ramos por juntar** (`rui/site-branco`, `rui/velocidade` e este),
    e o `main` continua atrás de todos.
    Duas coisas que se repetiram, e são de esperar: a primeira tentativa deu
    "Error: Not authorized" e a segunda, igual, passou; e a publicação tem de ser
    feita na pasta do repositório. À primeira o comando correu em `C:\Users\ruipe`
    e a Vercel perguntou se era mesmo para publicar a pasta pessoal ("You are
    deploying your home directory"). A resposta é não.
  - **A 25/09/2026 o Rui publicou outra vez o `rui/formulario-erros`**
    (`32ca5f3`, 7.14), com `vercel --prod` na pasta principal. O site passou a
    servir o `main.1405c675.js`, com `VERCEL_GIT_COMMIT_REF:
    "rui/formulario-erros"` e `REACT_APP_VERCEL_GIT_COMMIT_SHA` a acabar em
    `32ca5f3`. Repetiu-se o "Error: Not authorized" à primeira e passou à segunda,
    com tudo do lado dele em ordem: o `vercel whoami` devolveu `nexugalgeral-6777`
    e o `.vercel/project.json` traz o `nexusgal-laddingpage` na equipa NEXUGAL.
    **Se voltar a acontecer, a resposta é repetir o comando**, não andar à procura
    de culpa na conta nem no âmbito.
  - **Decisão do Rui, a 25/09: a Vercel não se liga ao GitHub.** A publicação
    continua a ser feita à mão, com `vercel --prod` na pasta principal, e um push
    não publica nada. Não voltar a propor o `vercel git connect`.
  - **A 25/09/2026, ao fim do dia, publicou-se a partir do `main`**, pela
    primeira vez desde agosto, e **foi o Claude a correr o `vercel --prod`**, com
    autorização expressa do Rui. O site serve o `main.7609a02e.js`, com
    `VERCEL_GIT_COMMIT_REF: "main"` e o commit `4a7f7c2`, que é o merge do
    `rui/formulario-erros` (7.16). Repetiu-se o "Error: Not authorized" à
    primeira e passou à segunda, pela quarta vez seguida. **Daqui para a frente
    publica-se sempre do `main`.**
  - **A 03/10/2026, à 01h06 (Lisboa), o Claude publicou o `main` com o PR #5**
    (o merge `3f72b90`), com `npx vercel --prod --yes`, autorizado pelo Rui:
    deployment `dpl_6divH1aUFyft3uUhA1xEFUdJBm5t`. O site serve o
    `main.ed01edb8.js`, com `VERCEL_GIT_COMMIT_REF: "main"` e o commit `3f72b90`.
    **Passou à primeira**, sem o "Error: Not authorized". Verificação em 7.26.
  - **A 06/10/2026, à 01h04 (Lisboa), o Claude publicou o `main` com o PR #8**
    (o merge `eb3c717`), com `npx vercel --prod --yes`, autorizado pelo Rui:
    deployment `dpl_3y6yKm7ZuvMxGaeyRKT7eUEhvwb1`, em
    `https://nexusgal-laddingpage-e5k6y98gb-nexugal.vercel.app`. O site serve o
    `main.53ae3c6f.js`, com `VERCEL_GIT_COMMIT_REF: "main"` e o commit `eb3c717`.
    **Passou à primeira**, sem o "Error: Not authorized". Verificação em 7.27.
    A publicação anterior era a `dpl_6divH1aUFyft3uUhA1xEFUdJBm5t` (a de 03/10,
    em `https://nexusgal-laddingpage-nzh4ll18a-nexugal.vercel.app`). Para voltar
    a ela, na pasta principal:
    `npx vercel rollback dpl_6divH1aUFyft3uUhA1xEFUdJBm5t --yes`.
  - **A 17/10/2026, cerca das 14h52 (Lisboa), o Claude publicou o `main` com o
    PR #10** (o merge `672b4ea`: slogan, título do hero e o vídeo, 7.28), com
    `npx vercel --prod --yes`, autorizado pelo Rui: deployment
    `dpl_F4UNtxqoXeyuhayxn8JA7hSdAufq`, em
    `https://nexusgal-laddingpage-167clq34w-nexugal.vercel.app`. O site serve o
    `main.02d399fd.js`, com `VERCEL_GIT_COMMIT_REF: "main"` e o commit
    `672b4ea`. **Passou à primeira**, sem o "Error: Not authorized".
    Verificado no nexugal.com, em `/` e `/us`, no computador e no telemóvel: os
    textos novos no ecrã, no `<title>`, na meta description, nas etiquetas
    Open Graph e Twitter e no `manifest.json`; o vídeo com a capa certa em cada
    língua, os controlos, a pausa grande e a vista grande; e os dois MP4 a
    responder `206 Partial Content` a um pedido do meio do ficheiro (é o que
    deixa saltar na barra de tempo).
    **A Vercel CLI (59.11.2) respondeu desta vez em JSON**, e uma das sugestões
    do fim era "Promote to production", o que dava a entender que não tinha
    publicado. Tinha: confirma-se com `npx vercel inspect <endereço>`, que tem
    de dizer `target production` e ter o www.nexugal.com nos `Aliases`.
    A publicação anterior era a `dpl_3y6yKm7ZuvMxGaeyRKT7eUEhvwb1` (a de 06/10,
    em `https://nexusgal-laddingpage-e5k6y98gb-nexugal.vercel.app`). Para voltar
    a ela, na pasta principal:
    `npx vercel rollback dpl_3y6yKm7ZuvMxGaeyRKT7eUEhvwb1 --yes`.
  - **A 17/10/2026, cerca das 21h10 (Lisboa), o Claude publicou o `main` com o
    PR #12** (o merge `829d279`: a versão 3:2 do vídeo, 7.28), com
    `npx vercel --prod --yes`, autorizado pelo Rui: deployment
    `dpl_H25CkvAiKBas5ekkgkW1qcedgTK3`, em
    `https://nexusgal-laddingpage-lucc04aw2-nexugal.vercel.app`. O site serve o
    `main.58c80760.js`, com `VERCEL_GIT_COMMIT_REF: "main"` e o commit
    `829d279`. **Passou à primeira**, sem o "Error: Not authorized"
    (confirmado com `npx vercel inspect`: `target production` e o
    www.nexugal.com nos `Aliases`). Verificado no nexugal.com, em `/` e `/us`:
    no computador (1280px) a 3:2 com 474 × 316, a capa 3:2 de cada língua,
    volume a 25%, salto para o meio, pausa grande a 30% da altura e vista
    grande com 1080 × 720; no telemóvel (375px) a vertical de sempre, com
    240 × 427; no tablet ao alto (768px) a 3:2 com a largura da coluna,
    688 × 459. Os quatro ficheiros 3:2 abrem, são iguais aos locais, e os
    vídeos respondem `206 Partial Content` a um pedido do meio.
    A publicação anterior era a `dpl_F4UNtxqoXeyuhayxn8JA7hSdAufq` (a das 14h52
    do mesmo dia, em
    `https://nexusgal-laddingpage-167clq34w-nexugal.vercel.app`). Para voltar
    a ela, na pasta principal:
    `npx vercel rollback dpl_F4UNtxqoXeyuhayxn8JA7hSdAufq --yes`.
  - **A 18/10/2026, cerca das 11h34 (Lisboa), o Claude publicou o `main` com
    os PR #14, #15 e #16** (o merge `5a2c74d`: o menu de telemóvel até 1023px,
    7.29; o aviso de cookies a sair do ecrã com o menu aberto, 7.30; e o aviso
    mais baixo no tablet, 7.31), com `npx vercel --prod --yes`, autorizado pelo
    Rui: deployment `dpl_8NY2noNxGAQgXPaWcF1AsBoiCDLh`, em
    `https://nexusgal-laddingpage-1vp2bzi59-nexugal.vercel.app`. O site serve o
    `main.a4198c0e.js`, com `VERCEL_GIT_COMMIT_REF: "main"` e o commit
    `5a2c74d`. **Passou à primeira**, sem o "Error: Not authorized"
    (confirmado com `npx vercel inspect`: `target production` e o
    www.nexugal.com e o nexugal.com nos `Aliases`). Antes de publicar: a pasta
    principal no `main`, atualizada com `git pull` e sem alterações por gravar
    (só a pasta `.claude/`, que não está no git), e o build com `CI=true` a
    passar. Verificado no nexugal.com, em `/` e `/us`, a 786 × 801 e a
    964 × 800: o botão ☰ no lugar do menu de cima; o aviso de cookies com os
    botões ao lado do texto, um por cima do outro, com 222 px (PT) e 197 px
    (EN) a 786 e 172 px a 964; com o menu aberto o aviso sai do ecrã e os seis
    itens respondem ao toque, e ao fechar o aviso volta; sem scroll para o lado
    nem erros na consola. O vídeo continua a funcionar: a 3:2 de cada língua
    toca com volume a 25%, e os quatro MP4 e as duas capas 3:2 respondem
    `206 Partial Content` a um pedido do meio. (O browser do painel tinha a
    resposta ao aviso guardada de outra vez; apagou-se para o testar e repôs-se
    no fim, sem carregar em nenhum botão do aviso.)
    A publicação anterior era a `dpl_H25CkvAiKBas5ekkgkW1qcedgTK3` (a de 17/10
    às 21h10, em
    `https://nexusgal-laddingpage-lucc04aw2-nexugal.vercel.app`). Para voltar
    a ela, na pasta principal:
    `npx vercel rollback dpl_H25CkvAiKBas5ekkgkW1qcedgTK3 --yes`.
  - **A 07/11/2026, cerca das 23h07 (Lisboa), o Claude publicou o `main` com o
    PR #18** (o merge `6b5b28c`: o HTML já desenhado em `/`, `/us`, `/faq` e
    `/us/faq`, 7.32), com `npx vercel --prod --yes`, autorizado pelo Rui:
    deployment `dpl_AZXiTgdqu3rfgK4i1KuwuyZPU68K`, em
    `https://nexusgal-laddingpage-9brsutxbk-nexugal.vercel.app`. O site serve o
    `main.30e3441c.js`. **Passou à primeira**, sem o "Error: Not authorized"
    (confirmado com `npx vercel inspect`: `target production` e o
    www.nexugal.com e o nexugal.com nos `Aliases`). **Nos registos do build da
    Vercel aparecem as quatro linhas `pre-renderizar:`**: o script corre no
    Linux deles. O `npm` de lá avisa que não correu o `postinstall` do esbuild
    (e de dois pacotes do `core-js`); não faz falta, o esbuild encontra o
    binário do Linux sem ele. Verificado no site em 7.32. A publicação
    anterior era a `dpl_8NY2noNxGAQgXPaWcF1AsBoiCDLh` (a de 18/10, em
    `https://nexusgal-laddingpage-1vp2bzi59-nexugal.vercel.app`). Para voltar
    a ela, na pasta principal:
    `npx vercel rollback dpl_8NY2noNxGAQgXPaWcF1AsBoiCDLh --yes`.
  - **A 08/11/2026 o Claude publicou o `main` com o PR #20** (o merge
    `2dd55e9`: a imagem de partilha nítida, 7.33), com `npx vercel --prod
    --yes`, autorizado pelo Rui: deployment `dpl_7mAF5LCJkcDXcCuyAGjSwPEPKm6S`,
    em `https://nexusgal-laddingpage-fo87n5w4l-nexugal.vercel.app`. O site
    serve o `main.4e7168e6.js`. **Passou à primeira** (confirmado com
    `npx vercel inspect`: `target production` e o www.nexugal.com e o
    nexugal.com nos `Aliases`). A publicação anterior era a
    `dpl_AZXiTgdqu3rfgK4i1KuwuyZPU68K` (a de 07/11). Para voltar a ela, na
    pasta principal: `npx vercel rollback dpl_AZXiTgdqu3rfgK4i1KuwuyZPU68K --yes`.
  - **A 09/11/2026 o Claude publicou o `main` com o PR #22** (o merge
    `d4b1dcd`: a imagem de partilha só com o logótipo, 7.34), com `npx vercel
    --prod --yes`, autorizado pelo Rui: deployment
    `dpl_Feh2QbGHfNszWmMifC4c5cwCaJRH`, em
    `https://nexusgal-laddingpage-iyps6sra1-nexugal.vercel.app`. O site serve o
    `main.407ff890.js`. O "Not authorized" voltou à primeira e passou à segunda
    (confirmado com `npx vercel inspect`: `target production` e o
    www.nexugal.com e o nexugal.com nos `Aliases`). A publicação anterior era a
    `dpl_7mAF5LCJkcDXcCuyAGjSwPEPKm6S` (a de 08/11). Para voltar a ela, na
    pasta principal: `npx vercel rollback dpl_7mAF5LCJkcDXcCuyAGjSwPEPKm6S --yes`.
  - **A 09/11/2026, mais tarde, o Claude publicou o `main` com o PR #24** (o
    merge `c30d520`: o aviso do formulário com o email, 7.35), com `npx vercel
    --prod --yes`, autorizado pelo Rui: deployment
    `dpl_JKe239J7sbKxasjXMdsvjj9uhs8a`, em
    `https://nexusgal-laddingpage-49sidhmxe-nexugal.vercel.app`. O site serve o
    `main.2b674184.js`. O "Not authorized" voltou à primeira e passou à segunda
    (confirmado com `npx vercel inspect`: `target production` e o
    www.nexugal.com e o nexugal.com nos `Aliases`). A publicação anterior era a
    `dpl_Feh2QbGHfNszWmMifC4c5cwCaJRH` (a do PR #22, no mesmo dia). Para voltar
    a ela, na pasta principal: `npx vercel rollback dpl_Feh2QbGHfNszWmMifC4c5cwCaJRH --yes`.
  - **A 09/11/2026, à tarde, o Claude publicou o `main` com o PR #26** (o merge
    `3a500cd`: os contactos numa folha do Google Sheets, 7.36), com `npx vercel
    --prod --yes`, autorizado pelo Rui: deployment
    `dpl_4CRuscgz1pWW84DV4mfu2ihpE4c2`, em
    `https://nexusgal-laddingpage-9riua6sk2-nexugal.vercel.app`. O site serve o
    `main.b778eb53.js`. **Passou à primeira** (confirmado com `npx vercel
    inspect`: `target production` e o www.nexugal.com e o nexugal.com nos
    `Aliases`). A publicação anterior era a `dpl_JKe239J7sbKxasjXMdsvjj9uhs8a` (a
    do PR #24). Para voltar a ela, na pasta principal:
    `npx vercel rollback dpl_JKe239J7sbKxasjXMdsvjj9uhs8a --yes`.
  - **A 09/11/2026, ao fim do dia, o Claude publicou o `main` com o PR #29** (o
    merge `1e00af5`: as bibliotecas atualizadas, 7.37), com `npx vercel --prod
    --yes`, autorizado pelo Rui: deployment
    `dpl_GFe7AX6Mhp8YyqYaTpQZCr8NxzVM`, em
    `https://nexusgal-laddingpage-kbqgzlatt-nexugal.vercel.app`. O site serve o
    `main.dfb0d45a.js`. **Passou à primeira** (confirmado com `npx vercel
    inspect`: `target production` e o www.nexugal.com e o nexugal.com nos
    `Aliases`). Antes de publicar, `npm ci` e build com `CI=true`. A publicação
    anterior era a `dpl_4CRuscgz1pWW84DV4mfu2ihpE4c2` (a do PR #26). Para voltar
    a ela, na pasta principal:
    `npx vercel rollback dpl_4CRuscgz1pWW84DV4mfu2ihpE4c2 --yes`.
  - **A 09/11/2026, depois do PR #29, o Claude publicou o `main` com o PR #31** (o
    merge `e82995b`: o limite de espera do formulário, 7.38), com `npx vercel
    --prod --yes`, autorizado pelo Rui: deployment
    `dpl_wHdkHDtHd7BbN5sSSGZMhvEwkgGD`, em
    `https://nexusgal-laddingpage-kn0f8bt7g-nexugal.vercel.app`. O site serve o
    `main.595608bc.js`. **Passou à primeira** (confirmado com `npx vercel
    inspect`: `target production` e o www.nexugal.com e o nexugal.com nos
    `Aliases`). A publicação anterior era a `dpl_GFe7AX6Mhp8YyqYaTpQZCr8NxzVM` (a
    do PR #29). Para voltar a ela, na pasta principal:
    `npx vercel rollback dpl_GFe7AX6Mhp8YyqYaTpQZCr8NxzVM --yes`.
  - **A 11/11/2026 o Claude publicou o `main` com o PR #35** (o merge `2fdc818`:
    o site diz onde a Nexugal trabalha, 7.40), com `npx vercel --prod --yes`,
    autorizado pelo Rui: deployment `dpl_6FS8dYwKf7x77236Mnzargo9awg6`, em
    `https://nexusgal-laddingpage-l8v335x6z-nexugal.vercel.app`. O site serve o
    `main.d6f73f63.js`. O "Not authorized" voltou à primeira e passou à segunda
    (confirmado com `npx vercel inspect`: `target production` e o
    www.nexugal.com e o nexugal.com nos `Aliases`). A publicação anterior era a
    `dpl_wHdkHDtHd7BbN5sSSGZMhvEwkgGD` (a do PR #31). Para voltar a ela, na
    pasta principal: `npx vercel rollback dpl_wHdkHDtHd7BbN5sSSGZMhvEwkgGD --yes`.
  - **A 04/12/2026, à 01h44 (Lisboa), o Claude publicou o `main` com o PR #37**
    (o merge `3b76555`: a página da NexuFood, 7.42), com `npx vercel --prod
    --yes`. O Rui mandou construir e publicar nessa noite, sem pré-visualização
    ("Constrói e publica já, que eu vou dormir"): deployment
    `dpl_GbyGQyFnEu6P7SforBUCU5aj2YK5`, em
    `https://nexusgal-laddingpage-ko127x4u2-nexugal.vercel.app`. O site serve o
    `main.3f3f5621.js`. **Passou à primeira** (confirmado com `npx vercel
    inspect`: `target production` e o www.nexugal.com e o nexugal.com nos
    `Aliases`). As duas páginas novas chegam com o `#root` preenchido: o
    `pre-renderizar` correu no build da Vercel.
    A publicação anterior era a `dpl_6FS8dYwKf7x77236Mnzargo9awg6` (a do PR
    #35, de 11/11, em `https://nexusgal-laddingpage-l8v335x6z-nexugal.vercel.app`).
    Para voltar a ela, na pasta principal:
    `npx vercel rollback dpl_6FS8dYwKf7x77236Mnzargo9awg6 --yes`. Isso tira do
    site a página da NexuFood e tudo o resto do PR #37 de uma vez (o menu volta
    a "EXEMPLOS DE SERVIÇOS"); depois, ler o ponto do rollback, logo abaixo.
  - **A 07/12/2026 o Claude publicou o `main` com o PR #39** (o merge
    `11424a5`: a faixa da NexuFood no topo, "Restaurantes" primeiro nos
    exemplos e o preço com IVA, 7.43), com `npx vercel --prod --yes`, a pedido
    do Rui ("Testa nos quatro tamanhos, em português e em inglês, e publica"):
    deployment `dpl_3nGtntpm5d6hynyWmhsph3VPUpem`, em
    `https://nexusgal-laddingpage-isboagg9g-nexugal.vercel.app`. O site serve
    o `main.de2f9ffc.js`. A primeira tentativa falhou e a segunda passou
    (confirmado com `npx vercel inspect`: `target production` e o
    www.nexugal.com e o nexugal.com nos `Aliases`).
    A publicação anterior era a `dpl_GbyGQyFnEu6P7SforBUCU5aj2YK5` (a do PR
    #37, de 04/12, em `https://nexusgal-laddingpage-ko127x4u2-nexugal.vercel.app`).
    Para voltar a ela, na pasta principal:
    `npx vercel rollback dpl_GbyGQyFnEu6P7SforBUCU5aj2YK5 --yes`. Isso tira as
    três mudanças de uma vez e deixa a página da NexuFood; depois, ler o ponto
    do rollback, logo abaixo.
  - **A 07/12/2026, mais tarde, o Claude publicou o `main` com o PR #41** (o
    merge `af97470`: a frase "Estamos na zona Norte" sai do site, 7.44), com
    `npx vercel --prod --yes`, a pedido do Rui ("Sim, publica"): deployment
    `dpl_8WZSzTwgcwgRp6c8CfMLtLHT3k2o`, em
    `https://nexusgal-laddingpage-88qjvv9jt-nexugal.vercel.app`. O site serve
    o `main.02e6c98f.js`. **Passou à primeira** (confirmado com `npx vercel
    inspect`: `target production` e o www.nexugal.com e o nexugal.com nos
    `Aliases`). A publicação anterior era a `dpl_3nGtntpm5d6hynyWmhsph3VPUpem`
    (a do PR #39). Para voltar a ela, na pasta principal:
    `npx vercel rollback dpl_3nGtntpm5d6hynyWmhsph3VPUpem --yes`.
  - **A 13/12/2026, cerca das 11h58 (Lisboa), o Claude publicou o `main` com o
    PR #43** (o merge `064020c`: o número de telemóvel sai do site, 7.45), com
    `npx vercel --prod --yes`, a pedido do Rui ("Sim, publica o site"):
    deployment `dpl_9TAgzDPQfMmQ8dwtrQ7pJpBqDrMS`, em
    `https://nexusgal-laddingpage-qfchs6g3j-nexugal.vercel.app`. O site serve
    o `main.e18a342f.js`. **Passou à primeira** (confirmado com `npx vercel
    inspect`: `target production` e o www.nexugal.com e o nexugal.com nos
    `Aliases`). A publicação anterior era a `dpl_8WZSzTwgcwgRp6c8CfMLtLHT3k2o`
    (a do PR #41). Para voltar a ela, na pasta principal:
    `npx vercel rollback dpl_8WZSzTwgcwgRp6c8CfMLtLHT3k2o --yes`. Isso põe o
    número outra vez no site.
  - **A 16/12/2026, às 23h21 (Lisboa), o Claude publicou o `main` com o PR #46**
    (o merge `b4c8c05`: o Sobre em página própria, a cibersegurança fora e
    "Opções como:" na NexuFood, 7.46), com `npx vercel --prod --yes`, autorizado
    pelo Rui: deployment `dpl_9Dmpg3DFnCTpQyMn5VNmz2wBtcuq`, em
    `https://nexusgal-laddingpage-3flfxjeu7-nexugal.vercel.app`. O site serve o
    `main.b3a2d356.js`. **Passou à primeira** (confirmado com `npx vercel
    inspect`: `target production` e o www.nexugal.com e o nexugal.com nos
    `Aliases`). A publicação anterior era a `dpl_9TAgzDPQfMmQ8dwtrQ7pJpBqDrMS`
    (a do PR #43). Para voltar a ela, na pasta principal:
    `npx vercel rollback dpl_9TAgzDPQfMmQ8dwtrQ7pJpBqDrMS --yes`. Isso repõe
    também o redirecionamento do `/sobre` para `/#sobre`.
  - **A 17/12/2026, às 00h22 (Lisboa), o Claude publicou o `main` com o PR #48**
    (o merge `c71722a`: a página inicial nova, 7.48), com `npx vercel --prod
    --yes`, autorizado pelo Rui antes de ir dormir: deployment
    `dpl_C6vQ8v5GWpzGMmtVhEusvrLATYh6`, em
    `https://nexusgal-laddingpage-kqdpcbcu2-nexugal.vercel.app`. O site serve o
    `main.8c7aaa3d.js`. **Passou à primeira** (confirmado com `npx vercel
    inspect`: `target production` e o www.nexugal.com e o nexugal.com nos
    `Aliases`). A publicação anterior era a `dpl_9Dmpg3DFnCTpQyMn5VNmz2wBtcuq`
    (a do PR #46, commit `b4c8c05`). Para voltar a ela, na pasta principal:
    `npx vercel rollback dpl_9Dmpg3DFnCTpQyMn5VNmz2wBtcuq --yes`. Isso repõe a
    página inicial antiga inteira, com o vídeo e a faixa preta; depois, ler o
    ponto do rollback, logo abaixo.
  - **Voltar atrás (rollback): o que é preciso saber**, segundo a documentação da
    Vercel, lida a 06/10:
    - no plano Hobby só se pode voltar à publicação de produção imediatamente
      anterior;
    - **depois de um rollback, a Vercel deixa de pôr sozinha as publicações
      novas no nexugal.com.** Um `vercel --prod` cria a publicação, mas os
      domínios ficam na que se repôs. Para voltar ao normal, fazer
      `vercel promote <identificador ou URL>` da publicação que se quer no ar
      (ou "Undo Rollback" no painel da Vercel).
  - O que se aprendeu nessa publicação:
    - **A Vercel não está ligada ao GitHub** (22/09): no fim da publicação a
      própria ferramenta sugere "Automatically deploy changes on every push by
      connecting Git: vercel git connect". Um push não publica nada.
    - A conta com sessão iniciada neste computador é a `nexugalgeral-6777`,
      **dona** (`OWNER`) da equipa NEXUGAL da Vercel, que está no plano `hobby`.
      Foi ela que fez todas as publicações do projeto.
    - A primeira tentativa deu "Error: Not authorized" e a segunda, igual, passou.
      Foi um erro passageiro da Vercel. Se voltar a acontecer, repetir; com
      `vercel --prod --debug` vê-se a resposta completa.
    - A publicação sai marcada "suja" (`gitDirty`) por causa da pasta `.claude/`,
      que não está no git nem é ignorada; vai no envio, mas não é servida (o site
      sai de `frontend/build`).
    - **O Claude não consegue publicar a partir desta app:** o sistema de
      permissões do Claude Code bloqueia o `vercel --prod` e o push para o
      `rui/site-branco` como "Production Deploy". Quem publica é o Rui, na pasta
      principal (nunca dentro de `frontend/`, onde a Vercel oferece criar um
      projeto novo).

  Para confirmar o que está mesmo online: descarregar o `static/js/main.*.js`
  do site e procurar lá dentro `REACT_APP_VERCEL_GIT_COMMIT_SHA` e
  `VERCEL_GIT_COMMIT_REF`. **Isso diz de que commit e de que ramo saiu o build,
  mas não prova que a Vercel esteja ligada ao GitHub:** uma publicação à mão,
  feita numa pasta com git, também grava essas marcas. E numa publicação à mão
  o commit indicado pode não ser o conteúdo: a de 13/09 diz `d3f292e` e mostra
  o `4e00f5f` (7.0). Para ter a certeza, procurar também no ficheiro um texto
  que só exista no commit que se quer confirmar. O cabeçalho `Last-Modified` da
  página muda de cópia para cópia em cache (a 14/09 viram-se 13/09 às 18h22 e
  14/09 às 03h48, em GMT): serve de limite, não de hora exata da publicação.
- **Railway:** corre o backend (`backend/Procfile` → `uvicorn main:app`) e a
  base de dados Postgres. Visto a 06/09/2026: todas as publicações do backend
  são `railway up` feitas à mão, nenhuma veio do GitHub; um merge no `main` não
  republica nada. Nessa data o painel mostrava um período de experiência
  ("Limited Trial") a acabar por volta de **19/09/2026**. Se acabar, o site
  continua a abrir, mas o formulário deixa de gravar contactos, sem aviso.
  Confirmar com o Henrique se já passou a plano pago.
  **Visto a 21/09/2026 às 23h38 GMT (00h38 de 22/09 em Lisboa): o backend está em
  baixo.** O endereço que o site usa,
  `https://carefree-unity-production-49b1.up.railway.app`, responde 404
  "Application not found" em todos os caminhos (`/`, `/api/health`, `/docs`,
  `/api/leads`), com o cabeçalho `x-railway-fallback: true`: a aplicação já não
  existe nesse endereço. O pedido de verificação que o browser faz antes de enviar
  o formulário também leva 404, sem autorização de origem, por isso o visitante vê
  "Failed to fetch" (em inglês, mesmo na página portuguesa) e **o contacto
  perde-se**. Não vem da publicação de 22/09: a versão anterior do site usava o
  mesmo endereço. É território do Henrique; o Rui foi avisado. Quando o backend
  voltar, se o endereço mudar, é preciso mudar o `REACT_APP_API_URL` na Vercel e o
  `connect-src` do CSP no `vercel.json` da raiz, e publicar outra vez.
  **Resolvido a 24/09/2026:** o `/api/health` responde
  `{"status":"ok","app":"NEXUGAL API","db":"postgres"}`, o endereço é o mesmo de
  sempre e não foi preciso mudar nada na Vercel nem no CSP. O `POST /api/leads`
  grava e devolve `{"success":true,"id":N}`. **A autorização de origem em
  produção é mais apertada do que a lista escrita no `main.py`:** o Henrique
  definiu a variável `ALLOWED_ORIGINS` (ou `FRONTEND_URL`) só com os domínios do
  site, e um pedido vindo de `http://localhost:3000` leva 400 no pedido de
  verificação. Quer dizer que **o formulário não se testa contra o backend real a
  partir do computador**: ou se publica, ou se testa com o envio simulado (7.12).
  **Voltou a cair, visto a 09/11/2026 (7.35):** o endereço de sempre responde 404
  "Application not found", com `x-railway-fallback: true`, e o formulário não
  grava nada. A conta do Rui no Railway não tem nenhum projeto, e o projeto ligado
  à pasta `backend`, `talented-youth`, responde "You do not have access": está
  noutra conta ou foi apagado. É preciso o Henrique.
  **Quando o backend voltar, o scraper e os emails de prospeção ficam desligados**
  (pedido do Rui, 09/11/2026). A prospeção por email passou para outra ferramenta
  (Sellbird), e não pode haver dois sistemas a escrever às mesmas empresas. Por
  isso, o PR #6 (textos dos emails de prospeção, 7.21) deixou de fazer sentido.
- **GitHub:** repo público, na conta pessoal do Henrique. O Rui é collaborator.
  Ramos a 14/09/2026: `main` e `rui/site-branco`. A 21/09 entrou o
  `rui/velocidade`, feito a partir do `rui/site-branco` (7.11).
  **Desde 09/11/2026 há dois ramos de referência para o formulário:** o `main`, o
  atual, com os contactos no Google Sheets, e o `rui/formulario-railway`, parado no
  `2c75695`, o último `main` em que o formulário enviava para o Railway. Serve para
  consulta: não publicar a partir dele nem o juntar ao `main` sem rever, porque
  fica para trás de tudo o que entrar depois. Para voltar ao Railway, copiar só o
  envio do `ContactPage.js`. **Os outros ramos saíram a 09/11, a pedido do Rui**
  (7.37). Um ramo de trabalho novo sai do `main`, como sempre, e apaga-se depois
  de junto, para ficarem estes dois. **Exceção desde 07/12/2026:** o
  `rui/nexufood-dois-ecras` (7.43), com o esboço da página da NexuFood em dois
  ecrãs, fica guardado para quando chegarem as imagens do painel. Não se junta
  ao `main` sem o Rui pedir.

---

## 7. Ponto de situação do ramo `rui/site-branco` (14/09/2026, atualizado a 18/09 e a 21/09)

Esta secção existe para uma sessão nova continuar o trabalho sem o Rui ter de
explicar tudo outra vez. Está escrita para quem nunca viu o projeto. Onde uma
escolha tem uma razão, a razão está escrita: é ela que impede alguém de
"arrumar" uma coisa que foi feita assim de propósito.

O ramo saiu do `main` no commit `f5d9bd8`, a 10/09/2026. Tem onze commits deste
trabalho (`f59a87e` a `cfdd340`, de 10/09 a 11/09) e dois do Henrique por cima
(7.0). **Ainda não houve Pull Request nem merge: o `main` não tem nada disto.**

Os pedidos foram feitos pelo Rui numa só conversa com o Claude, de 09/09 a
14/09/2026. Dois commits (`61423f6` e `b7fde65`, a paleta afinada e o hero
novo) foram feitos noutra sessão de Claude entre dois pedidos dessa conversa, e
o Rui aprovou o resultado ("O hero está construído e está bom").

**A 15 e 16/09/2026**, numa conversa nova, o Rui pediu as correções urgentes
(7.2, pontos 1, 2 e 3) e o texto que o Google e o WhatsApp veem (pontos 5 e 6).
Entraram em `ba203b3` e `18a2135`, e estão descritos em 7.6, com o que ficou em
aberto. **A 18/09**, na mesma conversa, o Rui respondeu ao que ficou em aberto e
pediu mais quatro coisas e a imagem de partilha nova: `bb60c3e` e `dab9c1d`,
descritos em 7.7. Mais tarde no mesmo dia, o fecho do lote (marca em "Nexugal",
`manifest.json`, foto órfã): `2ed76ff`, em 7.8; e a marca no texto das
páginas: `e442e27`, em 7.9. O Rui publicou nessa noite (secção 6) e mandou uma
imagem de partilha nova para o corte do WhatsApp: `1c83972`, em 7.10. Onde 7.1
a 7.5 foram escritos antes disso, está assinalado.

**A 21/09/2026**, numa conversa nova, o Rui pediu para medir a velocidade do
site e depois aprovou as melhorias: estão num ramo novo, `rui/velocidade`, feito
a partir deste, e descritas em 7.11. O que lá mudou (o vídeo do contacto e da
FAQ, a entrada do hero, o aviso de cookies, as imagens, as letras) torna velho
o que 7.1 a 7.10 dizem sobre essas peças: vale 7.11.

### 7.0 Antes de mais: o Henrique trabalhou neste ramo, e o site público já o mostra

**O Henrique trabalhou no mesmo ramo `rui/site-branco` e já publicou.** A
13/09/2026 fez dois commits por cima do trabalho descrito abaixo:

| Commit | O que diz a mensagem | Ficheiros |
|---|---|---|
| `d3f292e` | corrige o SEO: desce a versão do `react-helmet-async`, junta uma sincronização direta com o DOM e corrige as propriedades das rotas | `CLAUDE.md`, `frontend/package.json`, `frontend/package-lock.json`, `frontend/public/index.html`, `frontend/src/App.js`, `frontend/src/components/SEO.js` |
| `4e00f5f` | a secção Sobre passa a mostrar um só fundador, com a fotografia do Rui | `frontend/public/images/rui.jpg`, `frontend/src/components/About.js`, `frontend/src/i18n/translations.js` |

**Essas alterações não estão refletidas nesta secção.** A sessão que a escreveu
acabou o seu trabalho no `cfdd340` e não reviu nem testou o código do Henrique
(só leu o efeito novo do `SEO.js`, para escrever 7.2, ponto 5).
Só avançou o ramo até `4e00f5f` para escrever este texto por cima da versão mais
recente do `CLAUDE.md`, sem apagar a nota que ele deixou na secção 5.

O que se sabe sem rever o código:

- O Sobre mostrava duas silhuetas cinzentas, sem fotografia (Rui Machado e
  Henrique Fernandes, "Sócio fundador"). Passou a um fundador, com fotografia.
- O `SEO.js` passou de 346 para 432 linhas, e o `package.json` pede agora o
  `react-helmet-async` na versão `^1.3.0`.
- As rotas `/sobre` e `/us/about` saíram deste trabalho com o SEO da página
  inicial (`page="home"`); as da política de privacidade já estavam assim no
  `main`. O Henrique corrigiu para `about` e `privacy`.
- **O nexugal.com já mostra este ramo.** Verificado a 14/09/2026 no ficheiro
  `static/js/main.*.js` do site: traz `VERCEL_GIT_COMMIT_REF: "rui/site-branco"`
  e o commit `d3f292e`, e já contém o Sobre novo, que só entrou no git às 19h23
  de 13/09, no `4e00f5f`. Uma cópia da página em cache já o mostrava às 19h22
  (hora de Lisboa). Na prática, o que está online é o `4e00f5f`. **Os pendentes
  de 7.2 estão à vista
  de quem visita o site.**

**Quem continuar tem de, primeiro:**

1. `git fetch origin` e `git checkout rui/site-branco`. Uma sessão nova pode
   abrir noutro ramo, e o `main` não tem nada disto.
2. `git pull`
3. `git log --oneline cfdd340..HEAD`, para ver tudo o que entrou depois do fim
   deste trabalho: os dois commits do Henrique, o commit que instalou este texto
   e o que tiver vindo depois. O que for posterior a este texto não está
   descrito aqui.
4. `git diff cfdd340..HEAD -- frontend/src frontend/public/index.html frontend/package.json`,
   para ver o que mudou no código.
5. `npm install` na pasta `frontend`. A 14/09 a pasta `node_modules` desta
   máquina ainda tinha a versão 2.0.5 (`npm ls react-helmet-async` dizia "invalid").
6. Tratar como "por confirmar" tudo o que abaixo se diz sobre o SEO e sobre a
   página do Sobre. Onde a versão do Henrique contradisser este texto, vale a
   dele, que é mais recente. (Atualizado a 16/09: o SEO foi confirmado e revisto,
   7.2, ponto 5, e o Sobre passou a auditoria de contraste, 7.6.)

### 7.1 O que foi feito, por ordem

A numeração segue a lista do Rui, não o calendário. Pela ordem dos commits: a
paleta (noite de 09 para 10/09), o hero, a revisão das outras páginas, as
correções da FAQ e da política junto com afinações do hero (10/09, até às 14h),
o botão flutuante, a secção de exemplos e o Sobre (tarde de 10/09), e as
afinações dos exemplos (madrugada de 11/09).

#### 1. A paleta branca e os tokens (`f59a87e`, `61423f6`)

**Antes:** fundo preto com um ciano néon (`cyan-neon`, `#00D1FF`) e brilhos. Não
havia tokens: as cores estavam escritas à mão dentro dos componentes, em classes
soltas do Tailwind (`text-cyan-neon`, `text-white`, `bg-black`,
`border-white/10`), cerca de 650 vezes em 17 ficheiros, mais uma dúzia de sombras
em `rgba(0,209,255,...)` e alguns fundos em hexadecimal.

**Agora:** fundo branco com detalhes em azul, e **a paleta num sítio só**,
`frontend/tailwind.config.js` (`theme.extend.colors`), repetida como variáveis
CSS em `frontend/src/index.css` (`:root`) para o pouco estilo que não passa pelo
Tailwind. **Mudar uma cor obriga a mudá-la nos dois sítios**, e ainda nos
hexadecimais escritos à mão dentro de SVG (ver 7.4).

| Token | Valor | Para quê | Contraste sobre branco |
|---|---|---|---|
| `azul-profundo` | `#0F2E5C` | títulos e texto forte | 13,41 |
| `azul-medio` | `#1B5AA8` | botões, ligações, texto pequeno de destaque | 6,83 |
| `azul-vivo` | `#1595DC` | acentos: **só** texto grande (24px, ou 18,66px a negrito) e ícones | 3,30 |
| `azul-claro` | `#4FA3DC` | linhas, setas, barras de apoio | 2,76 (dívida, ver 7.2) |
| `neve` | `#F4F7FB` | fundos alternados e faixas | |
| `linha` | `#DCE5EF` | contornos e separadores | |
| `texto` | `#42506A` | texto corrido | 8,12 |
| `suave` | `#5C6B85` | texto secundário e legendas | 5,39 |
| `alerta` | `#C2410C` | só onde alguma coisa está mal (ver 7.3) | 5,18 |
| `alerta-fundo` | `#FFF4EE` | preenchimento do que está assinalado | |
| `alerta-linha` | `#F0C9B3` | contorno do que está assinalado | |

Notas que não se veem na tabela:

- Os oito primeiros tokens foram pedidos pelo Rui com estes valores, exceto o
  `suave`, que ele pediu `#7C8AA3`. Esse dava 3,49 sobre branco (3,25 sobre
  neve) e chumbava em qualquer texto abaixo de 24px. O Claude propôs `#5C6B85`;
  a troca entrou no `61423f6`, e o Rui assumiu-a no lote seguinte ("agora que o
  suave é #5C6B85 e já passa contraste").
- O `azul-vivo` chumba em texto pequeno: falhava nos números dos passos do
  "Como trabalhamos", em 12 sítios da política de privacidade e no email. Regra
  que ficou: só em texto grande e em ícones. O texto pequeno azul é `azul-medio`.
- Os três tokens de alerta entraram a 10/09, com os blocos de exemplos. O
  `alerta` dá 4,79 sobre o seu próprio fundo e 4,82 sobre neve.
- Sombras `shadow-azul` e `shadow-azul-lg`, em azul-profundo diluído, no lugar
  dos brilhos de néon.
- Tipografia sem alterações: Space Grotesk nos títulos (`font-display`), Inter
  no texto (`font-sans`), Orbitron só no logótipo NEXUGAL (`font-orbitron`).
- Ritmo das secções: `neve` nas faixas do "Como trabalhamos" e do rodapé, e nos
  blocos pares dos exemplos (e nos cartões dos fundadores, no Sobre). O resto é
  branco. Sem os fundos pretos, o site ficava uma parede branca sem separação.

O que saiu, e porquê:

- O néon e os brilhos: só o fundo preto os aceitava.
- As três manchas desfocadas a 3% e 4% de opacidade (convite final, rodapé,
  política de privacidade) e as três "partículas" do convite final. Nas palavras
  do Rui: "No branco leem-se como sujidade no ecrã".
- O `text-justify`, **do site inteiro**, não só no telemóvel. Sem hifenização
  abria rios de espaço entre palavras em qualquer largura (a 1920px já se viam
  nos cartões do "Como trabalhamos"), e o site tem colunas estreitas em quase
  todo o lado. O texto passou a alinhado à esquerda.
- A sombra escura de `.texto-sobre-video`, que segurava texto branco sobre o
  vídeo do hero. Mais tarde o vídeo também saiu do hero.

Regras de desenho que ficaram:

- **Uma só receita de botão cheio**, a do hero, sem contorno:
  `rounded-full bg-azul-medio px-9 py-4 text-sm font-semibold tracking-[0.06em] text-white shadow-azul transition-colors duration-300 hover:bg-azul-profundo active:scale-95 sm:text-base`.
  Está no hero, no convite final, na página da FAQ e no fecho dos exemplos.
  Antes havia três construções diferentes para o mesmo botão (hero, convite
  final, cookies). Variações que existem: o aviso de cookies usa uma versão
  pequena (`px-5 py-3 text-xs`, com `tracking-[0.1em]`); o botão flutuante usa
  essa versão pequena até aos 640px, com `shadow-azul-lg`, e só chega ao tamanho
  de letra do hero aos 768px. **O botão de envio do formulário de contacto não
  segue a receita**: ocupa a largura toda, tem contorno e `tracking-[0.15em]`.
- **O maior tipo do site tem de estar na primeira dobra** (regra do Rui). Os
  títulos das secções vão até 48px; o do convite final estava a 60px e desceu
  para 48px, como o do hero.
- Os avisos de erro, que estavam em tons claros (400) feitos para fundo escuro,
  passaram a tons 600 e 700.
- Os placeholders do formulário em `suave`.
- `public/index.html` (`theme-color`) e `public/manifest.json` passaram ao
  branco e ao azul-profundo. O CSS do chatbot desligado foi pintado de branco na
  mesma.

#### 2. O hero novo, com o esquema de integrações (`b7fde65`, `5406da6`, `ef99465`, `07f357e`, `9ae1046`)

**O pedido do Rui:** título "Deixe a sua empresa andar sozinha", subtítulo, botão
cheio "Falar connosco", ligação "Ver exemplos", e à direita um esquema desenhado
(não uma imagem): quatro origens a convergir num círculo com o N da Nexugal, e
daí para um cartão de resultado. Por trás, uma forma azul orgânica, discreta.

Na construção saiu também o vídeo de fundo do hero, com o véu branco a 95% que
só lá estava para o texto azul se ler. Não foi pedido pelo Rui: na fase A o
Claude tinha avisado que o vídeo sairia na fase B, e o véu com ele. O vídeo
continua por trás do contacto e da FAQ, com um véu branco por cima.

**`frontend/src/components/Hero.js`**, duas colunas:

- Esquerda: título que se escreve letra a letra (`useTypewriter`); subtítulo;
  botão "Falar connosco" (`id="cta-hero"`, vai para `/contacto` ou
  `/us/contact`); ligação "Ver exemplos", que desce até `#exemplos` com scroll
  suave (sem animação se o sistema pedir menos movimento).
- Direita: `<EsquemaIntegracoes esquema={t.hero.esquema} />`.
- Por trás: `MancaFundo`, a forma azul no canto superior direito, a 50% de
  opacidade, desfocada e com uma máscara que a apaga na direção do cartão, para
  o cartão ficar sempre sobre branco.
- Grelha: `lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]` e, a partir de
  1280px, `xl:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)]`: deitado, o esquema
  precisa de mais largura do que o texto.

**`frontend/src/components/EsquemaIntegracoes.js`**, o desenho:

- Recebe tudo pela propriedade `esquema`: `descricao` (lida só por leitores de
  ecrã), `origens` e `resumo`.
- **A partir de 1280px (`xl`), deitado:** coluna de caixas de origem, setas
  curvas a convergir (`SetasConvergentes`), círculo com o N
  (`/images/nexugal-n.png`), seta de saída (`SetaSaida`) e cartão. O desenho
  gasta 368px fixos (caixas 164, setas 76, círculo 88, seta de saída 40) e o
  cartão fica com o resto: 339 × 271px a 1280, 1440 e 1920px, porque o contentor
  (`max-w-7xl`, igual ao das outras secções) para de crescer aos 1280px.
- **Abaixo de 1280px, a "maqueta A":** as origens numa fila de peças (símbolo
  num quadrado, nome por baixo), uma seta por origem a descer em leque até ao
  círculo (`LequeDescendente`), seta para baixo, cartão. As medidas estão todas
  em `FILA`: até quatro origens, peça de 66px e nome a 11px; com cinco, 57px e
  10px. O número de origens é `origens.length`, não peças escritas à mão.
- **Porque é que o corte está em 1280 e não em 1024:** deitado, o esquema gasta
  largura fixa e o cartão fica com o que sobra. Com o esquema a 420px, como
  estava então, o cartão ficava com 46px de largura a 1024px, e com 117 × 720px a
  1152px, com a legenda fora do ecrã ("Um portátil de 13 polegadas cai
  exatamente aí", disse o Rui). Encolher o esquema não chegava; empilhar resolve
  de raiz. Empilhado, o cartão tem 384 × 270px a 1024 e a 1152px.
- **Porque é que o esquema encolheu de 420 para 368px:** acima de 1280px o
  cartão ficava preso nos 187px, pior num monitor grande do que num portátil.
  Critério do Rui: a 1440 e a 1920px, "47 faturas lançadas, 2 por rever" numa
  linha só e a legenda numa linha só. Para lá chegar encolheram as peças do
  esquema e a coluna dele ganhou largura. **O Rui proibiu alargar o contentor
  do hero**, para ficar alinhado com o resto da página.
- **Cartão (`Cartao`):** cabeçalho com `titulo` e `entrega` (opcional); linhas
  com `texto`, `destaque` opcional (azul-medio a negrito, "3 à espera de si") e
  `nota` opcional (segunda frase, mais pequena, dentro da mesma linha); legenda
  por baixo (`rodape`, 13px, cor `suave`, a 16px do cartão).
- **Números com peso (`comNumeros`):** os números saem sozinhos em Space
  Grotesk a negrito. A expressão `MOEDA` apanha "18 420 €" e "€18,420". Onde o
  peso vai para uma coisa que não é um número solto ("8/09", "2 dias"), marca-se
  entre asteriscos no `translations.js`: adivinhar obrigava a função a conhecer
  as palavras de cada língua. Há uma regra que morde, em 7.4.
- Símbolos: só `email`, `excel`, `erp` e `whatsapp`, os do hero. Os outros nove
  foram apagados a pedido do Rui a 11/09.

Conteúdo, com as regras que o Rui fixou:

- Origens: Email, Excel, O seu ERP, WhatsApp. **"O seu ERP" é genérico de
  propósito: nenhuma marca de ERP. Nenhum logótipo de outras empresas no hero.**
- A ordem das origens é a ordem das linhas do cartão, e é ela que emparelha cada
  origem com o seu resultado. Mexer numa obriga a mexer na outra (há um
  comentário no `translations.js`).
- Subtítulo: "A informação que anda espalhada junta-se num só sítio, sem ninguém
  copiar nada." A primeira versão dizia "espalhada por quatro sítios"; saiu
  porque prendia o texto ao número de caixas do esquema.
- Cartão: "O seu resumo de segunda-feira / chega ao email às 7h30"; "47 faturas
  lançadas, 2 por rever"; "3 artigos em rutura de stock" com a nota "fornecedor
  alertado a 8/09, sem resposta há 2 dias"; "18 420 € vendidos, 6 310 € por
  receber"; "20 pedidos respondidos, 3 à espera de si". Legenda: "agende este
  resumo ao seu gosto".
- **18 420 € e 6 310 € ficam exatamente assim.** Não arredondar, não inventar outros.
- **O cartão tem quatro linhas, uma por origem.** A nota do stock é uma segunda
  frase dentro da mesma linha, não uma quinta linha.
- **A nota do stock é deliberada:** mostra que o sistema agiu sozinho e continua
  a contar os dias. Não suavizar para "pronto a enviar" nem para "a aguardar
  aprovação". Fica na cor `texto`, com "8/09" e "2 dias" a negrito em
  azul-profundo, como os outros números do cartão (escolha do Claude, reportada
  ao Rui).
- Inglês: "Let your business / run on its own", "Talk to us", "See examples";
  "Sep 8" em vez de "8/09" (um americano lê 9 de agosto); "€18,420" e "€6,310".

#### 3. O botão flutuante de contacto (`fc7494f`)

`frontend/src/components/BotaoContactoFlutuante.js`, montado no `App.js` só na
página inicial. Mesmo texto e mesmo destino do "Falar connosco" do hero.

- **Aparece** quando o botão do hero (`#cta-hero`) sai do ecrã. Enquanto o do
  hero estiver à vista, não existe.
- **Desaparece** quando a secção final de contacto (`#contacto-final`, no
  `CallToAction.js`) entra em vista, com uma margem que o faz sair um pouco antes
  (`rootMargin: '0px 0px -25% 0px'`). **Volta a aparecer** se a pessoa subir.
- **Não aparece enquanto o aviso de cookies estiver no ecrã.** O Rui deu a
  escolher entre esconder o botão ou subi-lo acima do aviso. O Claude escolheu
  esconder: o aviso é uma decisão a tomar primeiro e já traz dois botões seus,
  desaparece para sempre depois da resposta, e subir o botão punha-o a meio do
  ecrã e obrigava a adivinhar a altura do aviso, que muda entre PT e EN. O
  `CookieBanner.js` anuncia quando entra e sai pelo evento
  `nexugal:aviso-cookies`, através de `utils/avisoCookies.js`. O consentimento
  fica guardado no browser, na chave `nexugal_cookie_consent`.
- Decide com `IntersectionObserver` sobre os próprios elementos (porquê, em 7.3).
- **Os estados iniciais são os que o mantêm escondido:** até o observador
  responder, assume-se que o botão do hero está à vista e que a secção final não
  está. Se o observador nunca disparar (browser antigo, separador suspenso), o
  pior que acontece é o botão não aparecer. A primeira versão fazia o contrário
  e punha o botão por cima do do hero, no topo da página; foi apanhado na
  verificação.
- Computador: a 32px do canto inferior direito, com `shadow-azul-lg` para se
  destacar do branco. Telemóvel: botão pequeno a 20px do canto, **não uma barra
  da largura toda**. `z-40`, abaixo do aviso de cookies.
- Escondido, fica transparente, não recebe cliques, tem `aria-hidden` e sai da
  ordem do teclado (`tabIndex -1`). Entra e sai com uma transição de 300ms, sem
  transição com `prefers-reduced-motion`.

No mesmo commit:

- "CONTACTO" no menu do cabeçalho, a seguir a FAQ, no computador e no
  telemóvel, com o destino do botão do hero.
- **O vazio entre o hero e a secção seguinte.** O Rui mediu cerca de 390px de
  nada e pediu para apertar "com moderação: quero uma pausa, não quero as duas
  secções coladas", no computador e no telemóvel, sem mexer no espaçamento entre
  as outras secções. Medido do fim do conteúdo do hero ao rótulo da secção
  seguinte: de 224 para 128px no computador, de 160 para 96px no telemóvel. Hoje
  isso vive no `pb-12 lg:pb-16` do hero e no `pt-16 md:pt-20` do cabeçalho dos
  exemplos.

#### 4. A secção de exemplos (`5b15a40`, `51277f8`, `cfdd340`)

Substituiu a grelha de seis cartões "Nossos Serviços". Saíram o `Services.js`, o
`utils/destaqueServico.js` e a animação `destaque-servico` do CSS, que só
serviam para acender um cartão quando se chegava a ele. **O bloco `services:` do
`translations.js` ficou** (título, descrição e os seis itens da grelha antiga,
em PT e EN), mas já não aparece em lado nenhum: o rodapé usa o seu próprio
`footer.services`. Para mudar o que o site mostra sobre serviços, o sítio é
`exemplos.blocos[]`.

Passou por três versões no mesmo ramo. Os guiões e a referência são ficheiros do
Rui, fora do repositório (7.3, "De onde vêm os textos").

1. `5b15a40`, guião v2: seis blocos, todos com o `EsquemaIntegracoes`. O Rui
   pediu expressamente para reutilizar esse componente e não escrever outro, e
   ele cresceu para isso: dados por propriedade, linha de entrega opcional,
   altura calculada pelo número de origens, nove símbolos novos, e o realce
   marcado à mão a mandar na linha.
2. `51277f8`, referência v3: quatro blocos, cada um com o seu desenho, e o
   esquema de volta a ser só do hero. Saiu o bloco das cópias de segurança e
   acessos, e os blocos de respostas e de encomendas fundiram-se em "Pedidos de
   clientes", porque partilhavam quase todas as origens. A razão está em 7.3.
3. `cfdd340`: afinações de texto pedidas pelo Rui, o bloco do stock refeito, os
   nove símbolos órfãos apagados e os logótipos na tira.

**`frontend/src/components/Exemplos.js`** (`id="exemplos"`):

- Cabeçalho: rótulo "EXEMPLOS", título "Isto é o que fazemos, em concreto",
  subtítulo "Alguns exemplos do que fazemos.". Uma frase só, por decisão do Rui:
  a anterior ("Quatro situações que se repetem em quase todas as empresas...")
  dava a entender que estava ali tudo o que a Nexugal faz.
- Índice: quatro etiquetas que saltam para o bloco com scroll suave (respeita
  `prefers-reduced-motion`; `scroll-mt-28` afasta o alvo do menu fixo). O nome
  "Saltar para" (`exemplos.indiceTitulo`) não se vê no ecrã: é só o
  `aria-label`, para leitores de ecrã. No telemóvel as etiquetas passam à linha
  em vez de ficarem numa barra que se arrasta para o lado: essa barra esconderia
  as de trás sem avisar, e o índice existe para mostrar de uma vez o que a
  secção tem.
- Quatro blocos, com fundos alternados branco e neve. Blocos 1 e 3: texto à
  esquerda, desenho à direita. Blocos 2 e 4: desenho à esquerda. Em coluna única
  o texto fica sempre por cima, porque quem lê precisa da história antes do
  desenho. **As alturas dos desenhos variam de propósito** (o Rui pediu para não
  as uniformizar).
- Cada bloco: rótulo pequeno da tarefa, a dor como título, a explicação por baixo.
- Fecho: "Tem tarefas que se repetem todas as semanas e comem tempo a alguém?
  Conte-nos qual é. Muitas vezes há forma de ganhar esse tempo." e o botão
  "**Entre em contacto**" (aqui não é "Falar connosco", decisão do Rui), que leva
  a `/contacto` ou `/us/contact`.
- Tira de ferramentas, uma só, no fim.

**Os blocos** vivem no `translations.js`, em `exemplos.blocos[]`, com `id`,
`visual`, `indice`, `rotulo`, `dor`, `explicacao` e `arte` (os dados do desenho,
diferentes em cada um). **`frontend/src/components/VisuaisExemplos.js`** escolhe
o desenho pelo nome em `visual` (mapa `VISUAIS`). A `arte.descricao` é lida só
por leitores de ecrã.

1. **Contabilidade e faturação** (`papel`). Dor: "Alguém passa duas manhãs por
   mês a lançar faturas de fornecedor." Pilha de faturas tortas em SVG, com a
   legenda "Não interessa como chega, em PDF, em papel ou numa foto." (13px, cor
   `texto`, 8,12 para 1: o Rui pediu-a maior e mais escura); seta; tabela em HTML
   com cabeçalho azul-profundo (FORNECEDOR, DOC, VALOR), três linhas preenchidas
   e duas por preencher, desenhadas como barras; resumo "214 faturas lançadas
   sozinhas em setembro, 3 precisaram de si", com o 214 e o 3 a negrito. **A
   palavra "sozinhas" é o argumento todo**, nas palavras do Rui: "Sem ela o
   número não prova nada." No telemóvel: pilha em cima, seta para baixo, tabela
   com a largura toda (lado a lado, a tabela ficava com 150px e as colunas
   colavam-se).
2. **Pedidos de clientes** (`conversa`). Dor: "As mesmas cinco perguntas todos
   os dias, e as encomendas anotadas num papel." Bolha do cliente (branca, com
   contorno), resposta já escrita (azul-profundo, texto branco), uma linha a
   separar, e os contadores 34 "mensagens tratadas hoje" e 0 "chamadas
   atendidas" (o 0 realçado), mais "5 à espera de si". A etiqueta "à espera de
   aprovação" que havia por baixo da resposta foi retirada a pedido do Rui, sem
   nada no lugar. No telemóvel: conversa em cima, números por baixo, linha
   horizontal (lado a lado, as bolhas ficavam com 170px e o texto partia-se a
   cada duas palavras).
3. **Stock e compras** (`discordancia`). Dor: "O stock do programa diz uma coisa
   e o armazém diz outra." Um artigo só, em grande: "Correias", com os rótulos
   NO PROGRAMA e NA LOJA/ARMAZÉM (até 16/09, NA LOJA E ARMAZÉM), 19 e 12 (até
   16/09, trocados), dois números grandes em caixas com a cor de
   alerta e um sinal de diferente desenhado entre eles; por baixo, "Sete clientes
   iam comprar uma coisa que não existe."; seta; cartão "Hoje, 6h05": 5 487
   referências verificadas, 9 corrigidas sozinhas, 3 precisam de decisão. **Já
   foram quatro artigos em duas colunas.** O Rui mandou refazer: "obriga a pessoa
   a comparar número a número para descobrir onde está a diferença. Ninguém faz
   isso a passar num site." A frase dos sete clientes substituiu "antes de o
   cliente dar por isso". Abaixo de 1280px empilha (até 16/09, só abaixo de
   1024px): artigo, seta para baixo, cartão. **Os dois números nunca empilham,
   em nenhuma largura**: a diferença entre eles é o desenho todo (diz-o o
   comentário no código). Os dois pendentes que tinha foram feitos a 16/09
   (7.2, pontos 1 e 2).
4. **Números do negócio** (`margem`). Dor: "Só se sabe se o mês correu bem
   quando o contabilista fecha as contas." Barras horizontais de margem por
   artigo, semana 37, com eixo no zero: Filtros 38%, Correias 31%, Baterias 22%,
   Juntas 9%, Óleos -7%. As de 25% ou mais em azul-medio, as outras em
   azul-claro, e a negativa atravessa para a esquerda do zero, na cor de alerta.
   Remate: "Um artigo a dar prejuízo, e ninguém sabia." No telemóvel fica igual
   (nome, barra, valor): os nomes são curtos, e empilhar só ganhava altura e
   perdia a comparação. O eixo e as barras usam a mesma conta (`NO_ZERO`): antes
   estavam desalinhados 8px. As folgas `FOLGA_DIR` e `FOLGA_ESQ` existem porque,
   a 380px, a etiqueta "38%" saía do ecrã.

**A tira de ferramentas** ("Fazemos integrações com") está em
`exemplos.tira.ferramentas[]`, cada entrada com `id`, `nome` e `logo` opcional.
Com `logo` sai imagem, a cinzento e discreta (`h-6 opacity-60 grayscale`), com o
nome como texto alternativo; sem `logo` sai o nome escrito. Em
`frontend/public/logos/`: `gmail.svg`, `outlook.svg`, `excel.svg`,
`google-sheets.svg`, `cegid.svg` (para "Cegid Primavera"), `invoicexpress.png`,
`shopify.svg`, `woocommerce.svg`. O Moloni está como texto (7.2, ponto 4). A
380px a tira fica em quatro filas e nada sai do ecrã.

Ligações: "SERVIÇOS" no menu passou a "EXEMPLOS DE SERVIÇOS" (EN "SERVICE
EXAMPLES") e aponta a `#exemplos`; o "Ver exemplos" do hero aponta aqui (antes
apontava, provisoriamente, à grelha de serviços); no rodapé, "Exemplos" aponta a
`#exemplos` e a coluna de serviços lista os quatro blocos.

Inglês: escrito pelo Claude, em registo empresarial neutro, e mostrado ao Rui
para rever. Duas escolhas: "Customer requests" (e não "replies", porque o bloco
cobre perguntas e encomendas) e "Gaskets" para "Juntas" (o termo de peças).

#### 5. A página do Sobre (`5b15a40`; alterada depois pelo Henrique, ver 7.0)

A secção "quem somos" saiu da página inicial e passou a ter página própria,
`frontend/src/pages/SobrePage.js`, em `/sobre` e `/us/about`, pelo esquema de
endereços que o site já usava (o Rui pediu para não inventar um novo). A casca é
a da FAQ e do contacto: "← Voltar ao início" à esquerda, logótipo NEXUGAL à
direita, o componente `About` por baixo, rodapé pequeno.

O "SOBRE" do menu (computador e telemóvel) e o "Sobre" do rodapé apontam à
página. Não ficou nenhuma ligação à âncora antiga `#sobre`.

Nessa altura o Rui mandou manter as silhuetas dos fundadores como estavam,
apesar de a revisão de 10/09 (ver o fim de 7.1) ter notado que no branco se
liam como página por acabar. O Henrique trocou-as a 13/09 por um fundador com
fotografia.

#### 6. As correções da FAQ e da política de privacidade (`ef99465`, `07f357e`)

**FAQ** (`faq.items` no `translations.js`, sete perguntas por língua). O Rui
pediu **quatro correções, "nem mais uma"**:

- **Processo:** a resposta dizia 5 etapas (Diagnóstico, Estratégia, Execução,
  Deploy, Evolução) e a secção "Como trabalhamos" mostra 4 (Diagnóstico,
  Planeamento, Desenvolvimento, Acompanhamento). "Quem ler as duas apanha a
  contradição." Reescrita com os quatro nomes da secção, pela mesma ordem, e com
  o conteúdo tirado dos próprios cartões, sem acrescentar etapas, prazos nem
  compromissos. Saíram com ela o "Deploy" e o "zero downtime". (A 02/10 o
  Diagnóstico e o Planeamento juntaram-se numa fase só, e as quatro passaram a
  Avaliação, Proposta, Desenvolvimento e Acompanhamento, na secção e nesta
  resposta: 7.19.)
- **Garantias:** "garantimos que tudo funciona na perfeição" passou a "aplicamos
  atualizações de segurança e corrigimos o que for aparecendo". Regras do Rui
  para frases deste tipo: nada de garantias absolutas, nada de "perfeição",
  "sempre", "100%" ou "totalmente", nada de números, prazos, SLA ou percentagens
  inventados. "Diz o que se faz, não o que se promete."
- **Vocabulário:** "monitoramento" (português do Brasil) passou a
  "monitorização"; "definimos um roadmap claro com prazos detalhados para cada
  etapa" passou a "dizemos o que fica pronto em cada etapa e quando".
- **Âmbito geográfico:** a frase a apagar ("clientes em todo o território
  português e também no Brasil", "qualquer parte do mundo") era a resposta
  inteira à pergunta "Em que regiões a NEXUGAL opera?". O Claude parou e
  perguntou; o Rui mandou **apagar a pergunta inteira**, em PT e EN. A decisão é
  não declarar limite geográfico nenhum na FAQ: nem Braga, nem Portugal. Vale só
  para a FAQ: Braga continua como morada no `translations.js`, no `SEO.js`, na
  política de privacidade, no admin, no `public/index.html` e no
  `manifest.json`, e isso não foi discutido.

O "suporte técnico contínuo 24/7" ficou, por decisão do Rui. **O resto da FAQ não
se tocou**, também por decisão, apesar de a revisão de 10/09 ter apontado outras
frases ambiciosas ("gama completa de serviços tecnológicos", "desde startups e
PMEs até grandes corporações").

**A FAQ estava escrita duas vezes:** no `translations.js` e, à mão, no `SEO.js`,
para o JSON-LD. O `SEO.js` passou a ler `translations[lang].faq.items` e encolheu
de 412 para 346 linhas. A prova de que ficou uma fonte só: a pergunta das regiões
foi apagada só no `translations.js` e desapareceu dos dois lados.

**Política de privacidade** (`frontend/src/pages/PrivacyPolicyPage.js`):

- Dizia que o telefone e a empresa eram opcionais, e são obrigatórios desde o
  commit `d68c6be`, e não falava do "Como soube de nós?". Foi corrigida pelo
  código do formulário, campo a campo: nome, email, telefone, empresa e "Como
  soube de nós" obrigatórios; mensagem facultativa; o idioma segue no envio. É
  uma questão de RGPD, não uma gralha. Há um comentário no ficheiro a lembrar que
  esta lista tem de acompanhar o `ContactPage.js`.
- "Última atualização" passou de agosto de 2025 a setembro de 2026.

**Travessões.** Regra da casa, nas palavras do Rui: "não existem travessões em
texto nenhum do site". Saíram 10 da resposta das etapas (5 em PT e 5 em EN) e
outros 10 da cópia dessa resposta que estava no `SEO.js`; depois, 14 da lista
dos direitos da política, 9 dos títulos e descrições do `SEO.js`, 2 de
`aria-label` e 1 de um placeholder do admin. (A revisão de 10/09 tinha contado
só 2 na resposta das etapas; eram 10.) Em `frontend/src/` só restam dentro de
comentários. **Ficaram de fora os do `public/index.html`** (7.2, ponto 6).

No mesmo lote saiu o espaço a mais em "Fale   Connosco", na página de contacto.

#### A revisão das outras páginas (10/09), e o que ficou de fora

Com o hero feito, o Rui pediu uma lista, sem corrigir nada, do que estava mal
nas outras páginas vistas já com o site branco. Saíram 15 pontos, e quase todos
entraram nos lotes seguintes (pontos 1 e 6 acima).

Ficaram de fora **por decisão expressa do Rui**:

- a linha que liga os passos do "Como trabalhamos" no telemóvel (a "linha
  órfã"), que corre solta pela esquerda, a 30px dos cartões, sem tocar em nada.
  No computador passa por trás dos cartões e funciona;
- as silhuetas dos fundadores (entretanto trocadas pelo Henrique);
- o 24/7 e o resto da FAQ, para lá das quatro correções.

Não entrou em nenhum lote: a tabela de cookies da política de privacidade, que a
380px é mais larga do que o ecrã e se arrasta para o lado dentro da própria
caixa (`overflow-x-auto`). Funciona, é só desconfortável.

### 7.2 O que ficou pendente

Por ordem de importância, como estava a 14/09. **Atualizado a 16/09:** os pontos
1, 2 e 3 estão feitos, o 5 e o 6 feitos em parte, e os pontos 11 a 14 são novos.
**Atualizado a 18/09:** o 6, o 12 e o 13 estão fechados e o 14 feito em parte
(7.7). O Rui publicou o `2af828b` ao fim do dia 18/09 (secção 6): o que está
feito até aí já está no site público; a imagem de partilha nova (7.10) ainda
não.

**Antes de tudo, fora do frontend:** o período de experiência do Railway estava
a acabar por volta de 19/09/2026 (secção 6). Se acabar, o formulário deixa de
gravar contactos, sem aviso. Não é trabalho para esta pasta: lembrar o Rui para
confirmar com o Henrique se já passou a plano pago. **A 22/09 confirmou-se que
aconteceu:** o backend responde "Application not found" e o formulário não grava
nada (secção 6, Railway). O Rui foi avisado para falar com o Henrique.

#### 1. O bloco do stock transborda entre 1024 e cerca de 1100px (FEITO a 16/09, `ba203b3`)

**O problema**, medido a 11/09/2026 no bloco "Stock e compras":

| Largura | Painel do artigo | Caixa de cada número | Largura do "12" | Rótulos | Resultado |
|---|---|---|---|---|---|
| 1024px | 155px | 31px | 46px | 2 e 4 linhas | **os números saem das caixas** |
| 1152px | 229px | 67px | 46px | 2 e 2 linhas | cabe |
| 1279px | 302px | 104px | 46px | 1 e 2 linhas | cabe |

**A causa:** em `VisualDiscordancia` (`frontend/src/components/VisuaisExemplos.js`)
o painel do artigo, a seta e o cartão ficavam lado a lado a partir de `lg`
(1024px), com o cartão em largura fixa (240px), tudo dentro da coluna do desenho.

**O que se fez:** o desenho empilha até `xl` (1280px), a mesma solução do esquema
do hero. O componente `Seta` recebe agora o ponto de corte por parâmetro
(`corte="lg"` por omissão, `corte="xl"` no stock) e escolhe entre pares de
classes escritos por extenso (`CORTE_SETA`), porque o Tailwind só gera as classes
que estão escritas literalmente. A versão antiga comparava texto e, com
`'hidden xl:block'`, a seta para baixo nunca aparecia. O bloco 1 (`VisualPapel`)
continua em `lg`.

**Medido a 16/09**, no build de produção, com o número em texto (`Range`) contra
a caixa:

| Largura | Disposição | Caixa de cada número | "19" e "12" | Seta |
|---|---|---|---|---|
| 380px | empilhado | 119px | 47 e 46px, dentro | para baixo |
| 1024px | empilhado | 195px | dentro | para baixo |
| 1152px | empilhado | 232px | dentro | para baixo |
| 1279px | empilhado | 268px | dentro | para baixo |
| 1280px | lado a lado | 105px | dentro | para a direita |
| 1920px | lado a lado | 105px | dentro | para a direita |

Igual em inglês (caixas de 104px a partir de 1280). Sem scroll para o lado em
nenhuma largura, e as setas do bloco 1 continuam a mudar em 1024px. **Ficou uma
coisa por resolver no rótulo inglês**, em 7.6.

#### 2. Os números do stock trocam de lado: 19 no programa, 12 na loja e armazém (FEITO a 16/09, `ba203b3`)

O porquê: com 12 no programa e 19 na loja e armazém, a frase de baixo não batia
certo. Se o armazém tem mesmo 19, as correias existem, e ninguém ia comprar uma
coisa que não existe. Com 19 no programa e só 12 na prateleira, vende-se o que o
programa diz haver e faltam sete: "Sete clientes iam comprar uma coisa que não
existe."

`arte.numeros` passou a `['19', '12']` nas duas línguas, com um comentário no
bloco PT a explicar a ordem. No mesmo pedido o Rui mudou os rótulos: **NA
LOJA/ARMAZÉM** (EN **IN THE SHOP/WAREHOUSE**), com barra e sem espaços. A frase
não mudou.

#### 3. O comentário desatualizado no cabeçalho do `EsquemaIntegracoes.js` (FEITO a 16/09, `ba203b3`)

Dizia que o componente servia o hero e os seis blocos dos exemplos, que era "o
mesmo desenho com outro conteúdo, e não sete componentes parecidos", e citava
constantes que já não existem (`ALTURA_CAIXA`, `ESPACO`). Diz agora que serve só
o hero e que as medidas estão em `LG` e `FILA`. Só o comentário mudou. **O resto
do componente fica como está, de propósito** (o Rui disse-o a 10/09 e a 11/09):
dados por propriedade, linha de entrega opcional, número de origens como
parâmetro, realce marcado à mão, e as medidas de `FILA` com o patamar para cinco
origens.

#### 4. O Moloni está como texto na tira

O ficheiro que o Rui mandou (`wsize_moloni_logo_colors_white.svg`) tem as letras
"moloni" a branco: é a versão para fundo escuro. Na tira branca, e com o filtro
cinzento, só se via a flor. As cores do logótipo não foram alteradas: a regra do
Rui para os logótipos é não inventar substitutos nem usar imagens de outro sítio.

**Para fechar:**

1. Arranjar a versão do logótipo para fundo claro, em SVG.
2. Guardá-la como `frontend/public/logos/moloni.svg`.
3. No `translations.js`, na entrada `{ id: 'moloni', nome: 'Moloni' }`, acrescentar
   `logo: '/logos/moloni.svg'`, **nas duas línguas** (a tira está repetida em PT e EN).
4. Tirar o parágrafo sobre o Moloni do comentário que está por cima de `tira`
   (só existe no bloco PT).
5. Ver a 380px que a imagem carrega e a tira não parte.

Os logótipos vieram da pasta `logos/` do Rui (7.3, "De onde vêm os textos") e no
repositório ficaram com nomes curtos. Confirmado byte a byte a 14/09:
`cegid.svg` é o `cegid-logo-footer.svg` da pasta, `outlook.svg` o
`outlook-icon.svg`, `google-sheets.svg` o `google-sheets-logo-icon.svg`,
`excel.svg` o `excel-4.svg`, `gmail.svg` o `official-gmail-icon-2020-.svg`,
`invoicexpress.png` o `IX_VERDE.png`; `shopify.svg` e `woocommerce.svg` mantêm o
nome.

Onde havia dois ficheiros para a mesma ferramenta: da Cegid ficou o
`cegid-logo-footer.svg` e não o `cegid.svg` da pasta, que traz um quadrado branco
embutido e o slogan antigo em francês (o logótipo diz só "cegid"; o texto
alternativo mantém "Cegid Primavera"); do Google Sheets ficou o ícone e não o
logótipo com o nome (`google-sheets-full-logo-1.svg`), para ficar como o Gmail, o
Excel e o Outlook; do Outlook os dois ficheiros eram quase iguais e ficou o
`outlook-icon.svg` (não o `microsoft-outlook-2013-logo.svg`). Ficaram de fora o
`adobe-pdf-icon.svg` e o `whatsapp-3.svg`, que não estão na tira.

#### 5. O SEO (FEITO em parte a 16/09, `18a2135`)

**A história, por ordem:**

- **10/09:** com `react-helmet-async@2.0.5`, nada do `SEO.js` chegava ao
  `<head>` (zero `data-rh`, zero JSON-LD, título e canonical sempre os do
  `public/index.html`). O Rui decidiu não mexer.
- **13/09:** o Henrique (`d3f292e`) desceu a biblioteca para a 1.3.0, juntou um
  efeito que escreve diretamente no `<head>` e corrigiu as rotas do Sobre e da
  Privacidade, que usavam o SEO da página inicial.
- **14/09:** no site público, título e canonical certos, mas JSON-LD só numa de
  seis cargas. Parecia uma falha intermitente.
- **15/09: não era falha do site.** A biblioteca só escreve as etiquetas quando o
  browser desenha o ecrã seguinte (`requestAnimationFrame`, a opção `defer`, ligada
  por omissão). O painel de pré-visualização do Claude, escondido, não desenha
  nada, e a biblioteca nunca escrevia. A única carga boa de 14/09 foi quase de
  certeza com o painel à vista. O diagnóstico de 10/09 pode ter tido a mesma
  causa: não foi testado, e a descida para a 1.3.0 não faz mal. Com o desenho
  simulado, tudo funcionava, mas com **etiquetas repetidas**: dois canonical,
  duas descrições, dois `og:title`, os três `hreflang` fixos do `index.html` (a
  dizer sempre `/` e `/us`, mesmo na FAQ) ao lado dos certos, e `og:locale` pt_PT
  ao lado de en_US nas páginas em inglês.
- **16/09:** o Rui pediu que nenhuma página ficasse com informação
  contraditória, sem perder as pré-visualizações do WhatsApp. Feito assim.

**Cada etiqueta tem agora um só sítio que a escreve** (está também no topo do
`SEO.js`):

| Quem escreve | O quê | Porquê |
|---|---|---|
| `public/index.html` | título, descrição, `keywords`, `robots`, todas as `og:` e `twitter:`, com os valores da página inicial em PT | é o único sítio que o WhatsApp e as redes sociais leem |
| o efeito (`useEffect` no `SEO.js`) | reescreve essas mesmas: título, `lang`, descrição, `og:title`, `og:description`, `og:url`, `og:locale`, `og:locale:alternate`, `og:image:alt`, `twitter:title`, `twitter:description`, `twitter:image:alt`; e **cria** o canonical | não depende de o browser desenhar o ecrã |
| a biblioteca (`Helmet`) | só os três `hreflang` e os blocos JSON-LD | não existem no `index.html`, por isso não repetem |

O que saiu, e porquê:

- **Do `index.html`: o canonical e os três `hreflang`.** O ficheiro é o mesmo
  para todas as páginas, e lá só podiam estar errados: diziam à FAQ que era a
  página inicial. O Google desaconselha pôr um canonical no HTML e trocá-lo
  depois por JavaScript; aceita-o injetado quando o HTML não traz nenhum. Os
  `hreflang` continuam também declarados no `sitemap.xml`.
- **Da biblioteca: tudo o que o `index.html` já tem**, incluindo as cópias de
  `og:image:secure_url` e `og:image:type` que o Henrique tinha acrescentado ao
  `Helmet`. As dele no `index.html` ficaram.
- O `x-default` apontava sempre para `/`. Passou a apontar para a versão
  portuguesa de cada página (na FAQ, `/faq`): o Google só aceita o `x-default`
  se a página para onde aponta apontar de volta.
- O `og:url` fixo do `index.html` ficou em `/`: sem JavaScript todas as páginas
  mostram a pré-visualização da página inicial, e o `og:url` diz o mesmo.

**Verificado a 16/09**, no build de produção, com o desenho simulado (ver abaixo),
abrindo pelo endereço as dez páginas (`/`, `/us`, `/faq`, `/us/faq`, `/contacto`,
`/us/contact`, `/sobre`, `/us/about`, `/privacidade`, `/us/privacy`) e navegando
pelo menu de `/` para `/faq` e de volta: um só canonical, certo; nenhum `name` nem
`property` repetido; `hreflang` pt, en e x-default certos; `og:locale` certo em
cada língua; JSON-LD em todas; `FAQPage` com as sete perguntas em PT e EN.

**Como verificar:**

1. `npm install` e `CI=true npm run build`.
2. Servir a pasta `build` (configuração `nexugal-build` do `.claude/launch.json`).
   O `npm start` não serve para isto.
3. **Se o painel estiver escondido**, a biblioteca não escreve nada. Depois do
   build e antes de abrir as páginas, pôr no início do `<head>` do
   `build/index.html` (a pasta `build` é descartável e não vai para o git):
   `<script>if(document.hidden){window.requestAnimationFrame=function(c){return setTimeout(function(){c(performance.now())},16)};window.cancelAnimationFrame=function(i){clearTimeout(i)}}</script>`.
   **Voltar a fazer o build no fim**, para a pasta não ficar com isto.
4. Abrir cada página pelo endereço e contar: `link[rel=canonical]` (um),
   `link[rel=alternate]` (três), `meta[name]` e `meta[property]` sem nomes
   repetidos, `script[type="application/ld+json"]` (quatro, cinco na página
   inicial e na FAQ).

**O que continua por fazer:** as pré-visualizações por página (ponto 11). E o
conteúdo dos títulos e descrições das outras páginas não foi revisto (ponto 14).

#### 6. Travessões e português do Brasil no `public/index.html` (FEITO a 16/09, `18a2135`, e a 18/09, `dab9c1d`)

Feito: o título, a descrição e as etiquetas `og:` e `twitter:` do `index.html`
foram substituídas pelas novas (sem travessões), e "Codificando o Amanhã da sua
Empresa" saiu dos três sítios onde estava. Os dois comentários com travessão do
`index.html` também saíram. Hoje o `index.html` não tem nenhum travessão.

A 18/09, a pedido do Rui: o `manifest.json` ficou sem travessão
(`"name": "NEXUGAL, Consultoria Tecnológica"`) e com `"lang": "pt-PT"` (estava
`pt-BR`); e o `<noscript>` passou de "Você precisa habilitar JavaScript para
executar este app." a "É preciso ativar o JavaScript para ver este site.", com
"You need to enable JavaScript to view this site." ao lado: o ficheiro é o mesmo
nas duas línguas e, sem JavaScript, não há forma de saber qual se pediu.

O `name` e a `description` do `manifest.json` ainda falam de "Consultoria
Tecnológica" e dos serviços antigos (ponto 14).

#### 7. Dívida de contraste conhecida: o azul-claro

Registada no próprio repositório, em `frontend/src/utils/contraste.test.js`, e
**nunca discutida com o Rui**.

O `azul-claro` (`#4FA3DC`) dá **2,76 para 1** sobre branco. Para um elemento
gráfico que carrega informação, o mínimo é 3 para 1. Afeta as setas
convergentes do hero e as suas pontas, o sublinhado do "Ver exemplos", as setas
do leque no telemóvel, e as duas barras mais claras do gráfico de margem
(Baterias e Juntas). O teste só cobre as duas primeiras.

O teste não deixa piorar e imprime o valor em cada corrida. As saídas escritas
nele: escurecer o azul-claro para `#4B9BD1` (3,04 para 1, indistinguível a olho)
ou passar esses elementos para `azul-medio` (6,83 para 1). **Não mudar sem o Rui
decidir.** Se mudar, mudar em todos estes sítios: `tailwind.config.js`,
`index.css` (`--azul-claro`), os `#4FA3DC` escritos à mão no
`EsquemaIntegracoes.js` (setas e pontas) e a tabela `COR` do teste.

#### 8. O que só um browser verdadeiro confirma

O painel de pré-visualização do Claude não dispara observadores nem anima o
scroll (7.4). Por isso nunca foram vistos a funcionar de verdade:

- o botão flutuante, com os seus estados todos. A 10/09 o Claude pediu ao Rui
  para o confirmar com os próprios olhos; não ficou registado se o fez;
- o scroll suave do "Ver exemplos" e do índice dos exemplos;
- o SEO (ponto 5). A 16/09 verificou-se no painel com o desenho do ecrã
  simulado, que é o que um browser visível faz sozinho. Falta vê-lo num browser
  verdadeiro, depois de publicado.

Como testar, em 7.5.

#### 9. Pequenas coisas conhecidas, sem pressa

- Entre 1024 e 1279px o título do hero está a 36px (`lg:text-4xl`) e os títulos
  das secções a 48px (`lg:text-5xl`). A regra "o maior tipo na primeira dobra"
  só foi verificada a partir de 1280px. Não foi discutido com o Rui.
- A classe `.texto-sobre-video` continua definida no `index.css`, sem uso.
- O comentário da cor de alerta no `tailwind.config.js` fala das "duas linhas"
  do stock (era a versão de quatro artigos) e diz 5,16 para 1 (o valor
  calculado é 5,18).
- O admin mantém roxo e laranja em botões de ação, que já lá estavam antes deste
  trabalho (página interna). O contraste do admin nunca foi auditado ao vivo,
  porque exige login.
- A tabela de cookies da política de privacidade a 380px (ver 7.1).
- ~~O bloco `services:` do `translations.js`~~: **saiu a 25/09** (7.15), com o
  acordo do Rui.

#### 10. Próximo passo do fluxo, quando o Rui disser

Pull Request do `rui/site-branco` para o `main`, revisto pelo Henrique.
**Atenção:** enquanto isso não acontecer, o `main` está atrás do site público.
Publicar a partir do `main` faria o site voltar ao fundo preto.

#### 11. As pré-visualizações por página (WhatsApp, redes sociais, e quem abre sem JavaScript)

**Registado a pedido do Rui a 16/09. Não é para resolver sem ele decidir.**
**Feito em parte a 07/11, a pedido do Rui (7.32):** `/`, `/us`, `/faq` e
`/us/faq` já vêm desenhadas e com o cabeçalho certo. Faltam o contacto e a
política de privacidade.

**O problema:** o servidor devolve o mesmo `index.html` para todos os endereços,
e só o JavaScript sabe em que página se está. O WhatsApp, o LinkedIn, o Facebook
e afins não correm JavaScript: partilhar `/faq`, `/sobre` ou `/us/contact` mostra
sempre o título, a descrição e a imagem da página inicial em português. E quem
abre sem JavaScript vê a página em branco.

**O que seria preciso**, do mais pequeno para o maior:

1. **Um HTML por página, gerado no fim do build.** Depois do `npm run build`, um
   script copia o `build/index.html` para `build/faq/index.html`,
   `build/us/faq/index.html` e assim por diante, trocando em cada cópia o título,
   a descrição, as `og:` e `twitter:`, e acrescentando o canonical e os
   `hreflang` dessa página. A Vercel serve os ficheiros que existem antes de
   aplicar a regra que manda tudo para o `index.html`, e o React arranca igual.
   Resolve as pré-visualizações, não resolve a página em branco sem JavaScript.
   Obriga a:
   - pôr os títulos e descrições num ficheiro só, lido pelo `SEO.js` e pelo
     script (hoje estão no `SEO.js` e, os da página inicial, repetidos à mão no
     `index.html`);
   - acrescentar o script ao `buildCommand` do `vercel.json` da raiz;
   - confirmar como a Vercel trata `/faq` contra `/faq/` (opção `trailingSlash`);
   - com isso feito, o canonical e os `hreflang` podem voltar ao HTML de cada
     página, e o efeito do `SEO.js` deixa de ter de os criar.
2. **Pré-renderização com um browser no build** (tipo `react-snap`): guarda o HTML
   de cada página já desenhado, texto incluído. Resolve também a página em branco.
   Mais pesado, precisa de um Chromium no build da Vercel, e estas ferramentas dão-se
   mal com o Create React App 5 e o React 18.
3. **Mudar para uma ferramenta que gera as páginas no servidor ou no build**
   (Next.js, ou Vite com pré-renderização). É provavelmente o "Caminho 2" da nota
   do Henrique na secção 5. É a solução completa e a maior mudança.

Qualquer das três toca no build e no `vercel.json`: falar com o Henrique antes.
Uma imagem de partilha diferente por página é um passo à parte, e só faz sentido
depois de uma destas.

#### 12. A morada em Braga (DECIDIDO a 18/09: fica)

**A decisão do Rui, a 18/09:** a morada fica onde está, em todos os sítios. "A
morada diz onde a empresa está, não onde trabalha, e há sítios onde é
obrigatória." Não se apaga dos dados estruturados, nem da política de
privacidade, nem dos emails do backend. **A única coisa que saiu** (`bb60c3e`)
foi a frase do rodapé "Feito com tecnologia de ponta em Portugal 🇵🇹", em PT e
EN, sem nada no lugar (as chaves `footer.madeWith` e `footer.location` saíram do
`translations.js`). O "Braga, Portugal" do rodapé fica.

O que estava escrito a 16/09, antes da decisão:

O Rui decidiu a 16/09 que o site **não declara limite geográfico nenhum**: "Apaga
'serve Portugal e Brasil' e qualquer outra afirmação de onde a Nexugal trabalha,
nos dados estruturados e onde mais apareça. Não substituas por outra frase, nem
por Braga, nem por Portugal."

Saiu (`18a2135`): o `areaServed` (Portugal e Brasil) do JSON-LD; "em Braga,
Portugal" das descrições do `SEO.js` (página inicial e contacto, PT e EN), do
`index.html` (`description`, `og:description`, `twitter:description`,
`keywords`) e do `manifest.json`; e as quatro etiquetas de geolocalização do
`index.html` (`geo.region`, `geo.placename`, `geo.position`, `ICBM`), que só
existiam para "SEO local".

**Não saiu, porque é a morada da empresa e não uma afirmação de onde trabalha.
Ficou para o Rui decidir:**

- `SEO.js`: a morada no JSON-LD (`Organization` e `ProfessionalService`:
  `addressLocality` e `addressRegion` Braga, `addressCountry` PT) e as
  coordenadas (`geo`, 41.5518 e -8.4229). Nota: o Google pede morada num
  `ProfessionalService`; sem ela, esse bloco deixa de servir para resultados
  locais.
- `translations.js`, rodapé: `footer.contact.address` "Braga, Portugal" (PT e EN)
  e `footer.location` "Portugal", na frase "Feito com tecnologia de ponta em
  Portugal 🇵🇹".
- `PrivacyPolicyPage.js`: "Braga, Portugal" em "Responsável pelo Tratamento".
  É a identificação de quem trata os dados, que o RGPD exige.
- `backend/main.py`: os emails de prospeção dizem "consultoria tecnológica
  sediada em Braga". Território do Henrique.
- `AdminLeadsPage.js`: Braga como região de pesquisa do scraper. Página interna,
  não é afirmação nenhuma.

#### 13. A imagem de partilha está desatualizada e mal descrita (FEITO a 18/09, `dab9c1d`)

**Resolvido a 18/09:** o Rui mandou uma imagem nova (`nexugal-partilha-B-so-N.png`,
na pasta `site` dele: o N da Nexugal à esquerda e um círculo azul a sair pela
direita, em fundo branco). Entrou como
`frontend/public/images/nexugal-partilha.png`, PNG verdadeiro de 1200 × 630px e
110 KB, igual byte a byte ao original, e o `og-image.png` saiu do repositório.
As três etiquetas que apontavam para a antiga (`og:image`,
`og:image:secure_url`, `twitter:image`) apontam para a nova, e o tipo e as
medidas declarados (`image/png`, 1200 × 630) passaram a bater certo com o
ficheiro. **Nome novo de propósito:** o WhatsApp e as redes guardam a imagem
pelo endereço, e com o mesmo nome continuariam a mostrar a antiga.

Como estava antes, `frontend/public/images/og-image.png`:

- é o desenho antigo: fundo preto, néon ciano, "Consultoria Tecnológica" e
  "Desenvolvimento Web · Cibersegurança · Cloud · IA · Dados";
- **é um JPEG com nome `.png`**, de 1024 × 1024px; as etiquetas dizem
  `image/png` e 1200 × 630px (`og:image:type`, do Henrique, e
  `og:image:width` e `og:image:height`). Algumas redes recortam ou ignoram uma
  imagem que não bate com o que as etiquetas dizem.

Não discutido com o Rui. Precisa de uma imagem nova, de 1200 × 630px, no estilo
branco, e de acertar as etiquetas com o Henrique.

#### 14. Restos de texto antigo no cabeçalho, fora do que foi pedido a 16/09 (FEITO em parte a 18/09)

A 18/09 o Rui pediu os títulos (tabela em 7.7), o Sobre no sitemap, a marca em
"Nexugal" em todos os títulos e descrições, e o `manifest.json` novo (7.8);
estão feitos. O resto continua como estava, não discutido com ele (o ponto do
`manifest.json`, mais abaixo, ficou resolvido no `2ed76ff`):

- **As descrições das outras páginas** no `SEO.js` (o Rui pediu só os títulos):
  a da FAQ ainda fala de "desenvolvimento web, cibersegurança, cloud, IA"; a do
  contacto promete que "a nossa equipa responde em 24 horas"; a do Sobre (do
  Henrique) fala de "paixão por transformar empresas através da tecnologia,
  cibersegurança e inovação".
- **O `name` e a `description` do `manifest.json`** ainda dizem "Consultoria
  Tecnológica" e listam os serviços antigos (a 18/09 o Rui pediu só o travessão
  e a língua). É o nome que aparece se alguém instalar o site como aplicação.
- **`keywords`** do `index.html`: ainda a lista dos serviços antigos, com inglês
  ("IT consulting, web development, cybersecurity"). O Google ignora esta etiqueta.
- **O JSON-LD de serviços** (`serviceSchema`) só existe em português e aparece
  também em `/us`. E "Proteção completa dos seus dados" é o tipo de promessa
  absoluta que o Rui tirou da FAQ; a 16/09 só se corrigiu o vocabulário, por
  instrução dele.
- **O `sitemap.xml`** ganhou `/sobre` e `/us/about` a 18/09 e tem agora as dez
  páginas públicas. Só a página inicial declara `x-default` no sitemap (as
  páginas declaram-no todas, desde 16/09); não é contradição, é só incompleto.

### 7.3 Decisões que valem para o futuro

Coisas que não se adivinham olhando para o código e que alguém de fora é capaz
de querer "arrumar".

**O Rui substituiu várias destas a 16/12/2026, com a página inicial nova (7.48):**
o esquema de convergência no hero, um desenho diferente em cada bloco de
exemplos, o título e o cartão do hero, o botão "Entre em contacto" do fecho dos
exemplos, e onde se esconde o botão flutuante. Ficam escritas porque os
componentes antigos ainda estão na pasta. As outras continuam a valer.

#### O esquema de convergência é exclusivo do hero

O argumento da primeira dobra é este: a informação anda espalhada por vários
sítios e passa a juntar-se num só. O leque de setas a convergir no N é esse
argumento desenhado, e é a assinatura do site. Nas palavras do Rui, "o leque de
setas é o argumento todo do esquema".

A primeira versão da secção de exemplos pôs o mesmo esquema nos seis blocos, e o
Rui mudou a decisão: "seis blocos com o mesmo esquema leem-se como um só repetido
seis vezes, e o primeiro repete o esquema do hero. A decisão muda: cada bloco
passa a ter o seu próprio desenho, e o esquema de setas fica exclusivo do hero."

O mesmo raciocínio explica a maqueta A do telemóvel. Antes, a 380px, as origens
eram barras da largura toda, encostadas umas às outras, e só cabia uma seta, a de
baixo: lia-se "o WhatsApp entra no N" em vez de "estas quatro entram no N". O
Rui pediu uma seta por origem, "a história tem de ser a mesma nas duas larguras".
O Claude desenhou três maquetas: A (fila de peças com leque a descer), B (coluna
estreita de caixas com o leque ao lado) e C (calha em ramo). Recomendou a B; o
Rui escolheu a A.

Nessa altura a exigência era aguentar três, quatro ou cinco origens "sem se
reinventar", porque o esquema ia servir também os blocos de exemplos. É daí que
vêm as medidas para cinco origens em `FILA`. A maqueta A tem um limite conhecido
e aceite: com cinco origens as peças descem a 57px e os nomes a 10px, e
"WhatsApp" ocupa 51 desses 57. Um nome como "Transportadora" não cabe. **Nesse
dia a saída não é encolher mais, é mudar de disposição**, provavelmente para uma
coluna de caixas com o leque ao lado (a antiga maqueta B), que aguenta qualquer
número de origens e qualquer comprimento de nome. Está escrito num comentário
por cima de `FILA`.

#### Cada bloco de exemplos tem um desenho diferente

Consequência direta do ponto anterior. Cada desenho é moldado à história que o
bloco conta: papel a virar dados, uma conversa, dois números que não batem certo,
uma barra que atravessa o zero. **A unidade vem da paleta, da letra e do estilo
das caixas, não de os desenhos serem iguais.** O lado alterna de bloco para bloco
e as alturas são diferentes de propósito, para o olho não se instalar. Não
uniformizar.

Para o futuro, isto quer dizer que **um bloco novo obriga a um desenho novo**:
acrescentar a função em `VisuaisExemplos.js` e o nome no mapa `VISUAIS`. Não há um
molde genérico, e é de propósito. Se o nome em `visual` não existir, o bloco sai
sem desenho em vez de partir a página.

Cada desenho empilha à sua maneira no telemóvel (ver 7.1): são quatro problemas
diferentes, e o Rui pediu uma solução para cada um.

A ordem dos blocos também é deliberada. Foi fixada pelo Rui; o guião v2 dava o
princípio: "o mais forte abre, o mais forte fecha, o mais fraco fica ao meio".

#### A cor de alerta só entra onde alguma coisa está mal

Regra do Rui: "A cor de alerta usa-se apenas nos blocos 3 e 4, e apenas no que
está mal. Não a espalhes."

A razão: é a única cor de aviso do site inteiro, e por isso pesa. Onde aparece, o
olho vai. Hoje está em dois sítios, e só no que está errado: os dois números do
stock que não batem certo e a barra do artigo a dar prejuízo. Usá-la para
decorar, ou para chamar a atenção para uma coisa que está bem, faria os problemas
verdadeiros perderem-se no meio. O comentário no `tailwind.config.js` diz-o à
maneira dele: "Se aparecer em mais algum sítio, está a mentir."

#### O texto vai em HTML, não dentro do SVG

Todo o texto vem do `translations.js`, em português e em inglês, com
comprimentos diferentes. Texto dentro de um SVG tem coordenadas fixas: não quebra
linha, transborda a caixa sem avisar quando a versão inglesa é mais comprida
("NA LOJA/ARMAZÉM" passa a "IN THE SHOP/WAREHOUSE", "NO PROGRAMA" a "IN THE
SYSTEM"), ignora o tamanho de letra que a pessoa escolheu no browser, é mal lido
por leitores de ecrã, e a 380px parte-se.

Por isso: **SVG só para o que é desenho** (setas e pontas, pilha de papéis, sinal
de diferente, eixo do gráfico), **HTML para o que é texto** (caixas de origem,
cartões, tabela, bolhas de conversa, rótulos, números, etiquetas das barras),
desenhado para parecer o mesmo.

Foi uma decisão do Claude contra a referência: o `nexugal-exemplos-v3.html` punha
o texto todo dentro do SVG, e o pedido dizia "Todos em SVG". Foi reportada ao Rui
com as razões a 10/09, e ele registou-a como decisão a 14/09. A regra já estava
escrita no cabeçalho do `EsquemaIntegracoes.js`. A única exceção é a palavra
decorativa "FATURA" desenhada na pilha de papéis (campo `papelEtiqueta`).

#### O botão flutuante só se esconde na secção final

Nas palavras do Rui: a secção final "já é um convite ao contacto em grande, e ter
os dois no mesmo ecrã são dois botões iguais a competirem".

**Não se esconde perto do "Entre em contacto" do fecho dos exemplos**, apesar de
ficarem perto um do outro. O Claude levantou a questão a 10/09 e o Rui decidiu,
sabendo disso: "aparecer e desaparecer duas vezes no mesmo scroll seria pior".

Decide com `IntersectionObserver` sobre os elementos, e não com uma posição de
scroll em pixels, também por instrução do Rui: uma posição fixa "parte quando o
hero mudar de altura". E o hero muda: entre telemóvel e computador, e com o
número de origens do esquema.

#### Os rótulos são tarefas, não setores

O primeiro guião (`guiao-exemplos-site-nexugal.md`, 09/09) tinha um painel por
linha de serviço, e cada um contava o exemplo com uma empresa fictícia de um setor
("Confeções Vale do Ave, Lda. (têxtil)", por exemplo), com as ferramentas e "a
linguagem daquele setor". O guião v2 (10/09) trocou por tarefas e escreveu a
regra: "**Nada de setores.** Nem no índice, nem nos títulos, nem em legendas.
Nenhum bloco nomeia têxtil, metalomecânica ou o que quer que seja. As empresas
fictícias saíram todas."

Porquê. O guião v2 liga os blocos ao hero: "O cartão do hero mostra quatro linhas
de origens diferentes: faturas, stock, vendas e pedidos. Cada bloco desta secção
pega numa dessas linhas e vai ao fundo dela." Com os quatro blocos de hoje a
correspondência é direta: faturas dá Contabilidade e faturação, pedidos dá
Pedidos de clientes, stock dá Stock e compras, vendas dá Números do negócio. Um
bloco organizado por setor partia essa ligação.

A outra razão não está escrita por extenso, mas lê-se no guião: o subtítulo de
então falava de situações "que se repetem em quase todas as empresas" (o
subtítulo saiu a 11/09, a razão fica), e o bloco que abre foi escolhido por ser
"a dor mais universal e a mais fácil de reconhecer em dois segundos". Um exemplo
com setor diz a quem é de outro setor "isto não é para si"; uma tarefa deixa
qualquer gerente reconhecer-se.

Regras do mesmo guião, que valem para textos novos:

- **Cada bloco começa pela dor, em linguagem de gerente**, "uma frase que um
  gerente diria em voz alta". O rótulo da tarefa fica pequeno por cima. O nome
  da linha de serviço não aparece em lado nenhum.
- Números realistas e com resto: "Nada de 100, 500 ou 10 000".
- Os números dos exemplos são diferentes dos do hero: "Repetir os mesmos valores
  faria parecer erro em vez de aprofundamento."
- Nenhuma frase promete mais do que a Nexugal entrega hoje.

Nota: os fornecedores na tabela do bloco 1 (Malhas do Ave, Tintex, Fios e Cores)
vêm tal e qual da referência v3. São fictícios e soam a têxtil. Não foram mudados
por iniciativa própria; se incomodarem, é decisão do Rui.

#### Outras decisões já tomadas (não reabrir sem o Rui)

- **O título do hero fica em três linhas acima de 1280px.** "Decisão tomada, o
  assunto fecha." A 1280px, "Deixe a sua empresa" precisa de 508px a 48px, o
  esquema de 368 e o cartão de 265 para "47 faturas lançadas, 2 por rever" numa
  linha: 1141px numa linha de 1104. Faltam 37px. Baixar o título punha-o abaixo
  dos títulos das secções (contra a regra da primeira dobra), e o esquema já tinha
  encolhido duas vezes. O Rui: "Não encolhas o esquema pela terceira vez, não
  baixes o corpo do título, não apertes o espaço entre colunas. Nada muda."
- **O cartão do hero** tem de ter, a 1440 e a 1920px, "47 faturas lançadas, 2 por
  rever" numa linha e a legenda numa linha. O contentor do hero não fica mais
  largo do que o das outras secções.
- **A bandeira dos Estados Unidos no cabeçalho fica como está** (troca de língua).
- **O "suporte técnico contínuo 24/7" da FAQ fica**, e o resto da FAQ, para lá das
  quatro correções, não se toca.
- **A Avaliação e a Proposta não têm custo** (Rui, 02/10/2026). A Avaliação é
  gratuita e sem compromisso, a Proposta que sai dela também, e o cliente só paga
  se aceitar avançar. A "primeira consulta" de que a FAQ falava é a própria
  Avaliação: não há uma conversa à parte antes dela. Texto novo sobre preços ou
  sobre o primeiro contacto segue isto (7.20).
- **Mudou a 10/11/2026 (7.40): o site diz onde a Nexugal trabalha**, "Estamos na
  zona Norte de Portugal e trabalhamos com empresas de todo o país e também do
  estrangeiro.", no "O nosso percurso", numa pergunta da FAQ e no `areaServed`
  (Portugal e `Worldwide`) dos dados para o Google. O resto deste ponto é o que valia antes.
  **A 07/12/2026 a frase saiu do site, a pedido do Rui** (7.44): do "O nosso
  percurso" e da FAQ. O `areaServed` ficou.
- **A FAQ não declara limite geográfico nenhum.** A 16/09 a decisão alargou-se
  ao site todo: nenhuma afirmação de onde a Nexugal trabalha, "nem Braga, nem
  Portugal", e nada no lugar do que sai. **A morada da empresa fica** (18/09): nos
  dados estruturados, no rodapé, na política de privacidade e nos emails do
  backend. Saiu só a frase "Feito com tecnologia de ponta em Portugal" (7.2,
  ponto 12).
- **Página inicial, para o Google e o WhatsApp (16/09):** título "Nexugal",
  descrição "Reformulação de operações com gestão implementada", e "Menos tarefas
  repetidas. Mais tempo para o que importa." no texto alternativo da imagem de
  partilha, no lugar de "Codificando o Amanhã". (A descrição mudou a 05/10:
  "Automação de processos para empresas. Tempo para o negócio crescer.
  Contabilidade, apoio ao cliente, stock, faturação e mais, sem trabalho
  manual.", 7.27. O título e o texto alternativo ficaram. O texto alternativo
  mudou a 07/11, com a imagem nova: "Nexugal. A sua empresa em piloto
  automático.", EN "Nexugal. Your business on autopilot.", 7.32.)
- **Os serviços do JSON-LD ficam** (16/09), mesmo sem cartões na página, e o
  "24/7" também. Eram seis; a 16/12 saiu a cibersegurança, de todo o site (7.46).
- **O Sobre é uma página à parte** (16/12/2026, 7.46). Substitui a decisão de
  02/10/2026 de o ter na página inicial (7.18).
- **Rótulos do stock (16/09):** NO PROGRAMA 19, NA LOJA/ARMAZÉM 12 (EN IN THE
  SYSTEM, IN THE SHOP/WAREHOUSE). O inglês leva um ponto de quebra invisível
  depois da barra (18/09, escolha do Rui entre três saídas): o texto não muda,
  só ganha onde partir.
- **Imagem de partilha (18/09):** `images/nexugal-partilha-2.png`, feita pelo
  Rui, com o logótipo e o nome no quadrado central, porque o WhatsApp corta a
  imagem a quadrado (7.10). **Uma imagem nova entra com nome novo** (7.4): o Rui
  confirmou-o a 18/09, quando a segunda versão chegou com o mesmo nome da
  primeira, já publicada.
- **A marca escreve-se "Nexugal"; "NEXUGAL" só no logótipo** (18/09). Nas
  palavras do Rui: "O logótipo escreve-se em maiúsculas espaçadas porque é um
  desenho. Num separador do browser e num resultado do Google, maiúsculas
  leem-se como se estivéssemos a gritar." Aplicado a tudo o que o Google, o
  separador e as partilhas mostram (títulos, descrições, nome do site, nomes nos
  dados estruturados, `manifest.json`), e depois, no mesmo dia, ao texto das
  páginas (7.9). Hoje "NEXUGAL" só existe no logótipo, e no admin, no chatbot
  desligado e no backend, que ficaram de fora (7.9). Texto novo com a marca
  escreve-a "Nexugal".
- **A linha órfã do "Como trabalhamos" no telemóvel fica como está.** (Deixou de
  existir a 02/10: os passos passaram a linha do tempo, com a linha a ligar os
  círculos, a pedido do Rui, 7.18.)
- **Botões:** o do fecho dos exemplos diz "Entre em contacto"; o do hero e o
  flutuante dizem "Falar connosco". (O do convite final diz "Iniciar Conversa" e
  o da página da FAQ "Fale Connosco"; não foram objeto de decisão.)
- **Logótipos de outras empresas:** nenhum no hero. Na secção de exemplos, só na
  tira do fim, a cinzento e discretos (o guião v2 regista que o Rui preferia os
  logótipos só na tira, e não dentro das caixas dos esquemas). Se faltar o
  ficheiro, a entrada fica como nome escrito: nada de substitutos inventados nem
  de imagens de outro sítio. Os ficheiros devem vir das páginas oficiais das
  marcas (lista de verificação do guião v2).
  **Uma ferramenta só entra na tira depois de existir capacidade real de a
  integrar**: "A tira cresce, não se enche à partida."
- **Textos:** copiar dos ficheiros do Rui. "Não melhores frases, não arredondes
  números, não inventes."
- **Estilo, em todos os pedidos:** português de Portugal; nunca travessões, usar
  vírgulas; "IA", nunca "AI"; todo o texto visível no `translations.js`, em
  português e em inglês; auditoria de contraste no fim de cada lote.
- **Método, em todos os pedidos:** "Se alguma coisa não encaixar, para e diz. Não
  improvises à volta." Várias vezes o Claude parou e perguntou (a pergunta das
  regiões, o título contra o cartão, o transbordo do stock), e foi assim que o
  Rui quis.

#### De onde vêm os textos

Os pedidos e as referências do Rui estão fora do repositório, na pasta
`C:\Users\ruipe\OneDrive - Universidade do Minho\Ambiente de Trabalho\Consultor\site\reformulação do site\`:

- `guiao-exemplos-site-nexugal.md`: o primeiro guião (09/09), com um painel por
  linha de serviço e uma empresa fictícia de um setor em cada um. Nunca foi
  construído. O pedido era um ramo `rui/exemplos-servicos` a partir do
  `rui/frontend`, reaproveitando um destaque de linha ativa ligado ao scroll, e o
  Rui mandou parar e reportar antes de escrever código. O Claude reportou que
  esse estado não existia, que o ramo `rui/frontend` já não existia e que a
  metade direita do hero não estava vazia. O pedido seguinte do Rui já foi outro,
  o `rui/site-branco`, a partir do `main`.
- `guiao-exemplos-v2.md`: regras da secção e os seis blocos (10/09).
- `nexugal-exemplos-v3.html`: a referência dos quatro blocos (10/09).
- `logos/`: os logótipos da tira (11/09).

Nas afinações, o Rui escreveu as frases novas diretamente nos pedidos. As
versões inglesas foram escritas pelo Claude e mostradas ao Rui.

### 7.4 Armadilhas que vão morder outra vez

#### O site público já é este ramo, e publica-se à mão

**Esta armadilha acabou a 25/09** (7.16): o `rui/formulario-erros` foi junto ao
`main`, e o site passou a ser publicado do `main`. Já não há ramos atrasados à
espera, e publicar do `main` deixou de devolver o site ao fundo preto.
**Continua a valer confirmar em que ramo está a pasta antes de publicar**
(`git branch --show-current`): deve dizer `main`.

O que valia até lá, e explica o histórico: o nexugal.com mostrava o
`rui/velocidade` desde 22/09, e antes disso o `rui/site-branco`. Publicar do
ramo errado tirava ao site o trabalho que ele não tinha.

Até 21/09: o nexugal.com mostrava o `rui/site-branco` (7.0), e o `main` estava atrás: **quem
publicar a partir do `main` faz o site voltar ao fundo preto.** Uma publicação à
mão (`vercel --prod`) leva o que estiver na pasta, incluindo o que ainda não foi
commitado. Foi o que aconteceu a 13/09: o site diz ter saído do commit
`d3f292e`, mas já traz o texto e a fotografia do Sobre, que só foram commitados
no `4e00f5f` (às 19h23; uma cópia da página em cache já os mostrava às 19h22).
Ainda hoje o site diz ser `d3f292e` e mostra `4e00f5f`. Commitar antes de
publicar. E a marca
`VERCEL_GIT_COMMIT_REF` no site não prova que a Vercel esteja ligada ao GitHub
(secção 6).

#### O SEO.js e o react-helmet-async

A história está em 7.2, ponto 5. As lições:

- **O SEO só se verifica no build de produção, abrindo cada página pelo
  endereço.** Nunca no `npm start`, nunca só navegando pelo menu.
- **A biblioteca só escreve quando o browser desenha o ecrã.** Num separador
  escondido, ou no painel do Claude escondido, não escreve nada: os `hreflang` e
  o JSON-LD não aparecem, e parece uma avaria intermitente. Antes de concluir que
  está partido, ver `document.hidden` (7.2, ponto 5, tem o remendo para testar).
- **Cada etiqueta do cabeçalho tem um só sítio que a escreve** (tabela em 7.2,
  ponto 5, e no topo do `SEO.js`). Pôr a mesma etiqueta em dois sítios volta a
  repeti-la, sem erro nenhum à vista. Em particular: **não voltar a pôr canonical
  nem `hreflang` no `public/index.html`**, que é o mesmo ficheiro para todas as
  páginas.
- **O título e a descrição da página inicial estão escritos duas vezes**: no
  `SEO.js` e, à mão, no `public/index.html`, que é o que o WhatsApp lê. O mesmo
  para o texto alternativo da imagem, em português. Mudar um obriga a mudar o
  outro.

#### A FAQ esteve escrita em dois sítios

Até 10/09 as perguntas da FAQ estavam no `translations.js` e outra vez, à mão, no
`SEO.js` (16 perguntas), para o JSON-LD. Quem corrigisse só um dos ficheiros
deixava o ecrã a dizer uma coisa e o JSON-LD a dizer outra. Esteve à beira de
acontecer: as quatro correções de 10/09 tiveram de ser aplicadas nas duas cópias,
e o Rui pediu a fonte única por isso. Hoje o `SEO.js` lê
`translations[lang].faq.items`, e continuava a ler depois das alterações do
Henrique. **Não voltar a escrever perguntas dentro do
`SEO.js`.** Uma pergunta nova entra só no `translations.js` e aparece nos dois
sítios.

#### Ids repetidos em SVG

As setas do esquema do hero usam pontas definidas em `<marker>`, e os ids eram
fixos: `ponta-clara` e `ponta-media`, com quatro cópias de cada no documento. O
`url(#ponta-clara)` resolve sempre para a primeira, e essa vivia dentro da versão
de ecrã grande do esquema, que a 380px está em `display:none`. Resultado: **no
telemóvel as setas ficavam sem ponta**, riscos soltos. Confirmou-se dando ids
únicos por JavaScript, e as pontas apareceram logo.

Resolvido com `useId`, no `usePontas` do `EsquemaIntegracoes.js`. **Qualquer SVG
novo com `<defs>` (marker, gradient, mask, clipPath, filter) tem de ter ids
únicos**, pelo mesmo motivo.

#### O painel de pré-visualização do Claude não é um browser completo

- **Não dispara `IntersectionObserver` nem `ResizeObserver`.** Nem o aviso
  inicial: testou-se com um elemento parado no meio do ecrã e não chegou um único
  aviso. Tudo o que depende deles (o botão flutuante) fica parado no estado
  inicial.
- **Não anima o scroll suave.** `scrollIntoView({ behavior: 'smooth' })` não mexe.
- **`getComputedStyle(elemento).opacity` deu valores falsos**, e as capturas de
  ecrã com a página descida vêm às vezes em branco ou deslocadas.
- **Com o painel escondido, `innerWidth` é 0**: medições e auditorias não dão
  nada que se aproveite (visto a 14/09). **Mas com uma largura emulada**
  (`resize_window` com largura e altura) a largura é a pedida, mesmo escondido, e
  as medições e a auditoria valem (confirmado a 15 e 16/09).
- **Escondido, não desenha o ecrã**: `requestAnimationFrame` nunca dispara, e
  tudo o que espera por ele fica parado. É o caso da biblioteca do SEO (7.4, "O
  SEO.js e o react-helmet-async").
- **As capturas de ecrã escondido vêm deslocadas**, mesmo com a página no topo e
  as secções de cima escondidas (16/09). Medir em vez de capturar.
- **Medidas de "antes" e "depois" só se comparam na mesma escala** (visto a
  03/10, 7.23). O painel encolhe a largura emulada para caber, e o
  `devicePixelRatio` muda de uma medição para a outra (viram-se 1, 1,25, 1,75 e
  2 na mesma hora). Um contorno de 1px arredonda aos píxeis reais (0,8px a 1,25,
  0,57px a 1,75), e tudo o que está dentro dele mexe décimas de píxel. Guardar o
  `devicePixelRatio` com cada medição, e repetir a que não bater.
- **Mudar a largura com a página aberta arranca as transições, e elas ficam
  paradas no início** (visto a 03/10, 7.24). Uma caixa que muda de altura ou de
  visibilidade com a largura (o "Ler mais" do "Quem somos", que só fecha abaixo de
  md) fica no estado de partida, como se a classe do computador não contasse:
  `getAnimations()` mostra-as `running` com `currentTime` 0. Não é avaria. Depois
  de mudar a largura, recarregar a página, ou acabar as animações à mão
  (`finish()`), antes de medir. O mesmo com um estilo mudado à mão numa peça
  com `transition-all` (visto a 18/10): o valor calculado fica no de partida
  até ao `finish()`.
- **Escondido, não avisa a página de que o tamanho mudou** (visto a 17 e
  18/10, 7.28 e 7.29): não chega nenhum `resize` nem nenhum aviso do
  `matchMedia`, e o que se mede em `vh` (`h-screen`) fica com a altura de
  antes. Medir cada tamanho com a página carregada já nele. O que reage à
  mudança testa-se pondo no lugar do `matchMedia`, antes de a página arrancar,
  um que guarde os ouvintes, e chamando-os à mão.
- O `.claude/launch.json` (fora do git) tem duas configurações: `nexugal-frontend`
  (`npm start`, porta 3000, ou outra se estiver ocupada) e `nexugal-build` (serve
  a pasta `frontend/build` na porta 4173, com `npx serve -s`).

Como se contornou:

- Botão flutuante: instalou-se no browser um substituto do `IntersectionObserver`
  baseado em eventos de scroll, com as mesmas margens, e forçou-se o componente a
  montar outra vez indo a outra rota e voltando. Confirmaram-se os sete estados:
  topo (escondido), passado o hero (visível), meio do site (visível), secção final
  a entrar (escondido), dentro da secção final (escondido), a subir outra vez
  (visível), de volta ao topo (escondido). **A lógica ficou provada, o
  comportamento real não** (7.2, ponto 8).
- Estados dos componentes: ler as classes (`opacity-100`, `opacity-0`) em vez da
  opacidade calculada.
- Capturas: esconder por JavaScript as secções de cima, para o que interessa
  ficar no topo, e capturar com a página no topo.
- Saltos do índice: chamar `scrollIntoView({ behavior: 'auto' })` e medir onde o
  alvo fica.

#### Código que ficou de propósito sem uso

Não apagar sem o Rui decidir.

- `src/hooks/useRevealOnScroll.js`: não é importado em lado nenhum. É a entrada
  animada das secções ao chegar ao ecrã, retirada a pedido antes deste trabalho;
  ficou afinada para o dia em que voltar (diz-o o comentário no topo).
- `src/components/Entrada.js`: é usado, mas não anima nada, só devolve um `div`.
  Ficou para as secções não terem de ser todas remexidas se a entrada animada
  voltar, e por isso aceita e ignora a propriedade `atraso`.
- `src/utils/entrada.js` (ramo `rui/velocidade`, 21/09): a entrada com fade que
  o hero usava para o subtítulo, os botões e o esquema, à espera do título. Saiu
  do hero porque atrasava a página composta 1,5 s num telemóvel (7.11). Se uma
  entrada animada voltar ao topo da página, não a pôr à espera de nada.
- No `EsquemaIntegracoes.js`: as medidas `FILA.de5` (só entram com mais de quatro
  origens, e o hero tem quatro), a linha de entrega opcional, o número de origens
  variável e o realce marcado à mão. Genéricos de propósito (7.3).

#### Outras armadilhas pequenas mas reais

- **O Tailwind só gera as classes que estão escritas por extenso no código.**
  Montar `'lg:' + 'hidden'`, ou escolher o ponto de corte juntando texto, não dá
  erro nenhum: simplesmente não há CSS. Ver o caso do `Seta` em 7.2, ponto 1.
- **A regra dos números a negrito no cartão do hero** (`comNumeros`, no
  `EsquemaIntegracoes.js`; os cartões dos exemplos não a usam, o número vem num
  campo próprio): sem asteriscos numa linha, todos os números dessa linha levam
  peso; com asteriscos em qualquer parte da linha, só o marcado leva peso e o
  resto fica normal. A regra nasceu de uma linha do
  guião v2, "1 repetida, já lançada a 12/08", em que o 1 tinha peso e a data não:
  a procura automática partia "12/08" em dois números a negrito. Hoje só a nota do
  stock do hero usa asteriscos (`*8/09*`, `*2 dias*`).
- **Os realces levam `whitespace-nowrap`**, para "2 dias" e "3 à espera de si" não
  se partirem com a última palavra sozinha na linha seguinte.
- **O botão flutuante depende de três ids** (desde 17/12, 7.48): `home` no
  `Topo.js`, `restaurantes` no `Restaurantes.js` e `contacto-final` no
  `CallToAction.js`. Mudar o nome de um deles não parte nada à vista: o botão
  simplesmente deixa de aparecer, ou aparece por cima do telemóvel de uma
  fotografia. Os ids estão em constantes no topo do `BotaoContactoFlutuante.js`.
- **Um logótipo novo na tira entra também no mapa `PROPORCAO`**, no
  `Integracoes.js`, com a largura e a altura do ficheiro (7.48). Sem isso a tira
  muda de altura quando ele carrega, e o FAQ do menu para ao lado da secção.
- **O id de cada exemplo é também o nome da fotografia dele** (7.48): o
  `exemplo-stock` mostra `images/inicio/exemplo-stock-640.webp`, `-1000` e
  `-1400`. Mudar o id, ou juntar um exemplo, obriga a ter lá os ficheiros.
- **O "Como trabalhamos" do rodapé depende do id `processo`**, na secção do
  `Process.js` (7.46). Mudar-lhe o nome não dá erro nenhum: a ligação
  simplesmente deixa de descer.
- **O menu de cima está no limite aos 1024px** (7.29). Em português pede 713px,
  e aos 1024px sobram 42px entre o logótipo e o HOME. Um item novo, ou um texto
  mais comprido, parte-o outra vez sem erro nenhum à vista: refazer a conta e,
  se for preciso, subir o corte (`lg:` nos três sítios do `Header.js` e no
  `matchMedia` que fecha o menu). **Desde 04/12 (7.42)**, com o item da
  NexuFood e "EXEMPLOS" no lugar de "EXEMPLOS DE SERVIÇOS", pede 678px em
  português, com os itens a 32px uns dos outros até 1279px (40px a partir daí),
  e aos 1024px sobram 77px (88px em inglês). **Desde 17/12 (7.48)**, com o menu
  novo e 28px entre itens (36px a partir dos 1280px), sobram 79px (86px em
  inglês).
- **O menu e o rodapé já não vivem só na página inicial** (7.42): a página da
  NexuFood usa os dois. Uma ligação nova a uma secção (`#qualquer-coisa`) passa
  pelo `ancora()` do `useAncora`, como as outras; escrita à mão, na página da
  NexuFood não leva a lado nenhum, sem erro à vista. E a bandeira só fica na
  mesma página se a página estiver em `PARES`, no `LanguageContext.js`; senão
  leva à página inicial da outra língua.
- **A marca "[NexuFood]" dos contactos está na mensagem, não num campo** (7.42).
  O script da folha só grava os campos que conhece. Um campo novo obriga a
  mudar o script e a implantá-lo outra vez (7.36).
- **Nos testes com o Playwright, não ler o corpo da resposta do script da
  folha** (`response.text()` num `waitForResponse` ao `script.google.com`): a
  resposta vem por um redirecionamento e a leitura nunca acaba. A ferramenta
  ficou presa 30 minutos, duas vezes, a 04/12. Para saber o que o Google
  respondeu, fazer o pedido dentro da página (`fetch` num `evaluate`) com um
  limite de tempo, ou olhar para o que o formulário mostra.
- **Há browsers com o redirecionamento antigo do `/sobre` guardado** (7.46).
  Entre 03/10 e 16/12/2026 a Vercel respondeu ao `/sobre` com um 308, que é permanente, para `/#sobre`. Por isso a passagem do `/#sobre` para a página
  (`useSobreAntigo.js`) faz-se com a navegação do react-router, **nunca com
  `window.location`**: esses browsers ficavam em ciclo entre os dois endereços.
  Pela mesma razão, as ligações ao Sobre são `Link`, e não `<a href>`. Não
  voltar a pôr um redirecionamento do `/sobre` no `vercel.json`.
- **Os nomes das fases do "Como trabalhamos" estão escritos duas vezes** no
  `translations.js`: nos passos (`process.steps`) e na resposta da FAQ sobre o
  processo, que os repete por extenso, em PT e em EN. A resposta sobre os prazos
  diz também em que fase se diz o que fica pronto e quando (7.19). Mudar uma fase
  obriga a mudar as três.
- **O aviso de cookies tem de continuar a anunciar-se** (`anunciarAviso`, de
  `utils/avisoCookies.js`). O botão flutuante começa por assumir que o aviso está
  no ecrã sempre que ainda não há resposta guardada. Se o aviso deixar de
  anunciar que saiu, o botão fica escondido nessa visita, sem erro nenhum à
  vista.
- **O menu de telemóvel tem de continuar a anunciar-se** (`anunciarMenu`, de
  `utils/menuTelemovel.js`, chamado no `Header.js`). É assim que o aviso de
  cookies sabe que tem de sair do ecrã com o menu aberto (7.30). Se o menu
  deixar de anunciar, o aviso volta a ficar por cima dele e a apanhar os
  toques, sem erro nenhum à vista. **Ao esconder o aviso, não mexer no
  `visible`:** é ele que diz ao botão flutuante se o aviso está por responder.
- **Cores escritas à mão fora dos tokens:** `#4FA3DC` e `#1B5AA8` nas setas e
  pontas do `EsquemaIntegracoes.js`; cinzentos (`#E3EAF3`, `#C9D6E6`, `#8FA0B8`,
  `#D5E0EC`, `#E8EEF6`, `#EFF4F9`) e o `#DCE5EF` (o mesmo valor do token
  `linha`, no contorno das folhas) na pilha de papéis e nas barras por preencher
  do `VisuaisExemplos.js`; o degradê da `MancaFundo` no `Hero.js`, com os valores
  dos três azuis. Se um token mudar, procurar também o hexadecimal.
- **Nem todo o texto visível está no `translations.js`.** A política de
  privacidade tem os textos PT e EN escritos no próprio ficheiro (cerca de 30
  pares `pt ? '...' : '...'`), e há mais frases assim no `ContactPage.js`
  (mensagens de erro e "Enviar outra mensagem"), no `FAQPage.js` ("Não encontrou
  a resposta que procura?" e o botão "Fale Connosco"), no `Footer.js`
  ("Contacto") e no `Header.js` (o texto alternativo da bandeira). O `SEO.js` tem
  escritos no próprio ficheiro os títulos e as descrições de todas as páginas, os
  nomes do caminho de navegação e o texto alternativo da imagem de partilha.
  Antes de mudar uma frase, procurar onde ela está.
- **Apóstrofos no inglês.** O `translations.js` usa plicas simples: "someone's"
  tem de ir como `someone\'s`, senão o build parte.
- **O `\u200B` no rótulo inglês do stock** (`'IN THE SHOP/\u200BWAREHOUSE'`) é
  um ponto de quebra invisível, escrito como código para se ver no ficheiro. Não
  é lixo: sem ele, "SHOP/WAREHOUSE" não parte na barra e sai da coluna do número
  a partir de 1280px (7.7). Há um comentário por cima.
- **A imagem de partilha muda com nome novo, nunca por cima da antiga.** O
  WhatsApp, o Facebook e o LinkedIn guardam a imagem pelo endereço durante dias
  ou semanas. E o tipo e as medidas nas etiquetas (`og:image:type`,
  `og:image:width`, `og:image:height`) têm de bater certo com o ficheiro: a
  antiga dizia PNG de 1200 × 630 e era um JPEG de 1024 × 1024. Confirmar com
  `file` no Git Bash.
- **As opções de "Como soube de nós" são também dados.** O texto da opção
  escolhida, na língua do formulário, vai para o backend no campo `service`, fica
  guardado na base de dados, aparece na tabela do admin e sai no email de cada
  contacto (7.9). Mudar o texto de uma opção muda o que chega a quem recebe os
  emails, e os contactos antigos ficam com o texto antigo. O backend aceita
  qualquer texto (até 120 caracteres), não há lista fechada. E "Outro" tem de
  ficar em último (comentário no `translations.js`).
- **A lista de dados da política de privacidade tem de acompanhar o formulário.**
  Um campo novo, ou um campo que passe a obrigatório, obriga a mudar os dois.
- **Fins de linha no Windows:** o Git deste computador tem `core.autocrlf=true`
  na configuração de sistema (não vem do repositório, que não tem
  `.gitattributes`; noutra máquina pode ser diferente). O git guarda LF e a pasta
  de trabalho usa CRLF. Reescrever ficheiros por script pode
  deixá-los "alterados" sem alteração nenhuma. Antes de commitar, ver
  `git diff --stat` e repor com `git checkout -- <ficheiro>` os que não têm
  alterações reais.
- **`npm ls react-helmet-async` a dizer "invalid"** quer dizer que a pasta
  `node_modules` não acompanha o `package.json`: correr `npm install` antes de
  confiar num build.
- **Tirar um desfoque, um filtro ou uma animação pode mudar o sítio de outros
  elementos.** Um `backdrop-filter`, um `filter` ou um `transform` (mesmo o
  `translate-y-0` do Tailwind) fazem do elemento a referência dos filhos com
  `absolute`. A 21/09, tirar o `backdrop-blur-md` do aviso de cookies fez o fio
  decorativo do topo do cartão saltar para fora e atravessar o ecrã todo;
  resolveu-se com `relative` no cartão (7.11). Depois de tirar um destes, comparar
  capturas antes e depois.
- **O primeiro desenho do React tem de ser igual ao HTML já desenhado** (7.32).
  Em `/`, `/us`, `/faq` e `/us/faq` o React aproveita o HTML (`hydrateRoot`), e
  esse HTML foi feito em Node, sem ecrã, sem `localStorage` e sem preferências.
  Um `useState` que comece a ler `window`, `localStorage` ou `matchMedia` dá
  uma página diferente da do HTML, e o React 18 não corrige atributos
  diferentes: fica a classe ou a imagem errada, sem erro à vista no site
  publicado. A regra: começar no valor de "não sei" e acertar no
  `useAntesDePintar` (`utils/antesDePintar.js`), como fazem o aviso de
  cookies, o vídeo e o `usePrefersReducedMotion`. O mesmo para datas: o ano do
  rodapé leva `suppressHydrationWarning`. Usar o `useAntesDePintar` em vez do
  `useLayoutEffect`, que em Node faz aviso. Para testar, o teste de
  hidratação de 7.32.
- **Mudar textos obriga a novo build para as páginas desenhadas.** O HTML de
  `/`, `/us`, `/faq` e `/us/faq` é feito no build, com o `translations.js` desse
  momento. Publicar com `vercel --prod` faz o build, por isso basta publicar.
- **Imagens no tamanho em que aparecem.** Até 21/09 o site mandava um ícone de
  623 KB e um N de 464 KB para espaços de 16 a 44 píxeis (7.11). Uma imagem nova
  entra já reduzida: o dobro ou o triplo do tamanho em que aparece chega.
- **As letras vêm do próprio site** (`src/fonts`, `index.css`) desde 21/09. Não
  voltar a pôr a folha da Google Fonts no `index.html`: bloqueava o desenho da
  página. Hoje há Inter 400, 500 e 600, Space Grotesk 400, 600 e 700 e Orbitron
  700: usar outro peso obriga a ir buscar à Google Fonts o ficheiro que o tem e a
  declará-lo no `@font-face` (7.11). **Exceção, vista a 02/10 (7.19):** a Inter e
  a Space Grotesk são letras variáveis, com todos os pesos no mesmo ficheiro; para
  essas basta declarar o peso novo com o mesmo `src`, sem descarregar nada. Um
  `font-bold` em Inter, sem o 700 declarado, sai a 600: é o que acontece hoje ao
  "3 à espera de si" do cartão do hero.

- **Ligar uma peça que estava desligada traz com ela o estilo do dia em que foi
  escrita.** O bloco de redes sociais do rodapé estava construído desde o site
  preto e nunca aparecia, porque a constante `REDES` tinha os endereços vazios.
  Pôr lá o LinkedIn a 25/09 trouxe ao ecrã um hover em ciano néon
  (`rgba(0,209,255,...)`) que ninguém tinha visto porque nunca tinha sido
  desenhado (7.14). Antes de ligar código adormecido, ler o que ele diz sobre
  cores, medidas e texto, que pode ser de outra versão do site.

- **Não usar o `vercel curl` para ver uma pré-visualização.** As pré-visualizações
  pedem login da Vercel, e o `vercel curl` passa essa proteção criando sozinho,
  nas definições do projeto, uma chave "Protection Bypass for Automation", sem
  perguntar nada; com `--debug`, escreve-a às claras no terminal. Aconteceu a
  06/10, e a chave foi apagada no mesmo dia (7.27). Para ver uma pré-visualização,
  abri-la no browser com a sessão da Vercel. E lá o formulário não funciona: o
  ambiente Preview da Vercel não tem o `REACT_APP_API_URL`, e o site cai no
  `localhost:8000` (secção 3).

### 7.5 Como verificar

#### Build (obrigatório antes de dar qualquer coisa por feita)

No Git Bash (o Claude tem o Git Bash e o PowerShell 5.1; os comandos com `&&` só
funcionam no Git Bash):

```bash
cd frontend && npm install && npm run build
```

Tem de acabar em `Compiled successfully.` A Vercel constrói com `CI=true`, e com
isso o Create React App trata os avisos como erros. Para testar igual:

```bash
cd frontend && CI=true npm run build
```

Nesta sessão usou-se `npx cross-env CI=true ...`, que também funciona, mas o
`cross-env` não faz parte do projeto e o `npx` vai buscá-lo à internet.

Histórico: de 10/09 a 11/09 os builds correram com `CI=false` e passaram, o
último no `cfdd340`. A 14/09/2026 passou com `CI=true`, mas ainda no `cfdd340`,
antes do `git pull` que trouxe os commits do Henrique. A 15/09, depois de
`npm install` (a pasta `node_modules` desta máquina passou à 1.3.0 do
`react-helmet-async`), passou com `CI=true` no `b734589`, que tem o código do
`4e00f5f`; a 16/09 passou outra vez no `18a2135`.

#### Correr o site em local, no PowerShell do Windows

O PowerShell que vem com o Windows (5.1) **não aceita `&&`**. Correr uma linha de
cada vez:

```powershell
cd C:\Users\ruipe\GitHub\site-nexugal\frontend
npm install
npm start
```

(A pasta chamava-se `landing-page-automatizar-empresas` até 16/12/2026. O
repositório no GitHub continua com esse nome.)

Abre em http://localhost:3000. Para parar: `Ctrl+C` no terminal.

Numa linha só também dá, separando com `;`, mas o `;` não para se um passo
falhar: `cd frontend; npm install; npm start`. Para parar no primeiro erro:
`cd frontend; if ($?) { npm install }; if ($?) { npm start }`.

O build, no mesmo PowerShell: `npm run build`. Para o testar como a Vercel, antes
disso: `$env:CI = 'true'` (fica assim até fechar a janela).

#### Teste de contraste das cores do hero

No Git Bash:

```bash
cd frontend && CI=true npm test -- contraste
```

No PowerShell, dentro da pasta `frontend`: `$env:CI = 'true'` e depois
`npm test -- contraste`. Sem o `CI=true`, o teste fica à espera em modo de vigia
e não acaba.

**Num worktree do Claude** (uma pasta dentro de `.claude/worktrees/`) o comando
de cima responde "No tests found": a procura de testes não entra em pastas cujo
nome começa por ponto. Aí, na pasta `frontend`, dá-se o caminho exato:
`CI=true npx react-scripts test --testMatch "<rootDir>/src/utils/contraste.test.js"`
(visto a 18/10).

O teste está em `frontend/src/utils/contraste.test.js`, compara os pares de cor
do hero com os mínimos da norma e imprime uma tabela. A 14/09/2026: **18 testes,
todos a passar**, com duas linhas marcadas `DIVIDA` (o azul-claro, 7.2, ponto 7).
**Se um token de cor mudar, mudar também a tabela `COR` deste teste.** A cor de
alerta não está lá.

#### Auditoria de contraste de todo o texto de uma página

O teste acima só cobre as cores do hero. Para o texto todo de uma página, colar
isto na consola do browser (F12), com a página carregada e visível:

```js
(() => {
  const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  const L = (a) => 0.2126 * lin(a[0]) + 0.7152 * lin(a[1]) + 0.0722 * lin(a[2]);
  const ratio = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const parse = (s) => { const m = String(s).match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : null; };
  const over = (f, b) => [0, 1, 2].map((i) => f[i] * f[3] + b[i] * (1 - f[3]));
  const fundo = (el) => {
    const camadas = [];
    for (let c = el; c; c = c.parentElement) {
      const x = parse(getComputedStyle(c).backgroundColor);
      if (x && x[3] > 0) camadas.push(x);
      if (x && x[3] >= 0.999) break;
    }
    let bg = [255, 255, 255];
    for (let i = camadas.length - 1; i >= 0; i--) bg = over(camadas[i], bg);
    return bg;
  };
  const falhas = [];
  let n = 0;
  document.querySelectorAll('body *').forEach((el) => {
    const t = [...el.childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent.trim()).join(' ').trim();
    if (t.length < 2) return;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.1) return;
    const r = el.getBoundingClientRect();
    const fg = parse(cs.color);
    if (r.width < 2 || r.height < 2 || !fg) return;
    n++;
    const bg = fundo(el);
    const cor = fg[3] < 1 ? over(fg, bg) : fg.slice(0, 3);
    const px = parseFloat(cs.fontSize);
    const grande = px >= 24 || (+cs.fontWeight >= 700 && px >= 18.66);
    const cr = ratio(cor, bg);
    if (cr < (grande ? 3 : 4.5)) falhas.push({ texto: t.slice(0, 40), px: Math.round(px), contraste: +cr.toFixed(2) });
  });
  return { pagina: location.pathname, largura: innerWidth, textosVerificados: n, falhas };
})()
```

Tem de devolver `falhas: []`. Limites: **só vê texto em HTML**. Não mede setas,
barras, contornos nem imagens (para esses o mínimo é 3 para 1, e o azul-claro não
o cumpre); não vê texto dentro de SVG (a palavra decorativa "FATURA"); e não sabe
quando há uma imagem por trás do texto. Com a janela escondida devolve lixo: se
`largura` vier 0, não conta.

Onde e quando correu, com zero falhas em todas as vezes: a 10/09, depois de cada
lote, nas páginas principais a 380px e a 1280 ou 1440px, em PT e EN; depois dos
exemplos, na página inicial a 380, 1024, 1280 e 1920px (e em inglês a 380 e
1280px), e em `/us`, `/sobre` e `/us/about`; a 11/09, no `cfdd340`, na página
inicial a 380, 1024, 1280 e 1920px (149 textos). O `/us` só foi visto a 1920px.
A 14/09 correu-se no site público, em `/` e em `/sobre`, mas com a janela
escondida (`largura: 0`), por isso não conta. A 16/09, no `18a2135`, já com as
alterações do Henrique e com largura emulada: as dez páginas a 380 e a 1280px, e
a página inicial também a 1024 e a 1920px (147 textos na página inicial, 11 no
Sobre com fotografia). A 18/09, no `dab9c1d`, as mesmas páginas e larguras (145
textos na página inicial: saíram os dois da frase do rodapé).

Páginas a correr: `/`, `/us`, `/faq`, `/us/faq`, `/contacto`, `/us/contact`,
`/privacidade`, `/us/privacy`, `/sobre`, `/us/about`.

#### Larguras a testar, e porquê

| Largura | Porquê |
|---|---|
| 380px | telemóvel pequeno: tudo empilhado, maqueta A no hero, índice dos exemplos a passar à linha, tira de ferramentas em quatro filas |
| 1024px | ponto `lg`: as duas colunas começam aqui, e é a largura mais apertada do site (é onde o bloco do stock parte) |
| 1152px | a meio da faixa `lg`, onde um portátil de 13 polegadas cai |
| 1279px e 1280px | ponto `xl`: o esquema do hero passa de empilhado a deitado |
| 1440px | portátil comum; critério do cartão do hero numa linha |
| 1920px | monitor grande: o contentor para aos 1280px, por isso nada deve crescer mais |

Para testar no Chrome: F12, ícone do telemóvel, escrever a largura.

#### Outras verificações rápidas

- **Scroll para o lado:** na consola, `document.documentElement.scrollWidth > innerWidth`
  tem de dar `false`.
- **Travessões:** no Git Bash, `grep -c "—" frontend/src/i18n/translations.js`
  tem de dar 0, e `grep -rn "—" frontend/src` só pode mostrar comentários. O
  `frontend/public/index.html` já não tem (16/09), nem o `manifest.json` (18/09).
- **Botão flutuante, num browser verdadeiro:** na consola,
  `localStorage.removeItem('nexugal_cookie_consent')` e recarregar. Com o aviso de
  cookies no ecrã, o botão nunca aparece. Responder ao aviso, descer para lá do
  botão do hero: aparece. Chegar ao convite final: desaparece. Subir: volta. Para
  testar sem aviso e sem clicar nele, guardar um valor qualquer nessa chave
  (`localStorage.setItem('nexugal_cookie_consent', 'teste')`) e recarregar: o
  aviso só olha para se a chave tem valor. Repetir a 380px.
- **Hero:** as quatro origens têm símbolo, e no telemóvel as setas têm ponta.
- **Os dois idiomas:** tudo o que se verifica em `/` verifica-se em `/us`.
- **Chatbot fora do site:** secção 5.
- **O que está online:** secção 6.

### 7.6 O lote de 15 e 16/09/2026: correções urgentes e o texto que o Google e o WhatsApp veem

Numa conversa nova, o Rui pediu primeiro um ponto de situação sem mexer em
código (o que o Henrique alterou, colisões, estado do SEO, pendentes), e só
depois o trabalho. Commits: `ba203b3` (stock e comentário) e `18a2135` (SEO e
textos). **Não publicado.** Antes do push de 16/09 o site público estava no
`d3f292e` (`main.8e11bf0a.js`).

**Colisões com o trabalho do Henrique: nenhuma.** Os ficheiros das correções
não tinham sido tocados por ele, a correção das rotas do Sobre e da Privacidade
corrige um erro deste ramo, e os textos dele não têm travessões. O `About.js`, a
página do Sobre e os textos do Sobre ficaram como ele os deixou, por ordem do Rui.
O Sobre com fotografia passou a auditoria de contraste (380 e 1280px, PT e EN).

**O que se fez:**

- Stock: 7.2, pontos 1 e 2. Comentário do `EsquemaIntegracoes.js`: ponto 3.
- SEO sem etiquetas repetidas: ponto 5. Travessões e "Codificando": ponto 6.
- Página inicial: título **"Nexugal"** e descrição **"Reformulação de operações
  com gestão implementada"**, ditados pelo Rui. EN: "Nexugal" e "Operations
  redesign with management put in place" (escrito pelo Claude, para o Rui rever).
- Texto alternativo da imagem de partilha: **"Menos tarefas repetidas. Mais tempo
  para o que importa."** (Rui). EN: "Fewer repetitive tasks. More time for what
  matters." (Claude). Já não é fixo em português: segue a língua da página.
- Âmbito geográfico: ponto 12.
- Os seis serviços do JSON-LD ficam, por decisão do Rui ("continuam a ser o que a
  Nexugal faz"). Só o vocabulário: "monitoramento" passou a "monitorização",
  "alta performance" a "alto desempenho", "dashboards" a "painéis", "Soluções
  Cloud" a "Soluções na Nuvem" (e "soluções cloud" na descrição da
  `Organization`), "Suporte & Manutenção" a "Suporte e Manutenção", e a lista
  `serviceType`, que estava em inglês, passou aos mesmos seis nomes em
  português. **O "24/7" fica**, decisão do Rui. "Web" e "responsivas" ficaram.

**Em aberto a 16/09, e resolvido a 18/09 (7.7):**

1. **O rótulo inglês do stock sai da sua coluna a partir de 1280px.** Em
   "IN THE SHOP/WAREHOUSE" o browser não parte a linha na barra, e
   "SHOP/WAREHOUSE" fica 6px mais largo do que a coluna (e a caixa do número por
   baixo, de 104px). Fica dentro do cartão, 15px antes da borda, mas
   desalinhado. Em português, "NA LOJA/ARMAZÉM" cabe (parte em "NA" e
   "LOJA/ARMAZÉM"). Duas saídas, medidas no browser a 1280px, e ambas cabem:
   - um ponto de quebra invisível depois da barra, no `translations.js`
     (`'IN THE SHOP/\u200BWAREHOUSE'`): lê-se igual e parte em "IN THE SHOP/" e
     "WAREHOUSE";
   - espaços à volta da barra, "IN THE SHOP / WAREHOUSE": parte em "IN THE SHOP /"
     e "WAREHOUSE", mas muda o texto que o Rui escreveu.

   O Rui escolheu a primeira.
2. **A morada em Braga** (ponto 12). O Rui decidiu que fica.

**Verificação, a 16/09:**

- `CI=true npm run build`: `Compiled successfully.`, e as classes `xl:` novas
  existem no CSS gerado.
- Teste de contraste do hero: 18 testes a passar, as duas linhas `DIVIDA` de
  sempre.
- Auditoria de contraste de todo o texto: zero falhas em `/`, `/us`, `/faq`,
  `/us/faq`, `/contacto`, `/us/contact`, `/privacidade`, `/us/privacy`, `/sobre` e
  `/us/about`, a 380 e a 1280px, e em `/` também a 1024 e 1920px.
- Stock e SEO: medições em 7.2, pontos 1 e 5.
- Chatbot fora do site: zero ocorrências de `simulateAIResponse` e `ChatWidget`.

### 7.7 O lote de 18/09/2026: o que ficou em aberto, títulos, sitemap e a imagem de partilha

Commits: `bb60c3e` (rótulo inglês do stock e rodapé) e `dab9c1d` (imagem de
partilha, títulos, sitemap, `manifest.json` e `<noscript>`). **Não publicado.**

**As respostas do Rui ao que ficou em aberto a 16/09:**

- **Rótulo inglês do stock:** o ponto de quebra invisível (7.6). Medido no build
  de produção: a 1280 e a 1920px o rótulo parte em "IN THE SHOP/" e "WAREHOUSE"
  e fica dentro da coluna, alinhado à esquerda com a caixa do número por baixo e
  27px antes da borda direita dela. A 380px parte igual; a 1024 e a 1152px cabe
  numa linha. Os números continuam dentro das caixas em todas as larguras.
- **Morada em Braga:** fica (7.2, ponto 12). Saiu só a frase do rodapé.

**Armadilha apanhada neste lote:** o ponto de quebra ficou primeiro gravado como o
próprio carácter invisível, e não como o código visível. Funcionava igual, mas
no ficheiro não se via nada, e qualquer pessoa o podia apagar sem dar por isso.
As ferramentas de edição do Claude transformam o código escrito num pedido de
edição no carácter invisível. Foi reescrito por script, e o ficheiro mostra
agora o código às claras (7.4). Depois de mexer nesse rótulo, confirmar que no
`translations.js` se lê a barra invertida seguida de `u200B`.

**O que se fez:**

- `manifest.json` e `<noscript>`: 7.2, ponto 6.
- Imagem de partilha: 7.2, ponto 13.
- `sitemap.xml`: entraram `/sobre` (prioridade 0.7) e `/us/about` (0.6), com
  os `hreflang` pt e en, como as outras subpáginas. Comparado com as rotas do
  `App.js`: estão as dez páginas públicas; o admin fica de fora e está bloqueado
  no `robots.txt`. O XML é válido.
- Títulos das outras páginas, pedidos pelo Rui "com a linguagem nova do site:
  automação de processos, trabalho repetido, sistemas que falam entre si", e
  mostrados a ele para rever:

| Página | Antes | Depois |
|---|---|---|
| Contacto | Contacto, NEXUGAL \| Fale Connosco | Contacto, Nexugal \| Fale Connosco |
| FAQ | FAQ, NEXUGAL \| Perguntas Frequentes sobre Consultoria Tecnológica | FAQ, Nexugal \| Perguntas frequentes sobre automação de processos |
| Sobre | Sobre Nós, NEXUGAL \| Consultoria Tecnológica e Transformação Digital | Sobre nós, Nexugal \| Sistemas que falam entre si |
| Privacidade | Política de Privacidade, NEXUGAL \| Proteção de Dados e RGPD | Política de Privacidade, Nexugal \| Proteção de Dados e RGPD |
| Contact | Contact, NEXUGAL \| Get in Touch | Contact, Nexugal \| Get in Touch |
| FAQ (EN) | FAQ, NEXUGAL \| Frequently Asked Questions about Technology Consulting | FAQ, Nexugal \| Frequently asked questions about process automation |
| About | About Us, NEXUGAL \| Technology Consulting & Digital Transformation | About us, Nexugal \| Systems that talk to each other |
| Privacy | Privacy Policy, NEXUGAL \| Data Protection & GDPR | Privacy Policy, Nexugal \| Data Protection & GDPR |

  Só a FAQ e o Sobre diziam "Consultoria Tecnológica". Nos quatro de contacto e
  privacidade mudou só a marca, de "NEXUGAL" para "Nexugal", como no título da
  página inicial que o Rui ditou a 16/09 (escolha do Claude, para os separadores
  não ficarem com a marca escrita de duas maneiras). O título do Sobre vive no
  `SEO.js`, não na página: a página do Sobre e os textos dela, e a descrição do
  Sobre no `SEO.js` (do Henrique), não foram tocados.

**Ficheiro órfão que já vinha de trás:** `frontend/public/images/foto principal.png`,
5 MB, 2720 × 1568px, a imagem do hero antigo. Não é usada por nada desde o
`b7fde65` (10/09), mas vai no build e é publicada. A troca da imagem de partilha
não deixou nenhum órfão. Perguntado ao Rui a 18/09 se sai: saiu no mesmo dia
(7.8).

**Verificação, a 18/09:**

- `CI=true npm run build`: `Compiled successfully.`
- Teste de contraste do hero: 18 testes a passar.
- Auditoria de contraste de todo o texto: zero falhas nas dez páginas a 380 e a
  1280px, e na página inicial também a 1024 e a 1920px.
- HTML servido (o que o WhatsApp lê): `og:image`, `og:image:secure_url` e
  `twitter:image` apontam para `nexugal-partilha.png`, servida como `image/png`
  com 109 815 bytes; o endereço antigo já não devolve imagem nenhuma; e não há
  referências ao `og-image.png` no repositório, fora deste ficheiro.
- Os oito títulos novos aparecem no separador e no `og:title` de cada página.
- Rodapé, em PT e EN, a 380 e a 1280px: a frase saiu, "Braga, Portugal" ficou,
  a última linha ficou com o copyright à esquerda e as ligações legais à direita,
  e não há scroll para o lado.

### 7.8 O fecho do lote de 18/09: a marca, o manifest e a foto órfã

Commit `2ed76ff`. **Não publicado.**

**O que se fez:**

- **Foto órfã:** `frontend/public/images/foto principal.png` apagada, a pedido
  do Rui ("Não a guardo em lado nenhum"). Antes, confirmado que não havia
  nenhuma referência no código nem na configuração (só no `CLAUDE.md`); depois,
  o build passa e a pasta `build/images` já não a tem.
- **Marca em "Nexugal"** (decisão em 7.3) em tudo o que aparece no separador, no
  Google e nas partilhas: as oito descrições do `SEO.js` (incluindo a do Sobre,
  que é do Henrique: mudou só a marca), os nomes nos dados estruturados
  (`Organization`, `WebSite`, `ProfessionalService`, os seis `provider` e
  "Serviços Nexugal"), e no `index.html` o `og:site_name`, o `author` e as
  `keywords`. Os títulos já estavam (7.7).
- **`manifest.json`:** `name` e `short_name` "Nexugal", `description`
  "Reformulação de operações com gestão implementada", `lang` pt-PT. Saiu a
  lista de serviços antigos. O formato não obriga a ter nada no lugar: a
  descrição é opcional, e passou a ser a da página inicial, como o Rui pediu. O
  `short_name` (o nome por baixo do ícone, se alguém instalar o site) também era
  "NEXUGAL" e passou a "Nexugal", para bater com o `name`. `categories`
  ("business", "technology") ficou: são categorias de loja de aplicações, não
  serviços.

**Verificado no build de produção, com o desenho simulado (7.2, ponto 5), nas
dez páginas:** título, descrição, `og:site_name`, `og:title` e os nomes nos dados
estruturados todos com "Nexugal"; um só canonical; nenhuma etiqueta repetida; e
zero "NEXUGAL" no cabeçalho, **exceto nas duas páginas da FAQ**. O HTML servido
(o que o WhatsApp lê) não tem nenhum. O `manifest.json` servido é JSON válido.
Auditoria de contraste: zero falhas nas dez páginas a 380 e a 1280px, e na
página inicial também a 1024 e a 1920px. Teste de contraste: 18 a passar.

**Ficou em aberto, e o Rui resolveu no mesmo dia (7.9): o "NEXUGAL" no texto
visível das páginas.** Não era título nem descrição, por isso não se mexeu
aqui. O que havia, fora do logótipo:

- **Perguntas da FAQ**, três em PT e três em EN ("Que tipo de serviços a NEXUGAL
  oferece?" e afins). Como o JSON-LD da FAQ lê o `translations.js`, são também
  elas que levam "NEXUGAL" para o cabeçalho das duas páginas da FAQ. A FAQ tem a
  regra do Rui de 10/09 ("nem mais uma" correção sem ele pedir).
- **Título da página do Sobre**, "Sobre a NEXUGAL" (`about.titleHighlight`, em
  azul-vivo, PT e EN): texto do Sobre, que o Rui mandou não tocar.
- **Copyright**: no rodapé da página inicial (`footer.copyright`, PT e EN) e nos
  rodapés pequenos do contacto, da FAQ, do Sobre e da política de privacidade
  (escritos nos próprios componentes; o do Sobre está na `SobrePage.js`, página
  do Sobre).
- **Política de privacidade**, "Responsável pelo Tratamento: NEXUGAL". Pode ser
  o nome legal da empresa: confirmar antes de mudar.
- **Formulário de contacto**, opção "Contacto direto da NEXUGAL" (EN "Direct
  contact from NEXUGAL") em "Como soube de nós". É também o valor que o
  formulário envia ao backend e que chega nos emails de lead: mudar o texto muda
  o que o Henrique recebe.
- **Textos para leitores de ecrã**: "NEXUGAL, ir para a página inicial" nos
  logótipos clicáveis (`Header.js`, `FAQPage.js`, `SobrePage.js` e
  `translations.js`). Em maiúsculas, alguns leitores soletram letra a letra.

Ficam de fora de qualquer pergunta: o logótipo em si (cabeçalho, rodapé, casca
das páginas, política de privacidade, admin), o admin (página interna), o
chatbot desligado (secção 5), os emails do backend (do Henrique) e o comentário
do `robots.txt`, que ninguém vê.

### 7.9 A marca no texto das páginas (18/09)

Commit `e442e27`. **Não publicado.** Pedido do Rui: "NEXUGAL" passa a "Nexugal"
em todo o texto das páginas; "O logótipo em si, que é um desenho, fica em
maiúsculas espaçadas."

**22 ocorrências mudadas**, só a grafia da marca, nem mais uma palavra:

| O quê | Onde | Quantas |
|---|---|---|
| Três perguntas da FAQ, PT e EN | `translations.js` (`faq.items`) | 6 |
| Título "Sobre a Nexugal" / "About Nexugal" | `translations.js` (`about.titleHighlight`) | 2 |
| Copyright do rodapé da página inicial, PT e EN | `translations.js` (`footer.copyright`) | 2 |
| Copyright dos rodapés pequenos | `ContactPage.js`, `FAQPage.js`, `SobrePage.js`, `PrivacyPolicyPage.js` | 4 |
| "Responsável pelo Tratamento: Nexugal" | `PrivacyPolicyPage.js` | 1 |
| Opção "Contacto direto da Nexugal" / "Direct contact from Nexugal" | `translations.js` (`contact.form.sourceOptions`) | 2 |
| Descrições para leitores de ecrã dos logótipos clicáveis | `Header.js`, `FAQPage.js`, `SobrePage.js`, e `translations.js` (`contact.logo`, PT e EN) | 5 |

A FAQ e o título do Sobre são **exceções deliberadas do Rui** às regras de não
tocar nesses textos: "muda só a forma como a marca está escrita, não muda uma
palavra do que as perguntas dizem". Na página do Sobre mudaram também o
copyright e a descrição do logótipo, porque os pontos do copyright e dos
logótipos eram "em todas as páginas". O Rui confirmou que "Nexugal" é o nome da
empresa e que a grafia não é imposta pelo registo, por isso mudou também na
política de privacidade.

**A opção do formulário e os emails do backend** (lido em `backend/main.py`,
função `send_lead_email_notification`, sem mexer): o texto da opção escolhida vai
no campo `service` e aparece em dois sítios do email de cada contacto novo, que
vai para o endereço em `NOTIFICATION_EMAIL` (por omissão
`nexugal.geral@gmail.com`):

- no assunto: `🚀 Novo Lead NEXUGAL: {nome} ({opção})`, por exemplo
  "🚀 Novo Lead NEXUGAL: João Silva (Contacto direto da Nexugal)";
- no corpo, no campo "Como soube de nós" (o rótulo sai em maiúsculas pelo estilo
  do email; o valor sai como está).

Quem escolher a opção em inglês envia "Direct contact from Nexugal". Fica também
guardado na base de dados (coluna `service`) e aparece na tabela do admin: os
contactos antigos ficam com "NEXUGAL", os novos com "Nexugal". O backend não
valida o valor contra nenhuma lista, por isso a mudança não parte o formulário.

**O que sobra em maiúsculas, fora do logótipo** (verificado com uma procura em
todo o `frontend/src` e `frontend/public`, e página a página no build):

- **no que um visitante vê: nada.** Nas dez páginas, zero "NEXUGAL" no texto,
  nas descrições para leitores de ecrã e no cabeçalho;
- **logótipo** (fica): cabeçalho, rodapé (`footer.brand.name`), casca do
  contacto, da FAQ, do Sobre e da política de privacidade;
- **fora do que se vê**, não mexido, não pedido:
  - o chatbot desligado (`src/chatbot/` e o bloco `chatbot:` do
    `translations.js`), que nenhum visitante vê (secção 5);
  - a página de admin, interna: o logótipo, dois textos de exemplo de campos e o
    assunto por omissão do email de teste, "Teste NEXUGAL", que sai pelo backend;
  - o comentário da primeira linha do `robots.txt`, que tem também um travessão;
  - o backend (do Henrique): o assunto e o rodapé do email de contactos e os
    emails de prospeção.

**Duas coisas que se viram pelo caminho, sem mexer:**

- As descrições para leitores de ecrã do `Header.js`, do `FAQPage.js` e do
  `SobrePage.js` estão escritas em português no próprio componente, por isso em
  `/us` um leitor de ecrã lê "Nexugal, ir para a página principal". A do
  contacto vem do `translations.js` e já muda de língua.
- O logótipo do rodapé da página inicial é clicável e não tem descrição para
  leitores de ecrã: o leitor lê o próprio desenho, "NEXUGAL", e alguns soletram.

**Verificação:** build com `CI=true` passa; teste de contraste com 18 a passar;
auditoria de contraste com zero falhas nas dez páginas a 380 e a 1280px, e na
página inicial também a 1024 e a 1920px; e, página a página no build, os textos
novos no ecrã (as seis perguntas, os dois títulos do Sobre, os copyrights, o
responsável pelo tratamento, a opção na lista aberta do formulário em PT e EN) e
o JSON-LD da FAQ já com "Nexugal".

### 7.10 A imagem de partilha para o corte do WhatsApp (18/09, à noite)

Commit `1c83972`. Escrito como "não publicado", mas **foi publicado na noite de
18/09**: a 21/09 o site servia o `04e4f0a`, com esta imagem (secção 6).

**O problema, visto pelo Rui depois de publicar:** o WhatsApp corta a imagem de
partilha a quadrado e ficava só o miolo da primeira versão, com metade do N de
um lado e metade da forma azul do outro.

**A imagem nova**, feita pelo Rui (`nexugal-partilha.png`, na pasta `site` dele):
N e "NEXUGAL" por baixo, ao centro, e duas formas azuis nos cantos (em cima à
direita e em baixo à esquerda). PNG verdadeiro de 1200 × 630px, 105 KB. Medido
no ficheiro: o logótipo e o nome ocupam x 422 a 778 e y 128 a 472, dentro do
quadrado central (x 285 a 915). A forma de baixo à esquerda acaba em x 242 e
fica toda de fora; a de cima à direita começa em x 887 e **ainda entra no
quadrado**, uma lasca de até 28px junto à borda direita, do topo até y 210. O
Rui viu a medida e disse que serve assim.

**Entrou com nome novo, `images/nexugal-partilha-2.png`**, e a versão anterior
saiu. O Rui mandou-a com o mesmo nome da anterior, que já estava publicada e já
tinha sido lida pelo WhatsApp; perguntou-se, e ele escolheu o nome novo (regra
em 7.4). As três etiquetas (`og:image`, `og:image:secure_url`, `twitter:image`)
apontam para ela; tipo e medidas (`image/png`, 1200 × 630) continuam a bater
certo com o ficheiro.

**Verificado:** build com `CI=true`; o HTML servido em `/` e `/faq` traz as três
etiquetas com o nome novo; a imagem servida é `image/png` de 105 199 bytes, igual
byte a byte ao ficheiro do Rui; o endereço anterior já não devolve imagem; e não
há referência ao nome anterior em lado nenhum do repositório nem do build, fora
deste ficheiro. Auditoria de contraste na página inicial, PT e EN, a 380 e a
1280px: zero falhas (as páginas não mudaram por dentro).

**Depois de publicar:** o WhatsApp também guarda a pré-visualização de cada
ligação durante algum tempo. Mensagens já enviadas ficam com a imagem antiga;
numa ligação nova, se ainda aparecer a antiga, experimentar com
`https://www.nexugal.com/?v=2`, que o WhatsApp trata como endereço novo. Para o
Facebook e o LinkedIn há ferramentas que mandam ler outra vez a página (Sharing
Debugger e Post Inspector).

### 7.11 A velocidade (21/09/2026, ramo `rui/velocidade`)

Commit `0c1292d`, no ramo `rui/velocidade`, feito a partir do `rui/site-branco`
no `04e4f0a`. **Publicado pelo Rui a 22/09/2026, às 00h36** (secção 6); os
resultados depois de publicar estão no fim desta secção.

**O pedido:** o Rui achava o site lento, "principalmente antes de aceitar as
cookies". Primeiro mediu-se, sem mexer em nada. Depois o Rui aprovou as mudanças
abaixo: "Faz todas as mudanças", menos uma que tinha sido proposta, a de trocar o
ícone do separador pelo N azul do site. O ícone continua a ser o N néon de
sempre, só mais leve.

#### Como se mediu (para repetir e comparar)

- **Site público:** o `velocidade.py` do Rui, na pasta
  `...\sofia mykonos\Claude - automatizações\1.tradução das lojas\script\` (feito
  para as lojas Shopify dele; a parte do browser serve para qualquer site). Abre o
  Chrome sem janela como telemóvel em 4G lenta com o processador 4 vezes mais
  lento, o cenário do PageSpeed da Google, e grava
  `velocidade/nexugal-<perfil>-<data>.json`. A medição de base é
  `nexugal-telemovel-20260921-1616.json` e `nexugal-desktop-20260921-1618.json`.
  No Git Bash:
  `MSYS_NO_PATHCONV=1 python -u velocidade.py --url https://www.nexugal.com --paginas "/,/contacto,/faq,/sobre" --vezes 3`
  (sem o `MSYS_NO_PATHCONV=1`, o `/` passa a `C:/Program Files/Git/` e mede a
  página errada; acrescentar `--desktop` para o computador). Depois de publicar,
  correr o mesmo: compara sozinho com a medição anterior.
- **Nota oficial do PageSpeed:** não há chave da API neste computador, e a API sem
  chave responde 429 (quota esgotada). A nota tirou-se da página pública,
  pagespeed.web.dev, aberta num Chrome sem janela. O painel do browser do Claude,
  escondido, fica parado em "A executar a análise".
- **Antes e depois sem publicar:** os dois builds servidos no computador, o novo
  na porta 4173 (`nexugal-build`) e uma cópia do antigo na 4174 (`nexugal-antes`,
  no `.claude/launch.json`, que não vai para o git), medidos com o mesmo
  telemóvel simulado.
- O Chrome desta máquina é da mesma versão do que o PageSpeed usava a 21/09 (153).
- Para simular sem mexer no site: a preferência "menos movimento" do sistema põe
  o hero todo de uma vez (título incluído), e guardar um valor na chave
  `nexugal_cookie_consent` do `localStorage` faz de conta que o visitante já
  respondeu ao aviso.

#### O que se encontrou, no site público (`04e4f0a`)

- **PageSpeed:** telemóvel 75 e 76 (duas análises), computador 99; acessibilidade
  98, boas práticas e SEO 100. Sem dados de visitantes reais (pouco tráfego).
- **Telemóvel, página inicial:** primeira imagem (FCP) aos 2,6–2,8 s, página
  composta (LCP) aos 4,1–5,1 s, o que a Google classifica como "mau" (acima de
  4 s). Contacto, FAQ e Sobre: 2,2 s. Computador: 0,4–0,8 s em tudo. Nada a
  bloquear o toque (TBT 0 no PageSpeed) e nada a saltar (CLS 0,005).
- **As causas, por peso:**
  1. **Dois atrasos de propósito na página inicial.** O subtítulo, os botões e o
     esquema do hero só apareciam depois de o título acabar de se escrever. O
     aviso de cookies esperava 1,2 s e entrava a deslizar meio segundo, e no
     telemóvel é o maior bloco do ecrã, por isso a Google só dava a página por
     composta quando ele acabava de entrar. Cada atraso, sozinho, segurava a
     página composta cerca de 1,5 s: tirar só um não mexia no número. Simulado
     sem os dois: 2,75 s.
  2. **Imagens muito maiores do que o espaço onde aparecem.** O `favicon.png`
     tinha 1305 × 1205 e 623 KB, e servia para tudo: separador, iPhone,
     Android e logótipo do JSON-LD. O `nexugal-n.png` tinha 1001 × 983 e 464 KB,
     mostrado a 38–44 px. As bandeiras tinham 512 px e 25 KB, mostradas a 32–40
     px. O `rui.jpg` tinha 600 px, para um círculo de 80. Em 4G lenta, o N só
     aparecia aos 10,7 s e a página só acabava de carregar aos 12,6 s. Para o
     PageSpeed pesam mais do que parece: o N é pedido antes da página ficar
     composta, e a simulação dele conta-o.
  3. **As letras vinham da Google Fonts.** A página não se desenhava enquanto a
     folha de estilo da Google não chegasse, de outro servidor. O PageSpeed
     estimava até 1,4 s de ganho em rede móvel.
  4. **Um só ficheiro de JavaScript com todas as páginas**, incluindo o admin (11%
     do código). O PageSpeed contava 44 KB dos 108 KB por usar ao abrir.
  5. **O vídeo do contacto e da FAQ** (`landingpage.mp4`, 1,7 MB, 8 segundos em
     repetição, o fundo do hero do site preto) via-se a cerca de 2%: comparando
     capturas com e sem ele, a diferença média era de 3,6 em 255 níveis de cor.
- **Testado e descartado:** o scroll com o aviso de cookies no ecrã é tão fluido
  como sem ele.

#### O que se fez

- **Vídeo:** saiu do `ContactPage.js` e do `FAQPage.js`, com o véu branco que só
  lá estava para o esconder. `public/videos/landingpage.mp4` apagado (fica no
  histórico do git). Decisão do Rui: "Tira o vídeo."
- **Hero (`Hero.js`):** o título continua a escrever-se; o subtítulo, os botões e
  o esquema aparecem logo, sem espera nem animação. O Rui pediu para ver esta
  versão antes de a dar por boa.
- **Aviso de cookies (`CookieBanner.js`):** aparece logo, na primeira imagem da
  página, sem espera nem deslize (também pedido para ver). A escrita da resposta
  no `localStorage` ficou dentro de `try/catch`: com o armazenamento bloqueado, o
  aviso fecha na mesma. Saiu o `backdrop-blur-md` do cartão, que não se via
  (fundo branco sólido) e custava ~50 ms à primeira imagem, e entrou `relative`
  no lugar dele (armadilha em 7.4).
- **Imagens**, geradas dos mesmos originais, no tamanho em que aparecem com
  margem para ecrãs 3x, e com nomes novos (regra de 7.4):

  | Ficheiro novo | Tamanho | Peso | Era |
  |---|---|---|---|
  | `images/nexugal-n-132.png` | 132 × 130 | 16 KB | `nexugal-n.png`, 464 KB |
  | `icons/favicon-48.png` (separador) | 48 × 48 | 3 KB | `favicon.png`, 623 KB |
  | `icons/apple-touch-icon.png` (iPhone) | 180 × 180 | 19 KB | o mesmo |
  | `icons/icon-192.png` e `icons/icon-512.png` (`manifest.json`, e o de 512 no JSON-LD) | 192 e 512 | 21 e 113 KB | o mesmo |
  | `icons/portugal-120.png`, `icons/united-states-120.png` | 120 × 120 | 9 KB cada | 512 px, 25 KB cada |
  | `images/rui-240.jpg` | 240 × 356 | 13 KB | `rui.jpg`, 64 KB |

  O ícone foi posto ao centro de um quadrado transparente, sem o deformar (o
  original não era quadrado). Os originais saíram do `public/` e ficam no
  histórico do git.
- **Letras:** os mesmos três ficheiros que a Google servia (conjunto "latin", 76
  KB, iguais byte a byte) em `src/fonts/`, com as regras `@font-face` da Google
  copiadas para o `index.css`, só com o endereço trocado. Saíram do `index.html`
  a folha da Google, os dois `preconnect` e o `dns-prefetch`. Os caracteres fora
  do conjunto "latin" (setas, símbolos e emojis, quase todos no admin) não
  existem em nenhum conjunto destas letras e já vinham da letra do sistema. As
  três letras são de licença livre (SIL Open Font License 1.1).
- **Código em partes (`App.js`):** `PrivacyPolicyPage`, `AdminLoginPage` e
  `AdminLeadsPage` com `React.lazy`, dentro de um `Suspense` (`APedido`). O `SEO`
  da política continua no ficheiro principal. O resto do site ficou no principal
  de propósito, para abrir de imediato (sobretudo o contacto). O comentário
  "Admin — Login", que estava por cima da rota do Sobre, passou para o sítio
  certo.

#### Resultados

Os dois builds servidos no computador, telemóvel em 4G lenta com o processador 4
vezes mais lento, mediana de 3 medições:

| | Antes | Depois |
|---|---|---|
| Página inicial, visitante novo: página composta (LCP) | 4,0–4,7 s | 2,7 s |
| Página inicial, já respondeu ao aviso: página composta | 4,7 s | 2,6 s |
| Página inicial: acaba de carregar | 12,5 s | 3,9 s |
| Página inicial: descarregado | 1,9 MB | 0,25 MB |
| Contacto e FAQ: acaba de carregar / descarregado | 18,9 s / 3,1 MB | 3,0 s / 0,2 MB |
| Sobre: acaba de carregar / descarregado | 10,0 s / 1,5 MB | 3,0 s / 0,2 MB |
| JavaScript principal, comprimido | 106 KB | 96 KB |

- A página composta passou a coincidir com a primeira imagem, em todas as
  páginas. No telemóvel, o elemento que a marca passou a ser o subtítulo do hero
  ou o texto do aviso de cookies.
- **A primeira imagem (FCP) não desceu:** fica nos 2,5–2,7 s, o tempo de chegar e
  correr o JavaScript. Na primeira visita à página inicial até chega ~0,15 s mais
  tarde (2,68 contra 2,51 s), porque já traz o aviso de cookies. Mas chega
  completa, em vez de mostrar só o cabeçalho e o início do título. O que baixaria
  a primeira imagem é a pré-renderização (7.2, ponto 11).
- O ganho das letras não aparece nestas medições: o simulador atrasa cada pedido
  mas não imita o tempo de abrir uma ligação a outro servidor, que era o custo
  da Google Fonts. Vê-se no PageSpeed, depois de publicar.
- Estimativa, por confirmar depois de publicar: a nota do PageSpeed no telemóvel
  deve passar de 75 para perto de 90.
- Há um vídeo do carregamento lado a lado, antes e depois, que se mandou ao Rui
  (não está no repositório).

#### Verificado

- Build com `CI=true`: `Compiled successfully.` Teste de contraste: 18 de 18,
  com as duas linhas `DIVIDA` de sempre.
- Auditoria de contraste de 7.5: zero falhas nas dez páginas a 380 e a 1280 px,
  e na página inicial também a 1024 e a 1920 px (146 textos na página inicial).
  Sem scroll para o lado. As três letras carregam do próprio site.
- No build: nenhuma referência à Google Fonts nem às imagens antigas; chatbot
  fora (`simulateAIResponse` e `ChatWidget` com zero ocorrências); as letras em
  `static/media/` com nome com hash.
- As páginas em partes abrem: política em PT e EN, com o título certo, e a
  entrada e o painel do admin (no computador o painel só dá erro de rede, por não
  haver backend a correr).
- Capturas das páginas inteiras, antes e depois, a 380 e a 1280 px: iguais,
  exceto o fundo do contacto e da FAQ (saiu a névoa do vídeo), o N, as bandeiras
  e a fotografia do Sobre (reduzidos, iguais a olho) e o alisamento das letras de
  alguns textos que perderam a animação.

#### Depois de publicar (22/09)

Verificado no site público, logo a seguir: o HTML e o `main.d629c167.js` são os
novos (`77cbc5b`); as letras vêm de `static/media/`; os três ficheiros à parte,
as imagens novas e o `manifest.json` respondem; nenhuma Google Fonts; o
`main.js.map` continua fechado (403); e o formulário continua apontado ao
endereço do Railway, sem `localhost:8000` (mas o backend está em baixo, secção 6).

**PageSpeed da Google, na página inicial:**

| | Antes (21/09) | Depois (22/09) |
|---|---|---|
| Telemóvel: nota | 75 e 76 | **99** |
| Telemóvel: primeira imagem (FCP) / página composta (LCP) | 2,7 s / 5,1 s | 1,2 s / 2,0 s |
| Telemóvel: Speed Index / TBT / CLS | 4,4 s / 0 ms / 0,005 | 2,4 s / 10 ms / 0,005 |
| Computador: nota | 99 | **94** (três análises iguais) |
| Computador: FCP / LCP / CLS | | 0,2 s / 0,4 s / **0,155** |

**O `velocidade.py` do Rui no site público** (`nexugal-telemovel-20260922-0048.json` e
`nexugal-desktop-20260922-0050.json`, comparados sozinhos com os de 21/09):

| Telemóvel, 4G lenta | 21/09 | 22/09 |
|---|---|---|
| Página inicial: página composta (LCP) | 5,0 s | 2,8 s |
| Página inicial: descarregado | 1,90 MB | 248 KB |
| Contacto, FAQ e Sobre: página composta | 2,2–2,3 s | 2,1–2,2 s |
| Contacto, FAQ e Sobre: descarregado | 1,42–1,47 MB | 209–222 KB |

No computador, tudo "bom": página inicial 0,7 s (era 0,8), as outras 0,3–0,4 s.
O "Other 24 KB" que sobra na página inicial é o ícone do separador (3 KB) e o do
Android, que o Chrome vai buscar ao `manifest.json` (21 KB).

**O salto no computador (CLS 0,155), novo com esta versão.** A Google diz que
quem salta é a secção de exemplos inteira (0,154), e que a causa é a letra Inter
("Fonte da Web", `inter-latin…woff2`). A página desenha-se primeiro com a letra
do sistema e troca quando a Inter chega; na máquina Linux do PageSpeed a letra do
sistema tem outras medidas, o texto do hero parte as linhas de outra maneira, o
hero muda de altura e empurra os exemplos. Antes não acontecia porque as letras
vinham dos servidores da Google, que no teste da própria Google chegam antes da
primeira imagem. No Windows o efeito é pequeno: medido em local, perfil de
computador, 0,023 na versão nova contra 0,003 na antiga (o que salta é o aviso
de cookies, que agora já está no ecrã quando as letras chegam). No telemóvel não
se nota (0,005), porque a secção empurrada fica abaixo do ecrã.

**Correção proposta, não feita (espera pelo Rui, obriga a publicar outra vez):**
pedir a Inter e a Space Grotesk logo no `<head>` (`<link rel="preload" as="font"
type="font/woff2" crossorigin>`), para já estarem cá quando a página se desenha.
Cuidados: o pré-carregamento precisa de endereços fixos, e as letras em
`src/fonts` saem com nome com hash. Saída provável: passá-las para `public/fonts`,
com nome fixo. Por confirmar com um build: se o Create React App 5 aceita um
`url('/fonts/...')` no `index.css` ou se tenta resolvê-lo e falha; nesse caso,
declarar os `@font-face` no próprio `index.html`. E no telemóvel em
rede lenta os 70 KB de letras disputam a rede com o JavaScript: medir se a
primeira imagem piora e, se piorar, usar `fetchpriority="low"`. Confirmar no
PageSpeed depois de publicar.

#### O que fica por fazer

- **Juntar ao `rui/site-branco`** (o site já serve o `rui/velocidade`, secção 6).
  A app do Claude Code bloqueou o push para o `rui/site-branco`: fazê-lo com o
  Rui, ou fica para o Henrique. O `main` continua atrás dos dois (7.2, ponto 10).
- **O salto no computador**, acima: correção proposta, à espera do Rui.
- **Pré-renderização** (7.2, ponto 11): é o que falta para a primeira imagem
  baixar dos ~2,5 s. Falar com o Henrique.
- **Cache**, no `vercel.json` da raiz (falar com o Henrique): o JavaScript e o
  CSS têm `s-maxage` (só a Vercel guarda; o browser volta a perguntar em cada
  visita) e as imagens `max-age=0`. Um cabeçalho de cache longo para `/static/`,
  cujos nomes levam hash, aceleraria as visitas seguintes.
- **O CSP do `vercel.json`** ainda autoriza `fonts.googleapis.com` e
  `fonts.gstatic.com`. Já não é preciso, mas não faz mal; arrumar com o Henrique.

### 7.12 O formulário que dizia "[object Object]" (24/09/2026)

O Rui: "o Railway está resolvido, mas eu não consigo preencher o formulário do
site". Perguntado o que aparecia no ecrã, respondeu: **"[object Object]"**.

**A causa, em duas metades.**

Primeira, do lado do backend: o `LeadIn` do `main.py` exige **nome com pelo menos
2 caracteres e mensagem com pelo menos 5**. O formulário não impunha nenhum dos
dois. A mensagem é facultativa e, quando fica vazia, segue uma linha automática
que passa à folga, mas **quem escrevesse uma mensagem curta ("ola", "sim", um
número) levava com uma recusa 422**. O mesmo com um nome de uma letra.

Segunda, do lado do frontend, e é esta que escondia a primeira. O `ContactPage.js`
fazia `throw new Error(data.detail || ...)`, e nessas recusas o `detail` do
FastAPI não é uma frase: é a **lista** de erros de validação, um objeto por campo.
Passar uma lista ao `new Error` dá a mensagem `"[object Object]"`, que foi
exatamente o que o Rui viu. O mesmo caminho mostrava "Failed to fetch", em inglês
e na página portuguesa, quando o servidor estava em baixo (era o que a secção 6
registava a 22/09).

Ou seja: o formulário recusava o contacto e não dizia o que estava mal. Quem
tentasse não tinha maneira de adivinhar, e o contacto perdia-se.

**O que se fez** (só `ContactPage.js` e `translations.js`):

- **`erroLegivel(data, f)`**, no topo do `ContactPage.js`: aceita o `detail` como
  frase ou como lista, procura em cada item o campo recusado (o último elemento
  do `loc`) e devolve a frase que lhe corresponde no `translations.js`, na língua
  da página. Campos recusados ao mesmo tempo saem numa frase só, sem repetições.
  Se o campo não for nenhum dos conhecidos, fica o aviso geral.
- **Sete textos novos** em `contact.form`, PT e EN: `nameError`, `emailError`,
  `phoneError`, `companyError`, `messageError`, `sendError` (recusa sem campo
  identificado) e `networkError` (servidor inalcançável, no lugar do
  "Failed to fetch").
- **A recusa deixou de ser uma exceção.** O `catch` passou a apanhar só o que é
  mesmo falha de rede, e mostra o `networkError`. O `response.json()` ficou dentro
  do seu próprio `try`: uma resposta que não seja JSON (uma página de erro 502)
  deixou de rebentar ali.
- **Validação antes de o pedido sair**, com os mesmos mínimos do backend: nome com
  menos de 2 caracteres e mensagem escrita com menos de 5 são apanhados no
  `handleSubmit`, depois do `trim`. No HTML, `minLength={2}` no nome e
  `minLength={5}` na mensagem (o `minLength` só morde num campo que foi escrito,
  por isso deixá-la vazia continua a passar). Assim o visitante é avisado no
  próprio campo e o 422 deixa de acontecer em uso normal.
- **O `pattern` do telefone estava morto.** Era `[+0-9 ().-]+`, e o browser compila
  o `pattern` como expressão regular em modo `v`, onde `(`, `)` e `-` soltos dentro
  dos parênteses retos são erro de sintaxe. Um `pattern` que não compila é
  **ignorado em silêncio**: o campo aceitava "tlm 912345678" e
  "912345678/253123456". Passou a `[+0-9 \(\)\.\-]+`, que compila. Aceita os
  formatos de sempre (`912345678`, `+351 912 345 678`, `+351-912-345-678`,
  `(351) 912.345.678`) e recusa letras e barras. **Vale para qualquer `pattern`
  novo:** escapar os parênteses e o traço, e confirmar no browser que recusa
  mesmo, porque um `pattern` inválido não dá erro nenhum à vista.

**O que se manteve igual, de propósito:** o corpo do pedido. Comparado byte a byte
com o que o site publicado envia, é o mesmo JSON, campo a campo.

**Verificado:**

- Backend: `/api/health` a 200, e o pedido de verificação de origem a autorizar
  `https://www.nexugal.com` e `https://nexugal.com` (o `nexugal.com` responde 308
  para o `www`). O site publicado aponta ao Railway, sem `localhost:8000`.
- **Envio real ao backend**, autorizado pelo Rui, direto da origem do site: três
  leads gravados, **ids 9, 10 e 11**, com nome "Teste Nexugal" e "Teste"
  (**para o Henrique apagar**). Foi o que confirmou que a recusa era de validação
  e não do servidor: mensagem de 3 caracteres e nome de 1 letra deram 422, e os
  restantes deram `{"success":true}`.
- `CI=true npm run build`: `Compiled successfully.` Teste de contraste: 18 de 18.
- No build servido, com o envio simulado (substituir o `window.fetch` e devolver a
  resposta que se quer): mensagem de 3 letras, mensagem só com espaços, nome de 1
  letra, 422 num campo, 422 em dois campos ao mesmo tempo, resposta em HTML e
  falha de rede. **Todos mostram uma frase legível, em PT e em EN, e nenhum
  mostra "[object Object]".** O caminho de sucesso continua a acabar na mensagem
  de sucesso, e o botão destrava depois de um erro.
- Auditoria de contraste de 7.5, com o aviso vermelho no ecrã: zero falhas em
  `/contacto` e `/us/contact`, a 380 e a 1280px, sem scroll para o lado.

**Publicado no mesmo dia** (secção 6), e verificado no site público:

- O site serve o `aa99001` (`main.69c904a1.js`), a apontar ao Railway. As frases
  novas estão no ficheiro, em PT e EN, e as três ocorrências de "object Object"
  que lá restam são do próprio React e da mensagem deste commit, que a Vercel
  grava nas variáveis do build.
- **O caso que o Rui viu, refeito no site real:** mensagem de 3 letras dá "A
  mensagem é facultativa, mas escrita tem de ter pelo menos 5 caracteres.", e
  **não sai pedido nenhum** para o backend.
- **Envio a sério pelo formulário do site**, o passo que não se testa a partir do
  computador: `200`, `{"success":true,"id":12}` e a mensagem de sucesso no ecrã.

**Leads de teste para o Henrique apagar: ids 9, 10, 11 e 12**, com os nomes "Teste
Nexugal", "Teste" e "Teste Claude, apagar". Os emails correspondentes foram para a
caixa da Nexugal.

### 7.13 A junção com o trabalho do Henrique, e a verificação do email e do telefone (24/09/2026)

**O Henrique tinha corrigido o mesmo problema, e ninguém deu por isso.** A 23/09 às
22h29 fez o `636595c` no `rui/velocidade`, "correcao da expressao regular do
telefone e tratamento de erros do formulario de contacto". O trabalho de 7.12
começou no dia seguinte **sem `git pull`**, e por isso repetiu-o. A regra da
secção 4 existe por causa disto: **`git fetch origin` e `git pull` antes de
começar, mesmo quando a pasta parece estar em dia.** A pasta estava no `dd8315c`
e o GitHub já ia no `636595c`.

O que ele fez, e o que ficou de cada um depois da junção (`git merge`, dois
conflitos no `ContactPage.js`, resolvidos à mão):

| | Henrique (23/09) | 7.12 (24/09) | Ficou |
|---|---|---|---|
| Mensagem curta | aceita e junta à linha automática | bloqueia e pede 5 caracteres | **a dele** |
| Erro do backend | junta os `msg` do FastAPI, em inglês, e `JSON.stringify` no pior caso | frase nossa por campo, PT e EN | a de 7.12 |
| Telefone | `[0-9+\s().-]+` | `[+0-9 \(\)\.\-]+` | a de 7.12 |
| Sem rede, resposta não-JSON | não tratados | tratados | a de 7.12 |

**A solução dele para a mensagem é melhor e passou a ser a do site**, por decisão
do Rui: quem escreve "ola" não é travado, a linha automática vai à frente e o que a
pessoa escreveu segue atrás ("Pedido de contacto. Soube de nós através de:
Pesquisa online. ola"). Nenhum contacto se perde por causa do tamanho da mensagem.
Saíram com ela a validação prévia da mensagem e o `minLength={5}` do textarea. O
`messageError` ficou no `translations.js`, porque o `erroLegivel` ainda o usa se o
backend recusar a mensagem por outro motivo.

**A correção do telefone dele não funcionava**, e é um erro fácil de repetir: o
`[0-9+\s().-]+` continua a não compilar em modo `v` pelo mesmo motivo que o
original (os parênteses e o traço por escapar), e o campo continuava a aceitar
"abcdefghi". Confirmado no browser, lado a lado com o outro.

#### O que o Rui pediu a seguir: apanhar os enganos no email e no telefone

Três decisões dele, a 24/09, todas sobre o formulário não perder contactos por
causa de uma gralha.

**Telefone: contam-se os dígitos, de qualquer país.** Entre 9 (um número
português) e 15 (o máximo da norma E.164, com indicativo). Tudo o que não é
dígito é ignorado na conta, por isso "+351 912 345 678" e "912345678" valem o
mesmo. O `pattern` continua a recusar letras e barras; a contagem apanha o que
ele não apanha, que é o número cortado a meio. Aviso novo: `phoneDigitsError`.
**Não se apertou aos nove dígitos portugueses**, por decisão do Rui: o campo foi
feito para qualquer país e assim fica.

**Email: recusa-se o que não é endereço, e sugere-se a correção das gralhas.**

- O `type="email"` do browser aceita `rui@exemplo`, sem terminação. O
  `EMAIL_VALIDO` exige um domínio com ponto e sem pontos seguidos. Quem falhar
  leva o `emailError`, que já existia.
- **A sugestão não recusa nada.** Quando a pessoa sai do campo, compara-se o
  domínio escrito com os de `DOMINIOS_COMUNS` e mede-se quantas letras é preciso
  trocar para lá chegar (distância de edição, a função `distancia`). Uma ou duas é
  gralha; mais do que isso é outro domínio, e não se diz nada. Aparece então
  "Quis dizer rui@gmail.com?", com o endereço clicável que corrige o campo.
- **Os `DOMINIOS_COMUNS` não são uma lista de endereços aceites**, e há um
  comentário no código a dizê-lo. Um domínio de empresa entra na mesma. Medido:
  `gmail.con`, `gmial.com`, `hotmal.com`, `hotmail.co`, `outlok.com`, `yaho.com`
  e `sapo.ot` dão a sugestão certa; `nexugal.com`, `uminho.pt`,
  `empresa-qualquer.pt`, `nos.pt`, `meo.pt` e `sapo.pt` não dizem nada.
- **O critério aperta nos domínios curtos** (uma letra em vez de duas): `nos.pt` e
  `meo.pt` são ambos reais e ficam a uma letra de distância um do outro. Sem isso,
  quem tem `meo.pt` era convidado a "corrigir" para `nos.pt`.

**Armadilha, para quem testar isto por script:** o `onBlur` do React não ouve o
evento `blur`, ouve o `focusout`. Um `dispatchEvent(new Event('blur'))` não faz
nada e a sugestão nunca aparece, sem erro nenhum à vista. Com
`new FocusEvent('focusout', { bubbles: true })` funciona.

**Verificado:** `CI=true npm run build` com `Compiled successfully.`; teste de
contraste 18 de 18; auditoria de contraste de 7.5 com a sugestão no ecrã e com o
aviso do telefone no ecrã, em `/contacto` e `/us/contact`, a 380 e a 1280px, zero
falhas e sem scroll para o lado. Casos medidos no build: mensagem de 3 letras
(passa e vai completada), email sem terminação (recusado), telefone com 4 dígitos
e com 20 (recusados), telefone inglês `+44 20 7946 0958` (passa), e o clique na
sugestão a corrigir o campo.

### 7.14 O LinkedIn no rodapé e nos dados estruturados (25/09/2026)

Dois commits: `32ca5f3`, **publicado pelo Rui no mesmo dia** (secção 6), e o que
traz este texto e o `aria-label` em inglês, **não publicado**.

**O pedido do Rui:** ligar o site à página de empresa no LinkedIn, "para ajudar o
Google a indexá-la". O objetivo é o Google juntar o site e a página de empresa à
mesma entidade, e para isso a ligação tem de existir nos dois sentidos.

#### O que se fez

- **Ícone do LinkedIn no rodapé** (`Footer.js`), com o endereço
  `https://www.linkedin.com/company/nexugal`. **O bloco de redes sociais já estava
  construído** de antes deste trabalho: o SVG das três redes escrito à mão em
  `ICONES_REDES` e a constante `REDES` a decidir quais aparecem. Enquanto o
  endereço estiver vazio, o ícone dessa rede não sai, e sem nenhum preenchido some
  o bloco inteiro, título "Redes Sociais" incluído. Bastou preencher o do
  LinkedIn. O `target="_blank"` e o `rel="noopener noreferrer"` já lá estavam.
  **O Instagram e o Facebook continuam vazios**, à espera de contas que ainda não
  existem.
- **O brilho de néon que sobrava.** O hover desses ícones era
  `hover:shadow-[0_0_15px_rgba(0,209,255,0.2)]`, o ciano do site preto (7.1).
  Nunca se tinha visto, porque o bloco nunca chegava ao ecrã; ligar o LinkedIn
  punha-o à vista. Passou a `shadow-azul`, o relevo que o resto do site usa.
  Ficam dois `rgba(0,209,255,...)` no `AdminLeadsPage.js`, que é página interna.
  Armadilha geral em 7.4.
- **`founder` no JSON-LD da `Organization`** (`SEO.js`): um `Person` com
  `name: 'Rui Machado'` e `sameAs` para `https://www.linkedin.com/in/rui-machado-8330812a9/`.
  Ficou antes do `sameAs` da empresa, e só na `Organization`: o
  `ProfessionalService` não foi tocado.
- **O `sameAs` da empresa já tinha o LinkedIn**, escrito antes deste trabalho, com
  o mesmo endereço que o Rui pediu. Não foi preciso criar campo nenhum, e não há
  nem nunca houve JSON-LD no `public/index.html`: os blocos vivem todos no
  `SEO.js` (7.2, ponto 5).
- **O Instagram saiu do `sameAs`** (`https://www.instagram.com/nexugal`), por
  decisão do Rui depois de lhe ser mostrado: a conta não existe, e um `sameAs` que
  o Google não consegue confirmar joga contra o que se quer com o LinkedIn. Hoje o
  `sameAs` tem uma entrada só. **Quando as contas existirem**, entram nos dois
  sítios: aqui e na constante `REDES` do rodapé.
- **O `aria-label` segue a língua da página** (segundo commit): "Nexugal no
  LinkedIn" em português e "Nexugal on LinkedIn" em `/us`. Está em
  `footer.social.aria` no `translations.js`, com `{rede}` no sítio do nome da
  rede, pelo mesmo molde do `footer.copyright` e do seu `{year}`. À primeira
  ficou escrito no componente, em português nas duas línguas, como os do
  `Header.js` (7.9); o Rui mandou traduzir. **Uma rede nova não precisa de texto
  novo:** o nome sai do `ICONES_REDES`.

#### O que foi para o ar, revisto a pedido do Rui

Antes de publicar, ele quis saber o que mais ia no mesmo lote, por o ramo levar
muito mais do que este trabalho. **O `rui/formulario-erros` está 35 commits à
frente do `main`**, que são o site branco inteiro: a paleta e o hero (7.1), os
exemplos, o SEO (7.6), os lotes de 18/09 (7.7 a 7.10), a velocidade (7.11) e o
formulário (7.12 e 7.13). Nada disto é novo, está tudo descrito acima, e já
estava publicado desde 24/09.

Procurou-se trabalho a meio em `frontend/src` e `frontend/public`, e **não há**:
zero `TODO`, `FIXME`, `XXX` e `HACK`, zero linhas de código comentado, e o único
`console.log` está no `contraste.test.js`, que não vai para o site. No pacote
servido pelo site público confirmou-se também que **o chatbot continua de fora**
(`simulateAIResponse` e `ChatWidget` com zero ocorrências), e com ele a afirmação
falsa dos "200+ projetos" (secção 5), e que lá não aparecem nem o `admin123`, nem
o `localhost:8000`, nem o "Codificando o Amanhã", nem "Consultoria Tecnológica".

**O que vai no pacote e ninguém vê**, já conhecido e deixado de propósito: o
bloco `chatbot:` do `translations.js` (secção 5), onde ficam também um "NEXUGAL"
em maiúsculas e um "Digite sua mensagem" em português do Brasil, e o bloco
`services:` (7.2, ponto 9), cujo texto está atual mas não aparece em página
nenhuma.

#### Verificado

- `CI=true npm run build`: `Compiled successfully.` Teste de contraste: 18 de 18.
- Auditoria de contraste de 7.5: zero falhas em `/` a 1280px e em `/us` a 380px,
  sem scroll para o lado. Passou de 146 para 147 textos, que é o título "Redes
  Sociais" a aparecer pela primeira vez.
- No build servido, o ícone mede 40 por 40px, tem o endereço, o `target`, o `rel`
  e o `aria-label` certos em cada língua, e o `founder` está no JSON-LD nas dez
  páginas.
- **No site público, depois de publicado:** o pacote é o `main.1405c675.js`, saído
  do `32ca5f3`; o endereço do LinkedIn aparece duas vezes (o rodapé e o `sameAs`),
  o do Rui uma, e o do Instagram nenhuma.

#### O que fica por fazer

- **Pedir ao Google para reler a página inicial**, no Search Console. É assim que
  ele apanha o `sameAs` novo. Do outro lado, a página de empresa no LinkedIn deve
  ter o nexugal.com no campo do site, senão a ligação fica só num sentido.
- **O `aria-label` bilingue ainda não está publicado.**
- Os três ramos por juntar e o `main` atrás de todos continuam como estavam
  (7.2, ponto 10, e 7.11).

### 7.15 Código morto fora, menu do telemóvel, e o main em dia (25/09/2026)

Commits `a5157f5` (o código morto), `d4369b5` (o menu) e os dois de
documentação. **Publicado a 25/09**, dentro do merge para o `main` (7.16).

#### O chatbot e a grelha de serviços foram apagados

**Decisão do Rui:** "Decidi apagá-lo". A regra da secção 5 que mandava não
apagar deixou de valer, e foi reescrita.

Saiu:

| O quê | Onde | Quanto |
|---|---|---|
| A pasta do chatbot inteira | `src/chatbot/`, 13 ficheiros (componentes, contexto, hook, serviço, estilos e README) | 1123 linhas |
| O bloco `chatbot:` dos textos | `translations.js`, PT e EN | 18 linhas |
| O bloco `services:` dos textos | `translations.js`, PT e EN | 88 linhas |
| A menção ao `chatbot.css` | comentário do `index.css` | 1 linha |

**Nada disto chegava ao browser**, e por isso nada mudou no site:

- a pasta `src/chatbot/` não era importada por ninguém. Confirmou-se antes de
  apagar: fora da própria pasta, só o `translations.js` e um comentário do
  `index.css` diziam a palavra "chatbot";
- o bloco `services:` era texto da grelha de serviços antiga, que tinha saído a
  10/09 (7.1). **Nenhum componente o lia:** o rodapé usa o seu próprio
  `footer.services`, e o menu usa o `nav.services`. Esses dois ficam;
- o `chatbot.css` nunca entrava no CSS do site, porque só era importado pelos
  componentes que ninguém montava.

**O chatbot não tinha dependência nenhuma só dele:** importava React e o seu
próprio CSS, mais nada. O `package.json` não mudou.

A afirmação falsa dos "10+ anos de experiência e 200+ projetos entregues", que
vivia no `chatService.js`, foi-se com ele. Está no histórico do git, e é lá que
deve ficar.

#### O menu do telemóvel

**O que o Rui viu:** "EXEMPLOS DE SERVIÇOS" partia em duas linhas e ficava
encostado à esquerda, desalinhado dos outros, que estavam centrados.

**Eram duas causas, não uma:**

1. **O alinhamento.** Os cinco itens estão num `flex` com `items-center`, o que
   centra a caixa de cada um, mas não o texto lá dentro. Os itens são de dois
   tipos: "Home" e "Exemplos de serviços" são `<a>`, e o browser dá-lhes
   `text-align: start`; os outros três são `<button>`, e aí o browser dá
   `text-align: center`. Enquanto o texto coube numa linha, a diferença não se
   via, porque a caixa encolhe ao texto. **Assim que um item partiu, apareceu.**
2. **A largura.** A 20 caracteres, 24px e `tracking-[0.2em]`, o item pede 389px.
   Um telemóvel pequeno tem 320.

**O que se fez**, nos cinco itens e só no menu do telemóvel: `text-center`, e
abaixo dos 640px `text-xl` com `tracking-widest` (que é 0.1em), voltando a
`text-2xl` e `tracking-[0.2em]` a partir daí. O menu do telemóvel desaparece aos
768px, por isso o tamanho grande só se vê na faixa dos 640 aos 767. (Desde
18/10 o menu do telemóvel vai até aos 1023px, e o tamanho grande vê-se dos 640
aos 1023: 7.29.)

**Porquê 20px e 0.1em, e não outra coisa.** Mediu-se o item em onze combinações,
com o texto sem quebra. A 320px o espaço útil são os 320, porque o menu não tem
margem lateral. Os candidatos que cabiam: 20px com 0.1em dá 284px, 18px com
0.15em dá 274px, 20px com 0.15em dá 304px. Escolheu-se o primeiro, que é o que
guarda mais tamanho de letra e ainda deixa 18px de cada lado. **Se um item novo
for mais comprido do que este, a conta refaz-se:** o limite é o texto português,
que é sempre o maior ("SERVICE EXAMPLES" pede 227px nas mesmas condições).

**No computador não mudou nada**, e isso mediu-se: os itens do menu de cima
continuam a 15px com 2,25px de espaçamento, e a camada do telemóvel continua em
`display: none` aos 1280px.

#### Verificação do Google no repositório: não existe

O Rui perguntou; procurou-se em todo o repositório, incluindo o `.git` e o
`build`. **Não há nada:** nenhuma etiqueta `google-site-verification`, nenhum
ficheiro `google*.html`, e também nada do Bing, do Yandex ou do Facebook. A
pasta `frontend/public` tem só `icons`, `images`, `logos`, `videos`,
`index.html`, `manifest.json`, `robots.txt` e `sitemap.xml`. Não se criou nada,
por instrução dele.

Quer dizer que **a propriedade no Search Console, se existir, foi verificada por
outro caminho** (o registo do domínio por DNS, ou a conta do Google Analytics ou
do Tag Manager), ou então ainda não existe. Confirma-se entrando no Search
Console, não no código. Se um dia for preciso verificar por ficheiro ou por
etiqueta, o sítio é o `frontend/public/`.

#### O main passa a ser o ramo de trabalho

Até aqui o `main` esteve parado no `f5d9bd8` desde 10/09, e o site foi sendo
publicado a partir de ramos: primeiro o `rui/site-branco`, depois o
`rui/velocidade`, depois o `rui/formulario-erros`. Eram três ramos por juntar
(7.2, ponto 10, e 7.11), e publicar a partir do `main` devolvia o site ao fundo
preto.

**Neste lote isso acaba.** O `rui/formulario-erros` já contém os outros dois, por
ter saído deles em cadeia, por isso juntá-lo ao `main` junta tudo de uma vez.
Confirmou-se antes de avançar que **o `main` não tinha nenhum commit que o ramo
não tivesse**, e que continuava no `f5d9bd8`, o commit de onde o ramo saiu: o
merge não tem nada a resolver.

A partir daqui:

- **o `main` é o que está publicado**, e é dele que se faz o ramo seguinte;
- a pasta local fica no `main`, para o `vercel --prod` seguinte sair de lá;
- a regra 2 da secção 4 passa a dizer isto.

#### Verificado

- `CI=true npm run build`: `Compiled successfully.` O JavaScript principal
  perdeu 1,05 kB comprimidos, que eram os textos órfãos. O CSS não mudou, o que
  confirma que o `chatbot.css` nunca lá estava.
- Teste de contraste: 18 de 18.
- **Nada visível mudou com as remoções:** a auditoria de 7.5 conta os mesmos 147
  textos da página inicial de antes do lote, com zero falhas e sem scroll para o
  lado. (Se der 142, é o aviso de cookies já respondido, não uma perda: são os
  cinco textos dele.)
- **Menu do telemóvel medido a 320, 360 e 390px, em PT e EN:** os cinco itens
  centrados ao pixel, um em cada linha, sem scroll para o lado. O mais comprido
  fica em 284px em português e 227px em inglês.

#### O que fica por fazer

- **Publicar**, a partir do `main`, quando o Rui quiser.
- Os pendentes antigos ficam como estavam: o Moloni na tira (7.2, ponto 4), a
  dívida do azul-claro (ponto 7), a pré-renderização (ponto 11), e a cache e o
  CSP do `vercel.json` (7.11).

### 7.16 O merge para o main, o GitHub CLI, e a primeira publicação do main (25/09/2026)

**Pull Request [#1](https://github.com/henriquesbruzzi/landing-page-automatizar-empresas/pull/1)**,
junto ao `main` no commit de merge `4a7f7c2`, e publicado no mesmo dia.

#### O que o merge resolveu

O `main` estava parado no `f5d9bd8` desde 10/09, e o site andou duas semanas a
ser publicado a partir de ramos: primeiro o `rui/site-branco`, depois o
`rui/velocidade`, depois o `rui/formulario-erros`. Como cada um saiu do
anterior, o último continha os três, e juntar só ele bastou. Antes de avançar
confirmou-se que **o `main` não tinha nenhum commit que o ramo não tivesse**.

São 40 commits, e o PR leva o resumo por lotes, para o Henrique ler. **Feito com
commit de merge, não com squash**, por instrução do Rui: um squash juntava os 40
num só e apagava o histórico que ele quer que o Henrique veja.

**Os três ramos não foram apagados.** Ficam como estão, e este ficheiro
refere-os em vários sítios.

#### O GitHub CLI

Instalado a pedido do Rui com `winget install --id GitHub.cli` (versão 2.101.0) e
ligado à conta `ruimachado4`, com as permissões `repo`, `read:org` e `gist`. É
com ele que o Claude abre e junta os Pull Requests. O executável está em
`C:\Program Files\GitHub CLI\gh.exe`; **numa sessão nova o `gh` pode não estar
no PATH do Git Bash**, e então chama-se pelo caminho completo.

**Armadilha que custou três tentativas, e é fácil de repetir.** A sessão faz-se
com `gh auth login --web`, que imprime um código de uma só vez e fica a
perguntar ao GitHub se já foi autorizado. Duas coisas correram mal:

- **Cada execução gera um código novo e mata o valor do anterior.** Gerou-se um
  código numa tentativa de teste, parou-se o processo, e gerou-se outro. O Rui
  autorizou um código cujo processo já não existia, e a autorização não teve
  onde aterrar. **Gerar um código de cada vez, e nunca deixar dois vivos.**
- **O `gh` copia o código para a área de transferência**, e dizer ao Rui para
  colar é o que torna o erro de cima invisível: ele cola o que lá estiver, que
  pode ser de uma tentativa anterior. **Dar o código escrito, e dizer para o
  escrever à mão.**

O processo tem de ficar a correr enquanto o Rui autoriza, por isso lança-se em
segundo plano e lê-se o código do ficheiro de saída. Vê-se que resultou com
`gh auth status`, que tem de dizer `Logged in to github.com account ruimachado4`.

#### A publicação

**Foi o Claude a correr o `vercel --prod`**, pela primeira vez, com autorização
expressa do Rui nesse pedido. A app do Claude Code já não o bloqueou, ao
contrário do que 7.11 registava a 22/09. Correu na pasta principal, com `--yes`
para não esperar por respostas.

Repetiu-se o **"Error: Not authorized" à primeira e passou à segunda**, pela
quarta vez seguida (22, 24 e 25/09, duas vezes). **Já não vale a pena investigar:
a resposta é repetir o comando.**

#### Verificado no site real, depois de publicar

- O site serve o `main.7609a02e.js`, com `VERCEL_GIT_COMMIT_REF: "main"` e o
  commit `4a7f7c2`.
- **O menu do telemóvel, a 320px:** os cinco itens centrados ao pixel (todos com
  o centro em 160), um em cada linha, a 20px. "EXEMPLOS DE SERVIÇOS" ocupa 284px.
- **O ícone do LinkedIn no rodapé:** 40 por 40px, com o endereço da página de
  empresa, `target="_blank"`, `rel="noopener noreferrer"` e o rótulo certo.
- **O código morto saiu mesmo:** zero ocorrências de `simulateAIResponse`,
  `ChatWidget`, "assistente virtual" e "Digite sua mensagem" no pacote servido.

**Nota sobre o JSON-LD:** no painel do Claude escondido ele não aparece, porque a
biblioteca só escreve quando o browser desenha o ecrã (7.4). Confirmou-se no
pacote que o site serve, onde o LinkedIn da empresa aparece duas vezes e o do
Rui uma. Não é falha do site.

#### O que muda daqui para a frente

- **O `main` é o ramo de trabalho e o de publicação.** A pasta local fica nele.
- O Claude junta ao `main` sozinho as mudanças que não se veem, e manda
  pré-visualização antes das que se veem (regra na secção 4, ponto 6).

### 7.17 O Sobre com "Como começou" (26/09/2026)

Pedido do Rui, com o texto escrito por ele. **Aprovado em local** (`npm start`),
sem pré-visualização da Vercel: o Rui viu e aprovou antes do merge.
**Publicado a 26/09/2026 pelo Claude**, com autorização do Rui, com
`vercel --prod` a partir do `main`: o site serve o `main.34a38a38.js`, com
`VERCEL_GIT_COMMIT_REF: "main"` e o commit `ad0579b` (o merge do PR #3), e o
texto novo está no pacote. O "Error: Not authorized" voltou à primeira e passou
à segunda, pela quinta vez seguida.

**O que mudou** (`translations.js` e `About.js`):

- Saiu o parágrafo do topo, "Ajudamos empresas a tirar do meio o trabalho
  manual..." (`about.description`, PT e EN). A frase não se perdeu: é agora o
  fim do último parágrafo da secção nova.
- Saiu o parágrafo "O nosso fundador é licenciado..." (`about.founders.intro`).
  No lugar dele, a secção **"Como começou"** (EN "How it started"), em
  `about.historia`: `titulo` e `paragrafos[]`, um parágrafo por entrada.
- O cartão do Rui Machado tem texto novo (`founders.people[0].description`).
- O texto PT é o do Rui, tal e qual. O inglês foi escrito pelo Claude e
  aprovado pelo Rui.

**Desenho:** a secção tem a largura do cartão por baixo (`max-w-2xl`) e está
alinhada à esquerda, porque quatro parágrafos centrados liam-se mal (escolha do
Claude, aprovada pelo Rui). O título é um `h3` em Space Grotesk azul-profundo,
24px no telemóvel e 30px a partir de 768px, um tamanho abaixo do "Sobre a
Nexugal".

**Verificado:** `CI=true npm run build` com `Compiled successfully.`; zero
travessões no `translations.js`; auditoria de contraste de 7.5 em `/sobre` a
1280px com zero falhas; `/sobre` e `/us/about` sem scroll para o lado a 380px.

**O que isto torna velho:** o que 7.1, ponto 5, e 7.0 dizem sobre os textos do
Sobre.

### 7.18 O "quem somos" passa para a página inicial, e a página do Sobre sai (02/10/2026)

**Substituído a 16/12/2026 (7.46): o Sobre voltou a ter página própria.**

Ramo `rui/quem-somos-na-inicial`, com Pull Request aberto e **por juntar**: é
uma mudança que se vê, e o Rui pediu para a ver em local antes do merge e da
publicação.

**O pedido do Rui:** juntar o "Quem somos" à secção "Como trabalhamos" da
página inicial, e apagar a página do Sobre.

#### O que mudou

- **A secção "Como trabalhamos" (`Process.js`) tem duas colunas** a partir de
  1024px. À esquerda, "QUEM SOMOS", o título "Como começou" e cinco parágrafos
  novos, escritos pelo Rui. À direita, "COMO TRABALHAMOS", "Do primeiro dia até
  andar sozinho" e os quatro passos de sempre, com os mesmos textos. Saiu o
  título grande centrado: cada coluna tem o seu, os dois a 30px no telemóvel e a
  36px a partir de 768px. No telemóvel empilham, com a história primeiro.
  Ficaram o fundo neve e a linha fina do topo.
- **Os passos deixaram de ser cartões** e passaram a uma linha do tempo
  vertical: o círculo numerado de sempre (agora com fundo branco), o rótulo em
  maiúsculas espaçadas à altura do meio do círculo, e o texto por baixo, sem
  caixas. **A linha liga os círculos:** cada passo, menos o último, desenha o
  troço que vai do fundo do seu círculo ao topo do seguinte, e por isso liga-os
  seja qual for a altura do texto. Substitui a "linha órfã" do telemóvel (7.3).
- **Destaques a azul nos parágrafos.** No `translations.js` marcam-se entre
  parênteses retos, `[mais de dez países]`, e saem a azul sem eles
  (`comDestaques`, no `Process.js`). O Rui pediu-os no azul do "andar sozinho",
  o azul-vivo, que dá 3,07 para 1 sobre o neve; em texto corrido o mínimo é 4,5.
  Perguntado, escolheu o **azul-médio** (6,36 para 1). O "andar sozinho" do
  título continua azul-vivo: em letra grande passa (o mínimo aí é 3).
- **Ids:** a secção passou de `processo` a `sobre`. O `processo` ficou na coluna
  dos passos, para o "Como trabalhamos" do rodapé continuar a descer até eles,
  com uma margem de cima (`scroll-mt-16 md:scroll-mt-20`) para o rótulo não
  ficar colado ao menu.
- **Menu:** o SOBRE, no computador e no telemóvel, passou de botão que mudava de
  página a ligação `#sobre`, igual ao EXEMPLOS DE SERVIÇOS: o mesmo scroll suave
  e a mesma folga do menu fixo (o `scroll-padding-top` do `index.css`). No
  telemóvel continua centrado como os outros (7.15). **Rodapé:** o "Sobre"
  passou de `/sobre` (EN `/us/about`) a `#sobre`.
- **O `/sobre` e o `/us/about` levam à secção** (`App.js`): `/sobre` vai para
  `/#sobre` e `/us/about` para `/us#sobre`, sem deixar a página antiga no
  histórico do browser. Quem redireciona é o próprio site, no browser, e não a
  Vercel (ver "O que fica por fazer").
- **`useAncoraAoChegar`** (`src/hooks/`, novo), usado na página inicial: quem
  chega com uma secção no endereço (`/#sobre`, `/us#exemplos`) cai nela. O
  browser não o faz sozinho, porque a secção ainda não existe quando a página
  abre. Salta seco, sem a animação, que atravessaria a página toda. Só corre ao
  chegar, para não cortar o scroll suave dos cliques no menu. E volta a acertar
  quando as letras e as imagens acabam de chegar, se o visitante ainda não mexeu
  na página: o Chrome e o Firefox compensam sozinhos o que muda de altura por
  cima da secção, o Safari não.
- **Saiu, por deixar de ser usado:** `pages/SobrePage.js`, `components/About.js`;
  no `translations.js`, o `about.title`, o `about.titleHighlight` e o
  `about.founders` (PT e EN); no `SEO.js`, o `about` (título, descrição e o
  caminho de navegação do JSON-LD); e as duas entradas do `sitemap.xml`, que tem
  agora oito páginas.
- **O cartão do fundador saiu do site**, com a fotografia
  (`images/rui-240.jpg`, apagada; está no histórico do git). Perguntado, o Rui
  confirmou. O `founder` do JSON-LD (o Rui Machado, com o LinkedIn, 7.14) fica:
  é da `Organization`, não da página.

O português é o do Rui, tal e qual. O inglês foi escrito pelo Claude, para o
Rui rever: o primeiro e o terceiro parágrafos são os aprovados a 26/09 (7.17),
só com os destaques.

#### Verificado

- `CI=true npm run build`: `Compiled successfully.` Teste de contraste: 18 de 18.
- Auditoria de contraste de 7.5 na página inicial, PT e EN, a 380, 1024, 1280 e
  1920px: zero falhas, sem scroll para o lado. Na secção, o texto mais justo é o
  "andar sozinho" do título (3,07, para um mínimo de 3), igual ao que já era.
- Medido no build: colunas de 416px a 1024 e de 528px a partir de 1280; "Como
  começou" numa linha e o título dos passos em duas (três em inglês, a 380px);
  cada troço da linha começa no fundo de um círculo e acaba no topo do seguinte
  (0 a 1px de diferença); o rótulo de cada passo ao meio do seu círculo.
- Saltos medidos como em 7.4, sem a animação, que o painel escondido não faz: o
  SOBRE do menu, o EXEMPLOS DE SERVIÇOS e o "Sobre" do rodapé deixam a secção a
  80px do topo, a altura do menu; o "Como trabalhamos" do rodapé deixa a coluna
  dos passos a 160px. No telemóvel, o SOBRE fecha o menu e cai no mesmo sítio.
- `/sobre` e `/us/about`, abertos pelo endereço, no build e no `npm start`:
  acabam em `/#sobre` e `/us#sobre`, com a secção a 80px do topo, o título e o
  canonical da página inicial na língua certa, e nenhum erro nem aviso na
  consola.

#### O que fica por fazer

- **O Rui ver em local e aprovar**, antes do merge e da publicação.
- **Redirecionamento no servidor** (falar com o Henrique): uma regra `redirects`
  no `vercel.json` da raiz dava ao Google um 308 de `/sobre` para `/`, em vez de
  uma página que muda de endereço depois de abrir. O Google segue os dois, mas
  recomenda o do servidor. **Feito no mesmo dia, a pedido do Rui (7.19).**
- **Search Console:** depois de publicar, pedir ao Google para reler o
  `sitemap.xml`, que já não tem o `/sobre`.

**O que isto torna velho:** 7.1, ponto 5 (a página do Sobre), 7.17 inteiro, a
decisão da linha órfã em 7.3, e o que 7.2, ponto 14, diz sobre a descrição do
Sobre no `SEO.js`.

### 7.19 Fases novas, destaques a negrito e o redirecionamento no servidor (02/10/2026)

Mesmo ramo e mesmo Pull Request do 7.18 (#5), **por juntar e por publicar**: o
Rui vê primeiro.

#### As fases de trabalho

O Diagnóstico e o Planeamento juntaram-se numa fase só. Ficam quatro, com o
texto do Rui:

| | Antes | Depois |
|---|---|---|
| 01 | Diagnóstico: "Percebemos como o trabalho corre hoje, ao pormenor. Daí sai um relatório com o que pode mudar e o que isso traz à empresa." | Avaliação: "Avaliamos a empresa: como o trabalho corre hoje, ao pormenor, e o que dá para melhorar." |
| 02 | Planeamento: "Dizemos o que vamos fazer, quanto custa e em quanto tempo, antes de começarmos. O valor combinado é o que fica, sem surpresas pelo caminho." | Proposta: "Apresentamos um relatório com o que pode mudar, o que isso traz à empresa e o plano para lá chegar: o que vamos fazer, quanto custa e em quanto tempo." |

O Desenvolvimento e o Acompanhamento ficam como estavam. Em inglês, Assessment e
Proposal (eram Discovery e Planning), escritos pelo Claude para o Rui rever.

**Com o Planeamento saiu a frase "O valor combinado é o que fica, sem surpresas
pelo caminho."** (EN "The price we agree on is the price that stands, with no
surprises along the way."). Não estava em mais sítio nenhum, e o texto novo do
Rui não a traz.

**Procurou-se no projeto todo** (frontend, backend, `public/`, `vercel.json`, os
`.md` da raiz e este ficheiro) por "diagnóstico", "planeamento", pelos nomes e
pelo número das fases, em PT e EN. Só havia no `translations.js` e aqui:

- os passos (`process.steps`, PT e EN);
- a resposta da FAQ sobre o processo, que repete as quatro fases por extenso:
  Avaliação e Proposta no lugar das duas primeiras, com o texto dos passos. Na
  Avaliação ficou "percebemos", o verbo que a resposta já usava, para não se ler
  "Avaliação, avaliamos";
- a resposta da FAQ sobre os prazos: "Na fase de diagnóstico, dizemos o que fica
  pronto em cada etapa e quando" passou a "Na proposta, ...", porque o tempo de
  cada etapa é agora parte da proposta (EN: "During the discovery phase" passou a
  "In the proposal");
- este ficheiro: uma nota em 7.1, ponto 6, e duas armadilhas novas em 7.4. O
  resto do que aqui se diz das fases é histórico e ficou como estava.

O JSON-LD da FAQ lê o `translations.js` e mudou sozinho. O `SEO.js`, o
`index.html`, o `sitemap.xml`, o rodapé e o backend não falam das fases.

**Ficou por mexer, à espera do Rui.** Duas respostas da FAQ falam de uma
primeira consulta gratuita, sem dizer como se liga às fases:

- "Qual é o custo dos vossos serviços?": "Oferecemos uma consulta gratuita e sem
  compromisso onde apresentamos um orçamento personalizado e transparente." Com
  as fases novas, o custo vem na Proposta, depois da Avaliação: a frase só bate
  certo se a avaliação e a proposta forem gratuitas.
- "A consulta inicial é gratuita?": "Sim, a primeira consulta é totalmente
  gratuita e sem compromisso. Nela, analisamos as suas necessidades, apresentamos
  possíveis soluções e respondemos a todas as suas questões." Não se sabe se esta
  consulta é a Avaliação ou uma conversa antes dela.

O convite final ("Falamos primeiro, sem custo, para perceber se há aqui trabalho
para fazer.") serve nos dois casos. Saber se a avaliação é paga ou gratuita é do
Rui: não se inventou. **Respondido no mesmo dia, e as duas respostas acertadas
(7.20).**

#### Os destaques do "Quem somos" a negrito

Mantêm o azul-médio e passam a `font-semibold` (600). É o peso mais forte da
Inter que o `index.css` declara, e o mesmo com que sai o realce "3 à espera de
si" do cartão do hero, que pede `font-bold` mas, sem o 700 declarado, sai a 600.
O ficheiro da Inter é variável e já tem o 700: declará-lo é acrescentar um
`@font-face` com o mesmo `src`, sem descarregar nada, mas engrossava também o
realce do cartão do hero e o "Nexugal" da política de privacidade. Não se fez sem
o Rui pedir.

#### O redirecionamento no servidor

`vercel.json` da raiz, `redirects`, a pedido do Rui: `/sobre` para `/#sobre` e
`/us/about` para `/us#sobre`, com `permanent: true` (308). O redirecionamento do
`App.js` ficou, para o `npm start` e para o que o servidor deixa passar (7.4).

Verificado sem publicar, com a biblioteca da própria Vercel que transforma o
`vercel.json` em rotas (`@vercel/routing-utils` 6.6.0, instalada numa pasta
temporária, fora do projeto). Gera
`{"src":"^/sobre$","headers":{"Location":"/#sobre"},"status":308}` e o
equivalente para o `/us/about`, com o `#` intacto. A regra é exata e sensível a
maiúsculas: `/sobre/` e `/Sobre` não lhe batem, recebem a página, e o `App.js`
leva-os à secção (visto no build). `/sobrevivente` não bate.

**Por confirmar depois de publicar:** a Vercel passa a query do pedido para o
destino, e a documentação não diz onde a põe quando o destino tem `#`. Se a puser
depois do `#` (`/#sobre?fbclid=...`), o `useAncoraAoChegar` já a ignora: visto no
build, a secção fica a 80px do topo. Depois de publicar, confirmar com
`curl -sI https://www.nexugal.com/sobre` que a resposta é 308 com
`location: /#sobre`. **Confirmado a 03/10, no site publicado (7.26):** a Vercel
põe a query antes do `#` (`/sobre?fbclid=teste` dá 308 para
`/?fbclid=teste#sobre`), que é a forma certa; a defesa do hook fica, sem uso.

#### Verificado

- `CI=true npm run build`: `Compiled successfully.` Teste de contraste: 18 de 18.
- No pacote: zero ocorrências de "Diagn", "Planeam", "discovery phase",
  "Planning", "O valor combinado" e "price we agree". O único "Discovery" que lá
  está é do react-router (`routeDiscovery`).
- Auditoria de contraste de 7.5 a 380 e a 1280px em `/`, `/us`, `/faq` e
  `/us/faq`, com as respostas da FAQ abertas: zero falhas, sem scroll para o lado.
- Na secção, nas duas larguras: os rótulos e os textos novos, os quatro
  destaques a 600 e azul-médio, os troços da linha a ligar os círculos (0 a 1px)
  e cada rótulo ao meio do seu círculo.
- Nas duas páginas da FAQ, as respostas novas, e nenhum nome antigo.
- Nenhum erro na consola.

**O que isto torna velho:** o que 7.18 diz dos "quatro passos de sempre, com os
mesmos textos", e o ponto do 7.18, "O que fica por fazer", sobre o
redirecionamento no servidor.

### 7.20 A avaliação gratuita na FAQ (02/10/2026)

Mesmo ramo e mesmo Pull Request (#5), **por juntar e por publicar**.

**As respostas do Rui ao que ficou em aberto em 7.19:** a Avaliação é gratuita e
sem compromisso; a Proposta que sai dela também não tem custo, e o cliente só
paga se aceitar avançar; a "primeira consulta" da FAQ é a própria Avaliação, sem
conversa à parte antes dela. Ficou registado em 7.3, nas decisões.

**O pedido:** acertar as duas respostas da FAQ com isto, em PT e EN; "consulta"
passa a "avaliação", também na pergunta; na resposta do custo, a avaliação
gratuita primeiro e a proposta com o orçamento depois, pela ordem das fases; o
tom e o tamanho das outras respostas.

| | Antes | Depois |
|---|---|---|
| Custo, PT | "Cada projeto é único, por isso o custo depende dos requisitos específicos, da complexidade e do prazo desejado. Oferecemos uma consulta gratuita e sem compromisso onde apresentamos um orçamento personalizado e transparente." | "Cada projeto é único, por isso o custo depende dos requisitos específicos, da complexidade e do prazo desejado. Começamos por uma avaliação gratuita e sem compromisso, e daí sai uma proposta com um orçamento personalizado e transparente, também sem custo. Só paga se aceitar avançar." |
| Custo, EN | "Each project is unique, so the cost depends on the specific requirements, complexity and desired timeline. We offer a free, no-obligation consultation where we present a personalized and transparent quote." | "Each project is unique, so the cost depends on the specific requirements, complexity and desired timeline. We start with a free, no-obligation assessment, followed by a proposal with a personalized and transparent quote, also at no cost. You only pay if you agree to go ahead." |
| Pergunta, PT | "A consulta inicial é gratuita?" | "A avaliação é gratuita?" |
| Resposta, PT | "Sim, a primeira consulta é totalmente gratuita e sem compromisso. Nela, analisamos as suas necessidades, apresentamos possíveis soluções e respondemos a todas as suas questões. Pode agendar através do nosso formulário de contacto." | "Sim, a avaliação é totalmente gratuita e sem compromisso. Nela, analisamos as suas necessidades, apresentamos possíveis soluções e respondemos a todas as suas questões. A proposta que sai dela também não tem custo: só paga se aceitar avançar. Pode agendar a avaliação através do nosso formulário de contacto." |
| Pergunta, EN | "Is the initial consultation free?" | "Is the assessment free?" |
| Resposta, EN | "Yes, the first consultation is completely free and with no obligation. In it, we analyze your needs, present possible solutions and answer all your questions. You can schedule it through our contact form." | "Yes, the assessment is completely free and with no obligation. In it, we analyze your needs, present possible solutions and answer all your questions. The proposal that comes out of it is also free: you only pay if you agree to go ahead. You can schedule the assessment through our contact form." |

Escolhas do Claude, para o Rui rever:

- A pergunta ficou "A avaliação é gratuita?", sem o "inicial": a avaliação já é
  a primeira fase, e "avaliação inicial" dava a entender que havia outra depois.
- O "Pode agendar" passou a "Pode agendar a avaliação", porque a frase de antes
  passou a falar da proposta, e sem o complemento não se sabia qual das duas se
  agendava.
- O "apresentamos possíveis soluções" da avaliação ficou como estava: não
  contradiz as fases, e não foi pedido.

**Procurou-se "consulta" no resto do projeto:** no site só havia nestas duas
respostas, em PT e EN. O convite final ("Falamos primeiro, sem custo...") fica,
porque bate certo com uma avaliação gratuita. **Fora do site, e do Henrique:** os
emails de prospeção do `backend/main.py` oferecem "uma breve conversa sem
compromisso de 10 minutos". Não se mexeu; fica para o Rui ver com ele, porque
pode não bater com "não há uma conversa à parte antes da avaliação".

**Verificado:** `CI=true npm run build` com `Compiled successfully.`; nas duas
páginas da FAQ, os textos novos e nenhuma "consulta" nem "consultation"; o
JSON-LD da FAQ lê o mesmo texto; auditoria de contraste de 7.5 em `/faq` e
`/us/faq` a 320, 360, 390 e 1280px (conta também o texto das respostas
fechadas): zero falhas, sem scroll para o lado; nenhum erro na consola.

**Encontrado ao verificar, e por corrigir (não foi pedido):** cada resposta da
FAQ abre numa caixa com altura máxima de 384px (`max-h-96`, no `FAQPage.js`), e
o que passar disso fica cortado, sem aviso. A resposta sobre o processo passa:

| Largura | PT | EN | O que se perde |
|---|---|---|---|
| 320px | 508px (era 484) | 484px | cerca de 4 linhas em PT, 3 em EN |
| 360px | 435px | 411px | a última linha em PT, o fundo da última em EN |
| 375px | 411px | 386px | o fundo da última linha em PT; em EN só a folga de baixo |
| 390px | 386px | 386px (era 362) | só a folga de baixo, o texto vê-se |
| 414px | 362px | 338px | nada |

As margens de baixo da caixa são 24px, e é por isso que até 24px a mais não
corta texto. **Já acontecia antes de 02/10** com o texto antigo, com as mesmas
alturas a 360 e a 375px. As respostas do custo e da avaliação ficam nos 313px e
cabem em todas as larguras. A correção é trocar o `max-h-96` por uma altura que
chegue (por exemplo `max-h-[40rem]`); espera pelo Rui. **Corrigido no mesmo dia,
a pedido do Rui, de outra maneira (7.21).**

### 7.21 A avaliação "sem custo" no passo 01, a FAQ inteira no telemóvel, e os emails do backend (02/10/2026)

Mesmo ramo e mesmo Pull Request do site (#5), **por juntar e por publicar**. Os
emails ficaram num Pull Request à parte, o #6 (ver abaixo).

#### O passo 01

| | Antes | Depois |
|---|---|---|
| PT | "Avaliamos a empresa: como o trabalho corre hoje, ao pormenor, e o que dá para melhorar." | "Avaliamos a empresa, sem custo: como o trabalho corre hoje, ao pormenor, e o que dá para melhorar." |
| EN | "We assess the company: how the work runs today, in detail, and what can be improved." | "We assess the company, at no cost: how the work runs today, in detail, and what can be improved." |

O PT é do Rui; o EN, do Claude, com o "at no cost" que a resposta da FAQ sobre o
custo já usa. A resposta da FAQ sobre o processo, que repete as fases, não diz
"sem custo": não foi pedido, e as duas respostas a seguir (custo e avaliação) já
o dizem.

#### A FAQ inteira no telemóvel

O problema está em 7.20. **A correção não subiu a altura máxima: tirou-a.** A
caixa de cada resposta é agora uma grelha com uma só linha, que passa de `0fr`
(fechada) a `1fr` (aberta), e a caixa de dentro tem `overflow-hidden`. Uma linha
`1fr` tem a altura do próprio texto, por isso nenhuma resposta fica cortada, por
mais comprida que seja, e o problema não volta quando a FAQ ganhar respostas
maiores. A animação é a mesma, meio segundo na altura e na opacidade; e fecha
agora sem o atraso que tinha (com a altura máxima, a caixa encolhia primeiro o
espaço vazio entre o texto e os 384px, e só depois se via mexer). A grelha anima
no Chrome desde 2022 (107), no Safari 16 e no Firefox 66; num browser mais
antigo abre e fecha sem animação, mas inteira.

**Verificado no build, a 320 e a 360px, em PT e EN, e a 1280px:** as sete
respostas abrem até à altura exata do texto (a do processo, a 320px, 508px em PT
e 484px em EN, onde antes parava nos 384), e nenhuma fica cortada. A animação
viu-se pelo relógio de cada transição, porque o painel escondido não as faz
correr sozinho (7.4): a abrir e a fechar há uma transição de 500ms na
`grid-template-rows` e na `opacity`, com uma altura intermédia a meio (a do
processo, a 320px, 394px a abrir e 114px a fechar), e a caixa volta a 0 no fim.
Auditoria de contraste de 7.5 em `/`, `/us`, `/faq` e `/us/faq` a 1280px: zero
falhas, sem scroll para o lado. Nenhum erro na consola.

Visto de passagem, e não mexido: a caixa de cada resposta diz
`aria-labelledby="faq-question-N"`, mas nenhum elemento tem esse id. Um leitor
de ecrã fica sem o nome da região. Dar o id ao `h2` da pergunta resolve.
**Corrigido no mesmo dia, a pedido do Rui, com o id no botão (7.22).**

#### Os emails de prospeção do backend: Pull Request #6, à parte

Pedido do Rui, no código do Henrique, e por isso num Pull Request só seu
(`rui/emails-avaliacao-gratuita`, feito a partir do `main`), para o site não
ficar à espera da revisão dele. **Por juntar: o Henrique revê.** Explica-lhe na
descrição o motivo: a avaliação passou a ser a primeira fase e é gratuita, e não
há uma conversa à parte antes dela (7.3).

O Rui pediu para trocar a "breve conversa sem compromisso de 10 minutos" pela
avaliação gratuita. Ao procurar, apareceram mais quatro ofertas de conversas ou
chamadas curtas noutros modelos; perguntado, o Rui mandou trocar essas também, e
deixar as demonstrações, os exemplos e a proposta de parceria como estavam.

| Email | Antes | Depois |
|---|---|---|
| Oficinas & Automóvel | "Gostaríamos de agendar uma conversa de 10 minutos para mostrar como estas ferramentas podem poupar horas por dia na {company}." | "Gostaríamos de agendar uma avaliação gratuita e sem compromisso para mostrar como estas ferramentas podem poupar horas por dia na {company}." |
| Oficinas & Automóvel | "Está disponível para uma breve chamada esta semana?" | "Está disponível para começarmos esta semana?" |
| Imobiliárias & Construção | "Tem 10 minutos para uma conversa sem compromisso?" | "Tem interesse numa avaliação gratuita e sem compromisso?" |
| Serviços Profissionais | "Estaria disponível para uma chamada de 15 minutos para ver se faz sentido para a {company}?" | "Estaria disponível para uma avaliação gratuita e sem compromisso, para ver se faz sentido para a {company}?" |
| Logística & Transportes | "Gostaria de agendar uma conversa de 15 minutos para perceber se podemos ajudar?" | "Gostaria de agendar uma avaliação gratuita e sem compromisso, para perceber se podemos ajudar?" |
| Genérico e de reserva | "Gostaríamos de agendar uma breve conversa sem compromisso de 10 minutos para analisar como podemos ajudar a {company} (...)" | "Gostaríamos de agendar uma avaliação gratuita e sem compromisso para analisar como podemos ajudar a {company} (...)" |
| Genérico e de reserva | "Pode responder a este e-mail ou agendar uma chamada connosco em https://www.nexugal.com." | "Pode responder a este e-mail ou agendar a avaliação connosco em https://www.nexugal.com." |

O genérico é o modelo `default`; o de reserva é o texto do `send_outreach_email`,
usado quando o envio não traz mensagem própria. Os emails são só em português.

**Verificado sem correr nada:** o `main.py` lê-se com o `ast` do Python, sem
executar o módulo; os 11 modelos leem-se do código, e os marcadores `{name}` e
`{company}` continuam a ser preenchidos (o backend troca-os com `replace`).
**Nenhum email foi enviado, nenhum script de envio foi corrido, e o servidor não
arrancou.** O backend só muda no ar quando o Henrique o publicar com
`railway up` (secção 6).

**O que isto torna velho:** o "por corrigir" da FAQ cortada em 7.20, e o aviso
de 7.20 sobre os emails de prospeção.

### 7.22 O nome das respostas da FAQ para leitores de ecrã (02/10/2026)

Mesmo ramo e mesmo Pull Request do site (#5), **por juntar e por publicar**. O
PR #6, dos emails, não foi tocado.

**O pedido do Rui:** cada resposta da FAQ tem de apontar para a pergunta a que
pertence, em PT e EN, e abrir e fechar tem de continuar a funcionar.

**O que se fez** (`FAQPage.js`): o botão de cada pergunta ganhou o id
`faq-question-N`, que é o que a resposta já dizia no `aria-labelledby`. Um
leitor de ecrã passa a anunciar cada resposta com o texto da pergunta. Ficou no
botão, e não no `h2` como 7.21 sugeria, porque é o que manda o padrão de
acordeão da W3C (o painel tem o nome do botão que o abre). O nome sai igual: o
botão só tem o texto da pergunta e o ícone, que não tem texto.

**Verificado no build, a 1280px, em PT e EN:** as sete respostas apontam para um
id que existe uma só vez na página, que é o do botão que as abre (o mesmo do
`aria-controls`), e o texto dele é a pergunta. O painel do Claude não mostra o
nome que o browser calcula (a árvore que lê não segue o `aria-labelledby`, e o
`computedName` não existe nesta versão do Chrome): a verificação é a da regra
dos nomes acessíveis, que dá a uma região com `aria-labelledby` o texto do
elemento apontado. Abrir e fechar, conduzido pelo relógio das transições (7.21),
a partir de todas fechadas: cada resposta abre até à altura do texto, com
`aria-expanded` a passar a `true` e as outras fechadas, e fecha até 0, com
alturas intermédias a meio. Build com `CI=true`, teste de contraste 18 de 18, e
auditoria de contraste em `/faq` e `/us/faq` com zero falhas.

**Armadilha do teste, não do site:** no painel escondido as transições só andam
quando são conduzidas à mão. Uma resposta deixada a fechar por um teste anterior
fica parada a meio, e o teste seguinte dá-a como aberta. Começar sempre com todas
fechadas e acabadas.

**Por resolver, visto ao mesmo tempo (não pedido):** a pergunta é um `h2` dentro
do botão. Dentro de um botão os títulos deixam de contar como títulos, por isso
quem navega de título em título com um leitor de ecrã não encontra as perguntas
(e o HTML não permite um título dentro de um botão). O padrão da W3C é o
contrário: o botão dentro do título, `<h2><button>...</button></h2>`. Muda a
marcação, e por isso espera pelo Rui. **Feito a 03/10, a pedido do Rui (7.23).**

### 7.23 As perguntas da FAQ como títulos (03/10/2026)

Mesmo ramo e mesmo Pull Request do site (#5), **por juntar e por publicar**. O
PR #6, dos emails, não foi tocado.

**O pedido do Rui:** o botão de cada pergunta passa a ficar dentro do título,
como no padrão de acordeão da W3C, para as perguntas contarem como títulos para
os leitores de ecrã, em PT e EN; o aspeto, a animação e o nome das respostas
ficam iguais.

**O que mudou** (`FAQPage.js`): era `<button><h2>pergunta</h2><ícone></button>`,
passou a `<h2><button><span>pergunta</span><ícone></button></h2>`. O `span` tem
as classes que o `h2` tinha; o `h2` de fora não tem classes, porque o Tailwind
já lhe tira margens, tamanho e peso. O id do botão, o `aria-expanded`, o
`aria-controls` e a resposta ficaram como estavam.

**Verificado no build:**

- **Aspeto igual**, medido peça a peça (cartão, botão, texto da pergunta, ícone,
  resposta, a lista e o botão de contacto por baixo, com posição, tamanho, letra,
  cor e espaçamentos), com tudo fechado e com a pergunta 3 aberta, em PT e EN, a
  360 e a 1280px: **zero diferenças**, com as duas versões servidas uma a seguir
  à outra na mesma escala (armadilha em 7.4: a primeira comparação deu décimas de
  píxel de diferença, todas do contorno arredondado com a escala do painel a
  mudar entre as medições). As capturas das duas versões mostram o mesmo
  desenho.
- **Abrir e fechar** iguais: as mesmas transições de 500ms (`grid-template-rows`
  e `opacity`), e as mesmas alturas a meio da animação que se mediram a 02/10
  antes desta mudança (a 1280px, em PT, 117, 98 e 155px nas três primeiras).
- **Títulos e nomes:** sete `h2`, cada um só com o botão da sua pergunta e com o
  texto dela, e nenhum título dentro de um botão; cada resposta continua a apontar
  para o botão da sua pergunta (7.22).
- `CI=true npm run build` com `Compiled successfully.`, teste de contraste 18 de
  18, auditoria de contraste em `/faq` e `/us/faq` a 360 e a 1280px com zero
  falhas e sem scroll para o lado, e nenhum erro na consola.

### 7.24 "Ler mais" no "Quem somos" do telemóvel, e destaques na FAQ (03/10/2026)

Mesmo ramo e mesmo Pull Request do site (#5), **por juntar e por publicar**. O
PR #6, dos emails, não foi tocado.

#### "Ler mais" no telemóvel (`Process.js`)

O pedido do Rui: no telemóvel, só o primeiro parágrafo da história e um botão
"Ler mais" (EN "Read more"); o fim do texto visível a desvanecer para a cor do
fundo, o resto a abrir com uma animação de altura, e o botão a passar a "Ler
menos" (EN "Read less") e a fechar da mesma forma; o texto escondido fica na
página, para o Google; o botão acessível por teclado e com o estado anunciado;
no computador, tudo como estava.

Como ficou:

- **"Telemóvel" é abaixo de md (768px)**, o mesmo corte do menu de telemóvel. A
  partir daí vê-se tudo, sem botão, também no tablet, onde as colunas ainda estão
  empilhadas. (Desde 18/10 o menu de telemóvel vai até aos 1023px, 7.29; o "Ler
  mais" ficou nos 768px.)
- **O primeiro parágrafo fica sempre à vista**, e por cima da sua última linha há
  um véu de 40px que vai do transparente ao neve (o fundo da secção). Desaparece
  a abrir e volta a fechar, com a mesma animação.
- **Os outros quatro parágrafos** abrem e fecham como as respostas da FAQ: uma
  grelha com uma só linha, de `0fr` a `1fr`, em meio segundo. Fechados, ficam
  `invisible` (fora do alcance dos leitores de ecrã também), mas continuam no
  HTML da página: o Google lê-os. O `invisible` só entra no fim da animação de
  fechar, por isso o texto não desaparece antes de a caixa encolher. Com "menos
  movimento" pedido no sistema, abre e fecha sem animação.
- **O botão** tem o desenho do "Ver exemplos" do hero (azul-médio a negrito, com
  o traço azul-claro por baixo), é um `button` verdadeiro (Tab, Enter e Espaço), e
  tem `aria-expanded` e `aria-controls="historia-resto"`. Os textos estão no
  `translations.js`, em `about.lerMais` e `about.lerMenos`.
- **No computador fica igual**: comparada a coluna "Quem somos" das duas versões,
  peça a peça, a 1280px e na mesma escala, em PT e EN: zero diferenças.

#### Destaques nas respostas da FAQ

O pedido do Rui: 1 a 2 palavras-chave por resposta, a azul e a negrito como no
"Quem somos", nada nas perguntas, o mesmo em EN, e os dados da FAQ para o Google
com o texto simples.

Marcam-se como no "Quem somos", entre `[ ]` no `translations.js`. A função que
os desenha passou do `Process.js` para `utils/destaques.js` (`comDestaques`), e
serve agora os dois sítios. O `SEO.js` usa a `semDestaques`, que tira as marcas:
o Google recebe exatamente o texto que se lê na página, sem `[ ]`.

| Pergunta | PT | EN |
|---|---|---|
| Serviços | desenvolvimento web; inteligência artificial | web development; artificial intelligence |
| Prazo | 2 a 4 semanas; 2 a 6 meses | 2 to 4 weeks; 2 to 6 months |
| Processo | quatro etapas | four stages |
| Dimensão | todas as dimensões; personalizadas | all sizes; customized |
| Suporte | suporte técnico contínuo 24/7; manutenção proativa | continuous 24/7 technical support; proactive maintenance |
| Custo | avaliação gratuita e sem compromisso; Só paga se aceitar avançar | free, no-obligation assessment; You only pay if you agree to go ahead |
| Avaliação | totalmente gratuita e sem compromisso; só paga se aceitar avançar | completely free and with no obligation; you only pay if you agree to go ahead |

Escolhas do Claude, para o Rui rever. Ficaram de fora, de propósito: o
"formulário de contacto" da última resposta, porque a azul e a negrito parecia
uma ligação que não é; e, na primeira resposta, o "suporte técnico contínuo 24/7",
para não repetir o destaque da resposta sobre o suporte.

#### Verificado

- **Telemóvel, a 320 e a 360px, em PT e EN:** fechado, a caixa do resto tem
  altura 0, está `invisible` e o véu está a 1; o texto escondido está no HTML (os
  cinco parágrafos). A abrir há transição de 500ms na altura (a 320px em PT, 478
  de 616px a meio) e o véu desaparece; aberto, a caixa tem a altura do texto, o
  botão diz "Ler menos" e `aria-expanded` passa a `true`; a fechar, o mesmo ao
  contrário, e o texto só fica `invisible` no fim. Teclado: com o foco no botão,
  Enter abre e Espaço fecha, o foco fica no botão e vê-se o contorno de foco.
- **Tablet (768px):** tudo à vista, sem botão e sem véu.
- **FAQ, a 320, 360 e 1280px, em PT e EN:** 13 destaques por língua (2, 2, 1, 2,
  2, 2 e 2), todos a 600 e azul-médio, nenhum nas perguntas, nenhum `[` ou `]` à
  vista; os dados da FAQ para o Google, lidos com o remendo do desenho do ecrã
  (7.2, ponto 5), trazem as sete respostas iguais ao texto da página, sem marcas.
- **Contraste:** zero falhas em `/` e `/us` a 320 e 360px (com o "Quem somos"
  fechado e aberto) e a 1280px, e nas FAQ com cada resposta aberta, nas três
  larguras. Teste de contraste 18 de 18, sem scroll para o lado, e nenhum erro na
  consola.
- `CI=true npm run build` com `Compiled successfully.`, e as classes novas
  (`from-neve/0`, `md:visible`, `md:grid-rows-[1fr]`, `motion-reduce:`) no CSS
  gerado.

**Mudou no dia seguinte (7.25):** as respostas 1 e 2 da FAQ e os destaques de
três respostas. A tabela de cima já não é a atual.

### 7.25 Respostas novas na FAQ sobre serviços e prazos, e menos destaques (03/10/2026)

Mesmo ramo e mesmo Pull Request do site (#5), **por juntar e por publicar**. O
PR #6, dos emails, não foi tocado.

**O pedido do Rui:** a resposta sobre os serviços e a dos prazos com texto novo,
escrito por ele; tirar o destaque de "Só paga se aceitar avançar" nas respostas
do custo e da avaliação; o inglês no mesmo tom, escrito pelo Claude.

| Resposta | Antes | Depois |
|---|---|---|
| Serviços, PT | "Oferecemos uma gama completa de serviços tecnológicos: [desenvolvimento web] (sites, aplicações e plataformas), cibersegurança (...), soluções cloud (...), consultoria em [inteligência artificial], análise de dados com dashboards personalizados, e suporte técnico contínuo 24/7." | "Oferecemos uma gama completa de serviços tecnológicos, com foco em tirar das empresas o trabalho manual e repetitivo: [automação de processos] (faturas, encomendas, pedidos de clientes, stock e relatórios deixam de passar à mão), consultoria em [inteligência artificial] aplicada ao negócio, ligação entre os programas que a empresa já usa (ERP, contabilidade, loja online), desenvolvimento web (sites, aplicações e plataformas), análise de dados com dashboards personalizados, cibersegurança (auditorias, monitorização e proteção de dados), soluções cloud (migração e gestão) e suporte técnico contínuo 24/7." |
| Serviços, EN | "We offer a complete range of technology services: [web development] (...), [artificial intelligence] consulting, (...) and continuous 24/7 technical support." | "We offer a complete range of technology services, focused on taking manual, repetitive work out of businesses: [process automation] (invoices, orders, customer requests, stock and reports are no longer handled by hand), consulting on [artificial intelligence] applied to the business, connecting the systems the company already uses (ERP, accounting, online store), web development (websites, applications and platforms), data analytics with customized dashboards, cybersecurity (audits, monitoring and data protection), cloud solutions (migration and management) and continuous 24/7 technical support." |
| Prazos, PT | "(...) pronto em [2 a 4 semanas], enquanto uma aplicação web mais complexa pode levar entre [2 a 6 meses]. (...)" | "O prazo varia conforme a complexidade do projeto. Um site institucional pode estar pronto em 1 a 3 semanas, enquanto uma aplicação web mais complexa pode levar entre 1 e 6 meses. Na proposta, dizemos o que fica pronto em cada etapa e quando." (sem destaques) |
| Prazos, EN | "(...) ready in [2 to 4 weeks], while a more complex web application can take between [2 to 6 months]. (...)" | "The timeframe varies depending on the complexity of the project. A corporate website can be ready in 1 to 3 weeks, while a more complex web application can take between 1 and 6 months. In the proposal, we tell you what is ready at each stage and when." (sem destaques) |

No custo e na avaliação, o texto ficou igual; saiu só o destaque de "Só paga se
aceitar avançar" e de "You only pay if you agree to go ahead" (nas duas). O
comentário do `translations.js` passou de "1 ou 2 por resposta" a "no máximo 2".

Escolhas do inglês: "pedidos de clientes" é "customer requests", como no bloco
dos exemplos (7.1, ponto 4); "programas" é "systems", a palavra que o inglês do
site já usa ("Systems that talk to each other"); "aplicada ao negócio" refere-se
à inteligência artificial, por isso "consulting on artificial intelligence applied
to the business".

**Destaques, como ficaram** (PT e EN, pela ordem das respostas): 2, 0, 1, 2, 2,
1 e 1.

| Pergunta | PT | EN |
|---|---|---|
| Serviços | automação de processos; inteligência artificial | process automation; artificial intelligence |
| Prazo | (nenhum) | (nenhum) |
| Processo | quatro etapas | four stages |
| Dimensão | todas as dimensões; personalizadas | all sizes; customized |
| Suporte | suporte técnico contínuo 24/7; manutenção proativa | continuous 24/7 technical support; proactive maintenance |
| Custo | avaliação gratuita e sem compromisso | free, no-obligation assessment |
| Avaliação | totalmente gratuita e sem compromisso | completely free and with no obligation |

**Verificado:** as respostas 1 e 2 em PT comparadas carácter a carácter com o
pedido; `CI=true npm run build` com `Compiled successfully.`; teste de contraste
18 de 18; nas FAQ a 320, 360 e 1280px, em PT e EN, os destaques acima, todos a
600 e azul-médio, nenhum `[` ou `]` à vista, nenhuma resposta cortada (a dos
serviços ficou mais comprida, e o acordeão abre até à altura do texto, 7.21),
contraste sem falhas com cada resposta aberta, e os dados da FAQ para o Google
iguais ao texto da página, sem marcas (lidos com o remendo do desenho do ecrã,
7.2, ponto 5). Nenhum erro na consola.

### 7.26 O PR #5 junto ao main e publicado (03/10/2026)

O Rui aprovou o PR #5 (7.18 a 7.25) e mandou juntar e publicar. Antes de juntar:
o ramo tinha tudo o que estava no `main`, e o build passou com `npm install` e
`CI=true npm run build`, com o teste de contraste a 18 de 18. Merge com commit de
merge (`3f72b90`), e publicação com `npx vercel --prod --yes` a partir do `main`,
na pasta principal (secção 6). O PR #6, dos emails, ficou como estava, aberto,
à espera do Henrique.

**Verificado no site publicado** (www.nexugal.com, `main.ed01edb8.js`):

- **Redirecionamentos** (`curl`): `/sobre` dá 308 para `/#sobre`; `/us/about`
  dá 308 para `/us#sobre`; `/sobre?fbclid=teste` dá 308 para
  `/?fbclid=teste#sobre`, e `/us/about?fbclid=teste` para `/us?fbclid=teste#sobre`;
  `/sobre/` não bate na regra e recebe a página, como previsto (o `App.js` leva-o
  à secção).
- **No browser, a 1280px:** `/sobre?fbclid=teste`, `/sobre` e `/us/about` chegam
  à secção, a 80px do topo, cada um na sua língua; as duas colunas com 528px, os
  cinco parágrafos e os quatro destaques do "Quem somos", as fases Avaliação,
  Proposta, Desenvolvimento e Acompanhamento, e sem "Ler mais". O SOBRE do menu
  e o "Sobre" do rodapé deixam a secção a 80px do topo, como o EXEMPLOS DE
  SERVIÇOS; o "Como trabalhamos" do rodapé deixa a coluna dos passos a 160px.
- **No browser, a 360px, em PT e EN:** o "Ler mais" fechado (altura 0,
  `invisible`, véu a 1), a abrir e a fechar com a animação (em PT, 421 de 543px a
  meio), "Ler menos"/"Read less" quando aberto, sem scroll para o lado.
- **FAQ, a 360px, em PT e EN:** as respostas novas dos serviços e dos prazos,
  igual ao texto pedido; destaques 2, 0, 1, 2, 2, 1 e 1; as sete perguntas como
  títulos; nenhum `[` ou `]` à vista; nenhuma resposta cortada.
- Nenhum erro na consola.

**Fica por fazer, do 7.18:** pedir ao Google, no Search Console, para reler o
`sitemap.xml`, que já não tem o `/sobre`.

### 7.27 "O nosso percurso", o slogan e as descrições para o Google (05 e 06/10/2026)

Ramo `rui/nosso-percurso`, feito a partir do `main` no `24dd732`. É uma mudança
que se vê: o Rui viu-a em local (`npm start`) e aprovou. **PR #8 juntado e
publicado em produção a 06/10**: o Rui juntou-o ao `main` (o merge `eb3c717`) e
deu a ordem de publicar, e publicou-se à 01h04 (secção 6). As verificações no
site publicado estão em "Depois de publicar", mais abaixo.

O texto português é todo do Rui. O inglês foi escrito pelo Claude e aprovado
por ele. Em todas as rondas o Rui pediu, antes de mexer, a lista do que no
resto do site contradizia o texto novo, sem alterar nada; o que ficou por
mudar está em "Fica para depois", mais abaixo.

#### O que mudou

- **"Quem somos" (`about.historia` no `translations.js`).** O título passou de
  "Como começou" a **"O nosso percurso"** (EN "Our journey"), e os cinco
  parágrafos são novos. Saíram o "Novembro de 2025" e os "mais de dez países";
  entraram "Desde 2025" e "mais de 20 clientes", de clínicas e escritórios de
  advogados a empresas de transporte, serviços e lojas online. A etiqueta
  "QUEM SOMOS" ficou. Destaques a azul só em três: "mais de 20 clientes",
  "trabalho repetitivo" e "dar tempo de volta às empresas" (EN "more than 20
  clients", "repetitive work", "give time back to businesses"). Procurou-se o
  título antigo em todo o projeto: não era usado em âncoras, no menu, em
  ligações nem no `sitemap.xml` (a secção é a `#sobre`).
- **Um parágrafo pode ser uma lista de frases** (`comLinhas`, no `Process.js`):
  sai num parágrafo só, cada frase na sua linha, com 8px entre elas (`mt-2`). É
  o caso de "Mais do que automatizar processos, o nosso objetivo é dar tempo de
  volta às empresas." e das três linhas "Tempo para...". O espaço foi pedido
  porque, a 360px, uma frase que passava à linha seguinte parecia uma frase nova
  (a linha tem 24px no telemóvel e 29px no computador). As entradas que são
  texto simples saem como antes. O "Ler mais" do telemóvel continua a mostrar só
  o primeiro parágrafo.
- **Slogan no subtítulo do hero:** "Automação de processos para empresas." e
  "Tempo para o negócio crescer.", cada frase na sua linha (EN "Process
  automation for businesses." e "Time for the business to grow."). Era "A
  informação que anda espalhada junta-se num só sítio, sem ninguém copiar
  nada." O `hero.subtitle` passou a ser uma lista de frases, e o `Hero.js` põe
  cada uma num `span` em bloco; as classes do parágrafo são as mesmas.
- **Descrição da página inicial e da empresa, para o Google:** a mesma frase,
  na constante `DESCRICAO` do `SEO.js`: "Automação de processos para empresas.
  Tempo para o negócio crescer. Contabilidade, apoio ao cliente, stock,
  faturação e mais, sem trabalho manual." (146 caracteres; EN 143). A descrição
  da empresa (o `Organization` do JSON-LD) só existia em português, e era
  "Consultoria tecnológica especializada em desenvolvimento web,
  cibersegurança..."; passou a seguir a língua da página. **A portuguesa está
  escrita também em mais quatro sítios, à mão:** as três etiquetas do
  `public/index.html` (`description`, `og:description`, `twitter:description`,
  que são o que o WhatsApp lê) e a `description` do `manifest.json`. Mudar uma
  obriga a mudar as outras.
- **Descrição da FAQ, para o Google** (`SEO.js`): "Perguntas frequentes sobre
  automação de processos para empresas de qualquer dimensão. Serviços, prazos,
  como trabalhamos, custos, avaliação gratuita e suporte." (159; EN 149). Cobre
  as sete perguntas. Era "desenvolvimento web, cibersegurança, cloud, IA...".
  Escrita pelo Claude e aprovada pelo Rui.
- **FAQ, tipo de empresas:** "desde startups e PMEs até grandes corporações"
  passou a "das mais pequenas às grandes, em qualquer setor" (EN "from the
  smallest to the largest, in any sector"). O destaque em "todas as dimensões"
  ficou. Regra do Rui: não usar "PMEs".
- **Contacto, descrição para o Google:** "responde em 24 horas" passou a
  "responde no prazo de um dia útil" (EN "within one business day"), igual ao
  texto da própria página.

#### Fica para depois

Frases que ainda não refletem o posicionamento novo (automação de processos
para empresas de qualquer dimensão e de qualquer setor). Ficaram de propósito,
por decisão do Rui:

- os serviços nos dados para o Google (`SEO.js`, o `serviceType` e a lista
  "Serviços Nexugal": desenvolvimento web, cibersegurança, nuvem e afins);
- as palavras-chave do `public/index.html` ("consultoria tecnológica...");
- a FAQ de serviços ("gama completa de serviços tecnológicos") e a FAQ de
  prazos, cuja própria pergunta é "Quanto tempo demora um projeto de
  desenvolvimento web?";
- os emails de prospeção do backend, do Henrique ("consultoria tecnológica...
  especializada em [setor]").

Fora do que um visitante vê: um texto de exemplo num campo do admin
(`AdminLeadsPage.js`) fala de "desenvolvimento web".

E dois pendentes, registados a pedido do Rui depois de publicar:

- **pedir ao Google, no Search Console, que indexe outra vez a página inicial**
  (na Inspeção de URL, pedir a indexação), para ele ler o título, a descrição e os
  dados novos. É no mesmo sítio que continua por fazer, do 7.18, o pedido para
  reler o `sitemap.xml`;
- **verificar se a imagem de partilha** (`images/nexugal-partilha-2.png`, 7.10)
  **tem texto antigo.** Se tiver, a imagem nova entra com nome novo (7.4).

#### A pré-visualização, e a chave criada sem querer

- `npx vercel --yes`, **sem `--prod`**, na pasta principal, a 06/10 às 00h15:
  deployment `dpl_84qpxtPiworGR1jRFh19dRHZnHVA`, `target preview`, no endereço
  `nexusgal-laddingpage-nnoc7it5h-nexugal.vercel.app`. O "Error: Not
  authorized" voltou à primeira tentativa e passou à segunda (sexta vez). O
  nexugal.com ficou igual: o mesmo `main.ed01edb8.js`, do commit `3f72b90`, e o
  HTML igual antes e depois.
- **As pré-visualizações pedem login da Vercel** (a proteção do projeto cobre
  tudo menos os domínios próprios). Para as mostrar a alguém sem conta, há os
  links de partilha do painel: na pré-visualização, botão Share, "Anyone with
  the link" (no plano Hobby, um por conta; para o cancelar, voltar a "Only
  people with access").
- **Na pré-visualização o formulário aponta para `localhost:8000`** (armadilha
  em 7.4).
- **Para confirmar o conteúdo da pré-visualização usou-se o `vercel curl`, e
  ele criou sozinho uma chave "Protection Bypass for Automation"** nas
  definições do projeto, às 00h17, sem perguntar. Foi reportado ao Rui, e a
  pedido dele apagou-se pouco antes das 00h50, pela API da Vercel:
  `PATCH /v1/projects/{id}/protection-bypass`, com `revoke` e
  `regenerate: false`. **Sem o `revoke`, o mesmo pedido cria uma chave nova**,
  por isso confirmou-se antes, sem executar nada, que o pedido chegava inteiro
  à ferramenta. O valor nunca foi escrito em ficheiro nem passado na linha de
  comando. Confirmado depois: o projeto ficou sem chaves, nenhuma outra
  definição do projeto mudou, e a chave antiga, que antes abria a
  pré-visualização (200), passou a dar o pedido de login (302) menos de um
  minuto depois. Procurou-se o valor no repositório (fora o `node_modules`), nos
  rascunhos da sessão e na memória do Claude: não está em nenhum. Só ficou no
  registo da conversa que o Claude Code guarda neste computador, fora do
  projeto; apagada a chave, já não abre nada.

#### Verificado

- `CI=true npm run build` com `Compiled successfully.`, e teste de contraste 18
  de 18, em cada ronda.
- Auditoria de contraste de 7.5 com zero falhas em `/`, `/us`, `/faq` e
  `/us/faq`, a 360 e a 1280px, e em `/contacto` e `/us/contact` a 360px; o
  "Quem somos" medido aberto e fechado. Sem scroll para o lado, sem travessões e
  sem erros na consola.
- O subtítulo com uma linha por frase a 360, 768 e 1280px, em PT e EN, centrado
  no telemóvel e no tablet e à esquerda no computador, como antes.
- No build, com o remendo do desenho do ecrã (7.2, ponto 5): as descrições novas
  nas três etiquetas de cada página e no `Organization`, em cada língua; e a
  resposta nova da FAQ nos dados da FAQ para o Google, sem marcas. No
  `npm start`, o subtítulo e a descrição da página inicial novos em PT e EN.
- Na pré-visualização: o HTML, o `manifest.json` e o JavaScript com os textos
  novos, e `VERCEL_GIT_COMMIT_REF: "rui/nosso-percurso"`.

#### Depois de publicar (06/10)

Antes de publicar: guardou-se a publicação anterior e o comando para voltar
atrás (secção 6); confirmou-se que as variáveis de produção da Vercel incluem a
`REACT_APP_API_URL` (visto só o nome, é a única); e, a partir do `main`, o build
com `CI=true` passou e o teste de contraste deu 18 de 18. Verificado no site
publicado, sem submeter o formulário e sem responder ao aviso de cookies:

- `/`, `/us`, `/faq`, `/us/faq` e `/manifest.json` respondem 200. O JavaScript
  principal passou de `main.ed01edb8.js` a `main.53ae3c6f.js`, saído do `main`,
  commit `eb3c717`, ambiente de produção. Os quatro endereços do projeto
  (www.nexugal.com, nexugal.com e os dois da Vercel) passaram para a publicação
  nova, e o nexugal.com sem www continua a dar 308 para o www.
- A 360px, em PT e EN: o subtítulo em duas linhas, uma frase em cada; "O nosso
  percurso" e "Our journey" com o texto novo; o "Ler mais" a abrir e a fechar;
  8px entre as frases "Tempo para..."; e, na FAQ, a frase nova das dimensões,
  com a resposta aberta.
- No HTML servido, a `description`, a `og:description` e a
  `twitter:description` têm o texto novo, e a `description` do `manifest.json`
  também.
- "Reformulação de operações", "mais de dez países" e "responde em 24 horas"
  não aparecem no HTML, no manifest nem no JavaScript, nem as versões inglesas.
  O JavaScript escreve os acentos como códigos (o "ç" sai `\xe7`): procurou-se
  com eles descodificados.
- Nenhum dos quatro ficheiros de JavaScript servidos tem `localhost:8000`: o
  formulário aponta para o Railway.
- Sem erros na consola e sem scroll para o lado, a 360px, nas quatro páginas.

Não se usou o `vercel curl` e não se mexeu em nenhuma definição da Vercel.

**O que isto torna velho:** o que 7.17 e 7.18 dizem do texto do "Quem somos"
(o título "Como começou" e os cinco parágrafos), o subtítulo do hero em 7.1,
ponto 2, e a descrição da página inicial nas decisões de 7.3 (já anotada lá).

### 7.28 Slogan, título do hero e o vídeo dos exemplos (17/10/2026)

Ramo `rui/video-e-slogan`, aprovado pelo Rui em local e publicado a 17/10.

#### Slogan e título

- **Slogan:** "A sua empresa em piloto automático." (EN "Your business on
  autopilot."). É o subtítulo do hero, a primeira frase da frase do rodapé
  (`footer.brand.tagline`) e o fim do convite final ("Pronto para pôr a sua
  empresa em piloto automático?" / "Ready to put your business on
  autopilot?").
- **Título do hero:** "Automação de processos para **empresas**" (EN "Process
  automation for **businesses**"). Saiu "Deixe a sua empresa andar sozinha",
  que repetia a ideia do slogan.
- **Descrição para o Google e as partilhas:** "A sua empresa em piloto
  automático. Automação de processos para empresas: contabilidade, apoio ao
  cliente, stock, faturação e mais, sem trabalho manual." Regra do Rui: no
  título e nas descrições, a expressão "automação de processos" não sai,
  porque é o que as pessoas pesquisam. O `<title>` da página inicial continua
  "Nexugal".
- **Onde estão:** hero, rodapé e convite em `translations.js`; a descrição na
  constante `DESCRICAO` do `SEO.js` e, escrita à mão, nas três etiquetas do
  `public/index.html` e no `manifest.json` (mudar uma obriga a mudar as
  outras, 7.27). A linha "Tempo para o negócio crescer." de "O nosso percurso"
  ficou, por decisão do Rui.

#### O vídeo

- **Onde:** à direita do cabeçalho dos exemplos (`Exemplos.js`); o leitor é o
  `VideoNexugal.js`. No telemóvel fica entre o texto e as etiquetas.
- **Ficheiros** em `frontend/public/video`, fora do `src` (não entram no
  JavaScript): `nexugal-video.mp4` e `nexugal-video-poster.jpg` (PT),
  `nexugal-video-en.mp4` e `nexugal-video-poster-en.jpg` (EN), e
  `pausa-nexugal.svg` (o ícone da pausa grande, usado tal como veio).
- **Ligar e desligar por língua:** bloco `video` do `translations.js`,
  `mostrar: true` ou `false`. Sem vídeo, o cabeçalho fica sozinho à esquerda.
  Cada língua tem duas versões (`versoes`): a vertical e a 3:2 (`larga`, a
  seguir).
- **Tamanho do vertical na secção: 222 × 395px no computador, por decisão do
  Rui.** É o maior que cabe sem empurrar a página nem passar por cima do fio
  do topo e do primeiro bloco; calcula-o o `useTamanhoDoVideo` (no
  `Exemplos.js`). A 1024px a coluna é mais estreita e fica 192 × 341. No
  telemóvel, 240px de largura. Desde a 3:2, o vertical só aparece abaixo de
  640px (ou no computador, se uma língua não tiver 3:2).

#### A versão 3:2 (17/10/2026, PR #12)

- **Ficheiros:** `nexugal-video-3x2.mp4` e `nexugal-video-poster-3x2.jpg`
  (PT), `nexugal-video-en-3x2.mp4` e `nexugal-video-poster-en-3x2.jpg` (EN),
  1440 × 960, 42 s. Na pasta do Rui há também uns `nexugal_v6_..._phone.mp4`
  de 12 MB, que não entraram.
- **Qual onde:** abaixo de 640px a vertical; a partir daí a 3:2. Escolhe-se
  ao carregar a página e só troca com o vídeo na capa: a tocar ou em pausa
  fica a que está até voltar à capa. Quem escolhe é o `VideoNexugal.js`, que
  avisa o `Exemplos.js` (`aoEscolherTipo`), porque a disposição muda.
- **Tamanho:** no computador, centrada ao lado do texto e com a altura dele,
  no máximo (474 × 316 a partir de 1280px, 400 × 267 a 1024px). Com a 3:2,
  as duas colunas do cabeçalho são iguais; com 42rem para o texto, como no
  vertical, a 1024px o vídeo ficava com 192px de largura. Em coluna única
  (tablet ao alto), por baixo do texto e com a largura da coluna (688 × 459
  a 768px), antes das etiquetas, como no telemóvel.
- **O que muda no leitor** (`FORMATO`, no `VideoNexugal.js`): a pausa grande
  mede 30% da altura (no vertical, 40% da largura), com o brilho
  proporcional; o sinal de carregamento é mais pequeno; a vista grande vai
  até 90% da altura ou da largura do ecrã (no vertical, 95% da largura). O
  resto é igual, e a Media Session usa a capa 3:2.
- **Para testar a troca no painel do Claude:** o painel não avisa a página
  quando a largura muda (nem `resize` nem os avisos do `matchMedia`). Mede-se
  cada largura com a página carregada já nela, e a troca testa-se pondo no
  lugar do `matchMedia` uns avisos controlados à mão, antes de a secção ser
  desenhada outra vez.

#### Regras do leitor (não reabrir sem o Rui)

- **Controlos próprios, sem os do browser** (sem o atributo `controls`): é a
  única maneira de tirar os três pontos e o ecrã inteiro em todos os browsers,
  o Safari do iPhone incluído. Em baixo: reproduzir/pausar, som e barra do
  tempo; em cima à direita, aumentar. Mais nada.
- **Volume inicial a 25%.** No iPhone o volume é dos botões do telemóvel.
- **A capa volta** ao fechar a vista grande e no fim do vídeo. A capa é uma
  imagem por cima do vídeo, não o `poster`: depois de tocado, o browser
  mostrava o primeiro frame.
- **A vista grande cresce do sítio do vídeo** e encolhe de volta para lá. É o
  mesmo elemento de vídeo, por isso não para nem recomeça.
- Teclas com o foco no leitor (e sempre na vista grande): espaço/K, setas
  (5 s e volume em 10%), M, F, Esc, 0 a 9, Home e End. Também: pausa grande
  animada, sinal de carregamento, parte já carregada na barra, Media Session e
  volta à capa se o vídeo falhar. A lista completa está no topo do
  `VideoNexugal.js`.
- **Armadilhas:** o painel de pré-visualização do Claude não faz andar as
  animações (7.4); para as ver, mexe-se no relógio delas à mão
  (`getAnimations()`, `currentTime`). E um vídeo que já falhou recusa o
  `play()` sem novo aviso de erro: por isso cada tentativa recomeça com
  `load()`.

**O que isto torna velho:** o subtítulo do hero e a descrição da página
inicial em 7.27, e o título do hero em 7.1, ponto 2, e em 7.3.

### 7.29 O menu de telemóvel até 1023px (18/10/2026)

Ramo `rui/menu-tablet`, só o `Header.js`. Aprovado pelo Rui em local e junto
ao `main`. **Publicado a 18/10, com o 7.30 e o 7.31** (secção 6).

#### O problema, medido no build

Visto ao testar a versão 3:2 do vídeo a 768px, e já estava assim no site
publicado. O menu de cima aparecia a partir de 768px (`md`), e a 15px, com
40px entre itens, não cabia:

| Largura | Português | Inglês |
|---|---|---|
| 768px | "EXEMPLOS DE SERVIÇOS" em 3 linhas, logótipo colado ao HOME, bandeira 36px para lá da margem (a 4px da borda) | "SERVICE EXAMPLES" em 2 linhas, logótipo colado ao HOME |
| 900px | 2 linhas, logótipo colado ao HOME | cabe, com 22px entre o logótipo e o HOME |
| 1023px | cabe, com 89px | cabe, com 145px |

O menu inteiro pede 713px em português e 656px em inglês. Para caber com
folga, o ecrã precisa de cerca de 975px (PT) e 920px (EN).

**As duas saídas mostradas ao Rui**, com maquetas: A, o menu de telemóvel até
1023px; B, um menu de cima mais pequeno entre 768 e 1023px (12px, 0.15em, 20px
entre itens, logótipo a 18px), que a 768px cabia com 44px de folga em
português. **O Rui escolheu a A**: nenhuma letra fica mais pequena, um item novo
não o parte outra vez nessa faixa, e num tablet, que se usa com o dedo, é o
normal.

#### O que mudou

- **`md:` passou a `lg:`** no menu de cima, no botão das três riscas e na
  camada do menu de telemóvel. A partir de 1024px fica tudo como estava (42px
  entre o logótipo e o HOME em português, 98px em inglês).
- **O menu fecha-se sozinho quando o ecrã chega aos 1024px** (um `matchMedia`
  no `Header.js`). Sem isso, um tablet ao alto com o menu aberto, ao rodar,
  ficava com o ecrã todo branco e a página sem scroll: o cabeçalho continuava
  com `bg-white h-screen` e o `body` com `overflow: hidden`, mas a camada do
  menu já estava escondida. Visto no build (820px para 1180px). Já acontecia
  antes num telemóvel deitado acima dos 768px.
- **Em ecrãs até 500px de altura** (um telemóvel deitado), a lista do menu
  aberto centra-se abaixo da faixa do logótipo (`pt-20`, a altura do
  cabeçalho) e os itens ficam a 12px (`gap-3`) em vez de 40. Pedido do Rui
  depois de lhe ser mostrado: com 40px a lista pede 416px de altura, e a
  844×390 o HOME saía cortado em cima, atrás do logótipo, e a bandeira em
  baixo. Nos telemóveis mais pequenos deitados (667×375, 740×360) isso já
  acontecia no site publicado. As classes são variantes escritas à mão,
  `[@media(max-height:500px)]:`, porque o Tailwind não tem uma para a altura.

#### Verificado

- `CI=true npm run build` com `Compiled successfully.`, e as duas regras de
  altura no CSS gerado. Teste de contraste: 18 de 18.
- De 768 a 1023px, em PT e EN: o botão das três riscas, nenhum menu de cima, e
  o menu aberto com os cinco itens centrados ao píxel, cada um numa linha (o
  maior, "EXEMPLOS DE SERVIÇOS", com 389px). Fechado, o scroll volta.
- Telemóvel deitado, com o menu aberto (o HOME abaixo do logótipo e a bandeira
  dentro do ecrã): 932×430 (HOME a 117px, bandeira até 393), 844×390 (97 e
  373), 740×360 (82 e 358) e 667×375 (90 e 366). **Limite conhecido:** a
  568×320 (iPhone de 2012 a 2016) os textos veem-se todos e só a bandeira fica
  8px cortada em baixo.
- Sem mudança no telemóvel ao alto (390×844) e no tablet ao alto (768×1024):
  40px entre itens e a lista na mesma posição.
- O fecho ao rodar testou-se com o remendo de 7.4 (o painel escondido não avisa
  a página de que a largura mudou): com o aviso, o menu fecha, o cabeçalho
  volta aos 80px e o scroll fica livre. **Ver num browser verdadeiro, depois de
  publicar.**
- Auditoria de contraste de 7.5 sem falhas a 768 (PT), 1023 (EN) e 1280px, com
  o menu fechado e aberto, e a 844×390 com o menu aberto. Sem scroll para o
  lado em nenhuma.

#### Visto, e não mexido

Enquanto o visitante não responde ao aviso de cookies, o aviso fica desenhado
por cima do menu de telemóvel aberto. Num telemóvel deitado tapa quase todos os
itens. Já era assim no site publicado; ficou para uma sessão à parte, a pedido
do Rui. **Resolvido a 18/10 (7.30).**

**O que isto torna velho:** o que 7.15 e 7.24 dizem do corte do menu de
telemóvel nos 768px (já anotado lá).

### 7.30 O aviso de cookies sai do ecrã com o menu de telemóvel aberto (18/10/2026)

Ramo `rui/menu-e-aviso-cookies`, feito a partir do `main` no `7ceb182` (já com
o 7.29). Aprovado pelo Rui em local, junto ao `main` (PR #15) e **publicado
a 18/10** (secção 6).

#### O problema, medido no build

O aviso de cookies está numa camada acima de tudo (`z-[9999]`), e o cabeçalho,
com o menu de telemóvel dentro, em `z-50`. Enquanto o visitante não responde
ao aviso, ele ficava desenhado por cima do menu aberto. **Os itens tapados não
respondiam ao toque**: o toque ia para o aviso, incluindo a margem
transparente de 16px à volta do cartão.

Itens tapados (de seis: HOME, EXEMPLOS, SOBRE, FAQ, CONTACTO e a bandeira),
medido com o 7.29 já lá:

| Ecrã | Português | Inglês |
|---|---|---|
| 320×568 | 5 | 5 |
| 360×800 | 3 | 2 |
| 375×667 | 4 | 3 |
| 390×844 | 2 | 2 |
| 414×896 | 1 (a bandeira) | 1 |
| 768×1024 | 1 (a bandeira, 42%) | 0 |
| 1023×768 | 1 (a bandeira) | 1 |
| 568×320 | 6, e também o X de fechar o menu | 6, e o X |
| 667×375 | 5 | 5 |
| 844×390 | 6 | 5 |
| 932×430 | 5 | 4 |

No site publicado (menu de telemóvel só até 767px) acontecia igual ao alto e
nos telemóveis deitados mais pequenos; com o 7.29 passou a acontecer também
a 844 e 932 deitados.

**As duas saídas mostradas ao Rui:** 1, o aviso sai do ecrã enquanto o menu
está aberto e volta igual quando ele fecha; 2, o menu passa por cima do aviso.
Vistas de fora são iguais. A 2 era mudar a camada do cabeçalho, mas o
`transition-all` dele anima também a camada (vista a meio da entrada em 836,
abaixo dos 9999 do aviso), e o aviso ficava por cima durante quase toda a
entrada do menu; e continuava lá atrás, alcançável com o Tab e anunciado
como janela pelos leitores de ecrã. **O Rui escolheu a 1.**

#### O que mudou

- **`utils/menuTelemovel.js`** (novo): o evento `nexugal:menu-telemovel` e a
  função `anunciarMenu`, pelo mesmo molde do `avisoCookies.js`.
- **`Header.js`**: o efeito que já trava o scroll com o menu aberto anuncia
  também se o menu abriu ou fechou (e que fechou, ao sair da página).
- **`CookieBanner.js`**: ouve o evento e, com o menu aberto, não se desenha.
  Volta igual quando o menu fecha, por qualquer caminho (o X, um item, a
  bandeira, ou o ecrã a chegar aos 1024px). **O `visible` não muda**: a
  pergunta continua por responder, e o aviso não diz nada ao botão flutuante,
  que continua escondido (armadilha em 7.4).

#### Verificado

- `CI=true npm run build` com `Compiled successfully.` Teste de contraste: 18
  de 18. (Numa pasta de trabalho dentro de `.claude`, o
  `npm test -- contraste` não encontra o teste, por o caminho ter uma pasta
  com ponto; aí corre-se com
  `npx react-scripts test --testMatch '<rootDir>/src/utils/contraste.test.js'`.)
- Em 320×568, 375×667, 568×320 e 844×390 (PT e EN), 390×844, 667×375 e
  768×1024 (PT), 932×430 e 1023×768 (EN): com o menu aberto o aviso não está
  na página, os seis itens e o X respondem ao toque, e ao fechar o aviso
  volta. Zero anúncios do aviso durante isso. A 360×800, em PT e EN, o mesmo
  na auditoria de baixo. A 568×320 a bandeira continua 8px cortada em baixo (o limite
  conhecido do 7.29).
- A bandeira do menu leva a `/us` com o aviso de volta; o FAQ do menu e voltar
  atrás, o mesmo, com o scroll livre.
- Auditoria de contraste de 7.5 a 360px (menu fechado, com o aviso, e aberto)
  e a 1280px, em PT e EN: zero falhas, sem scroll para o lado, nenhum erro na
  consola. A 360px a página tem 151 textos com o menu fechado e 146 aberto: os
  cinco que faltam são os do aviso.
- O fecho do menu aos 1024px não se testou aqui (o painel escondido não avisa
  a página de que a largura mudou); passa pelo mesmo caminho que o X.

### 7.31 O aviso de cookies mais baixo no tablet (18/10/2026)

Ramo `rui/aviso-cookies-tablet`, feito a partir do `main` no `3dd00b5`. Só o
`CookieBanner.js`. Aprovado pelo Rui no painel, junto ao `main` (PR #16) e
**publicado a 18/10** (secção 6). O ramo local foi apagado depois.

**O problema:** entre 768 e 1023px os dois botões ficavam ao lado do texto,
lado a lado, e levavam cerca de 316px da largura. O texto ficava numa coluna de
260 a 440px, em 4 a 7 linhas, e o aviso chegava aos 296px de altura a 768px (a
786×801, 40% do ecrã em português). Abaixo de 768px já estava bem: texto com a
largura toda e botões por baixo.

**O que o Rui pediu primeiro, e porque não ficou:** texto com a largura toda e
botões por baixo até 1023px. Medido no build, só baixava o aviso até cerca de
820px em português (e logo a 786px subia em inglês, de 222 para 238px). Acima
disso a fila dos botões pesava mais do que as linhas de texto poupadas, e a
964px o aviso subia de 197 para 238px. Mostrado ao Rui com as medidas, ele
escolheu a alternativa.

**O que mudou:** entre 768 e 1023px (`md:flex-col lg:flex-row` na caixa dos
botões) os botões continuam ao lado do texto, mas um por cima do outro. A
coluna deles passa a 168px em português e 139px em inglês. Altura do cartão do
aviso, antes e depois:

| Largura | Português | Inglês |
|---|---|---|
| 768px | 296 → 223 | 247 → 198 |
| 786px | 272 → 223 | 222 → 198 |
| 880px | 222 → 198 | 197 → 173 |
| 964px | 197 → 173 | 197 → 173 |
| 1023px | 197 → 173 | 197 → 173 |

**Verificado:** `CI=true npm run build` com `Compiled successfully.` e teste de
contraste 18 de 18. Abaixo de 768px e a partir de 1024px nada mudou: a 360,
640, 767, 1024, 1280 e 1920px, em PT e EN, as duas versões comparadas na mesma
página dão as mesmas posições e medidas, ao centésimo de píxel. (Comparar
medidas tiradas em cargas diferentes dava diferenças de 1px, que são da escala
do painel, 7.4.) Auditoria de contraste de 7.5 a 786 e 964px, PT e EN: zero
falhas, sem scroll para o lado.

### 7.32 O HTML já desenhado em /, /us, /faq e /us/faq (07/11/2026)

Ramo `rui/html-pre-renderizado`, PR #18, junto ao `main` no `6b5b28c` e
**publicado a 07/11/2026** pelo Claude, a pedido do Rui (secção 6).

**O problema:** o HTML que o servidor entregava tinha o `#root` vazio e só a
palavra "Nexugal". As pré-visualizações de ligações (WhatsApp, LinkedIn,
email), alguns motores de pesquisa e as ferramentas de IA, que não correm
JavaScript, viam a página vazia, e o `/us` com as etiquetas em português.

**Como ficou:**

- **`frontend/scripts/pre-renderizar.js`**, no fim do `npm run build`: o
  próprio React desenha as páginas em Node (`renderToString`, em
  `scripts/entrada-servidor.js`, juntado com o `esbuild`) e grava
  `build/index.html`, `build/us/index.html`, `build/faq/index.html` e
  `build/us/faq/index.html`. O `index.html` original fica como
  `build/app.html`, para as outras páginas. Se o modelo mudar e uma etiqueta
  que o script troca deixar de existir, o build para.
- **Porquê Node e não um browser (Puppeteer ou Playwright):** um browser no
  build precisava de um Chrome no build da Vercel, que é Amazon Linux e não
  traz as bibliotecas dele, e só se provava publicando. Decisão do Rui.
- **`src/index.js`**: `hydrateRoot` quando o `#root` traz HTML, `createRoot`
  quando vem vazio. A árvore é a mesma do `entrada-servidor.js`; mudar uma
  obriga a mudar a outra.
- **Cabeçalho de cada página**: `lang` do `<html>`, título, descrição, `og:`
  (título, descrição, url, tipo, locale, imagem), `twitter:card`
  `summary_large_image`, canonical, `hreflang` e JSON-LD. Saem do
  `cabecalhoDaPagina` do `SEO.js` e da biblioteca, os mesmos que o browser usa.
  O aviso `<noscript>` sai destas quatro páginas (deixou de ser verdade).
- **`vercel.json`**: `/us`, `/faq` e `/us/faq` vão para o seu `index.html`; o
  resto para o `/app.html`. Visto com o `@vercel/routing-utils`: a Vercel
  procura primeiro o ficheiro (por isso o `/` serve o `index.html`) e só depois
  as reescritas. Os redirecionamentos do `/sobre` não mudaram.
- **Imagens de partilha novas**, `images/nexugal-partilha-3-pt.png` e
  `-3-en.png`, 1200 × 630: a anterior (`nexugal-partilha-2.png`, que saiu) com
  o logótipo mais pequeno e o slogan por baixo, em duas linhas, dentro do
  quadrado central que o WhatsApp corta. O texto alternativo passou a dizer
  o que a imagem mostra, a pedido do Rui: "Nexugal. A sua empresa em piloto
  automático." (EN "Nexugal. Your business on autopilot."). Era "Menos
  tarefas repetidas. Mais tempo para o que importa.", de 7.3.
- **O primeiro desenho do React passou a ser igual ao HTML** (armadilha em
  7.4): o aviso de cookies, o botão flutuante, o vídeo (vertical ou 3:2) e o
  `usePrefersReducedMotion` começam no valor de "não sei" e acertam antes de
  pintar. Antes de o JavaScript chegar, o aviso de cookies não aparece, e
  abaixo dos 640px nada muda; acima, a secção dos exemplos mostra a capa
  vertical durante esse instante (está abaixo da primeira dobra).

**Verificado:**

- `CI=true npm run build` com `Compiled successfully.` e as quatro páginas
  gravadas; teste de contraste 18 de 18.
- HTML lido sem correr JavaScript: os 30 textos da página inicial (hero,
  exemplos, "O nosso percurso" e os passos) e os 14 da FAQ, em PT e EN, e as
  etiquetas certas em cada uma, sem repetições.
- **Teste de hidratação**: o HTML gerado, aproveitado no jsdom com o React de
  desenvolvimento (o que mostra os avisos), nas quatro páginas, a 375, 768 e
  1280px, com e sem cookies aceites, com e sem menos movimento: 48 casos, zero
  avisos. Com o HTML estragado de propósito, dá 48 falhas. O script ficou fora
  do repositório; refaz-se com o esbuild e o jsdom que já estão no
  `node_modules`.
- No browser, com um servidor local que segue as regras do `vercel.json`, a
  versão nova contra o `main`, no mesmo separador: todas as peças da página com
  a mesma posição, tamanho, cor e imagem, em `/` a 375, 768 e 1280px (também
  com os cookies aceites), em `/us` a 375 e 768px e nas duas FAQ a 375px. O
  aviso, o vídeo (3:2, volume a 25%), o "Ler mais", a FAQ e o formulário
  respondem, e a consola fica vazia. O `npm start` continua igual.

**Revisão antes de publicar (07/11):** uma revisão independente do código não
encontrou nada que impedisse publicar, e apanhou um defeito no script: o
`replace` lia os `$` do texto como instruções. Já estava a acontecer: o
`priceRange` "$$" do JSON-LD saía "$". O texto entra agora tal e qual
(`() => novo`). Ficaram anotadas, sem mexer: o título do hero no HTML só está
na cópia invisível (`aria-hidden`), porque o visível se escreve letra a letra
e começa vazio; acima dos 640px o browser pede primeiro a capa vertical do
vídeo, antes de passar à 3:2; e um `.env` na pasta `frontend` passaria a valer
para o site e não para o script.

**Depois de publicar (07/11), verificado no site:** `/`, `/us`, `/faq` e
`/us/faq` (e `/us/`, `/faq/`) chegam com o `#root` preenchido, o `lang`, o
`og:locale`, a imagem de partilha e o canonical de cada uma; o `/contacto`, o
`/us/contact`, a `/privacidade` e o admin chegam com o `#root` vazio, como
antes; o `/sobre` e o `/us/about` continuam a dar 308; as duas imagens novas
respondem `image/png`; o `priceRange` sai "$$". No browser, a 1280 e a 375px:
a página ganha vida sem nada na consola, o vídeo com a capa e o tamanho de
cada largura (474 × 316 e 240 × 427), o "Ler mais", a FAQ e o formulário.

**Por fazer, do lado do Rui:** pedir ao LinkedIn (Post Inspector) e ao
Facebook (Sharing Debugger) que leiam outra vez `/` e `/us`, e ao Google
(Search Console, Inspeção de URL) que indexe outra vez a página inicial.

### 7.33 A imagem de partilha nítida, a 2400 × 1260 (08/11/2026)

Ramo `rui/imagem-partilha-nitida`, PR #20, aprovado pelo Rui, junto ao `main`
no `2dd55e9` e **publicado a 08/11/2026** (secção 6).

**Verificado no site, depois de publicar:** `/`, `/us`, `/faq` e `/us/faq`
apontam para a imagem `-4` da sua língua, com `image/jpeg` e 2400 × 1260; as
duas imagens respondem `image/jpeg` e são iguais byte a byte às do
repositório; o `/contacto` continua com o `#root` vazio; o `/us` abre sem
erros na consola. O endereço da imagem `-3` antiga devolve agora a página
(HTML), não uma imagem.

**O que o Rui viu:** no Post Inspector do LinkedIn a imagem de `/us` saía toda
desfocada, e a imagem de base (a "opção B", `nexugal-partilha-B-so-N.png`, na
pasta `Nexugal/site` dele) também não tinha boa resolução: os círculos tinham a
borda desfocada e o logótipo e o nome eram imagem reduzida.

**O que se fez:** as imagens foram refeitas de raiz, ao dobro do tamanho, num
canvas do Chrome (puppeteer-core, fora do repositório):

- `images/nexugal-partilha-4-pt.jpg` e `-4-en.jpg`, **2400 × 1260**, JPEG de
  qualidade 92 (132 KB e 121 KB). As `-3` em PNG saíram (nome novo, regra de
  7.4). JPEG para ficar bem abaixo dos 300 KB que se diz que o WhatsApp aceita
  (em PNG, a este tamanho, eram 750 KB).
- O N vem do `Nexugal/nexugal-N-transparente.png` do Rui (1001 × 983), reduzido
  para 358 px de altura; o nome "NEXUGAL" desenhado em Arial Bold, como no
  desenho dele; o slogan em Space Grotesk 700; os círculos desenhados com
  borda nítida, no mesmo sítio e com o mesmo degradê (#128DD3 a #122D59).
- O mesmo arranjo da `-3`, ao dobro: o logótipo, o nome e o slogan dentro do
  quadrado central que o WhatsApp corta; o círculo de cima entra nesse quadrado
  50 px, como antes.
- `public/index.html`: `og:image:type` passou a `image/jpeg` e as medidas a
  2400 × 1260; `SEO.js`: a constante `IMAGEM`.

**O WhatsApp sem pré-visualização** (o Rui mandou `/?v=3` e `/us?v=3` pelo
WhatsApp no computador, e saiu só "www.nexugal.com", sem imagem nem título):
pedida como WhatsApp, como Facebook e como LinkedIn, a página responde 200 com
as etiquetas certas, o `og:image` a 1,5 KB do início do ficheiro, e a imagem
responde `image/png`. Do lado do site não se encontrou nada. Por confirmar no
telemóvel, esperando que o cartão apareça antes de enviar.

**O DNS do nexugal.com está na Vercel** (`ns1.vercel-dns.com`), e não há nenhum
registo `google-site-verification`: a propriedade no Search Console, se existe,
não está verificada pelo domínio. Para a verificar é preciso o código que o
Google dá: ou um registo TXT (com `npx vercel dns add`, na conta deste
computador) ou uma etiqueta no `public/index.html`.

### 7.34 A imagem de partilha só com o logótipo (09/11/2026)

Ramo `rui/imagem-partilha-logotipo`.

**O WhatsApp sem cartão, de 7.33, não era do site.** O Rui colou no WhatsApp do
computador, sem enviar, o `publico.pt`, o `/contacto?v=5` e o `/?v=5`: os três
deram cartão, e os dois da Nexugal levaram mais 2 ou 3 segundos a aparecer.
Enviado depois de o cartão aparecer, o `/?v=5` ficou com imagem e título. O mais
provável é os `?v=4` terem sido enviados antes de o cartão chegar (não se
provou). **Uma mensagem enviada sem cartão fica assim para sempre: esperar por
ele antes de enviar.**

**O desfocado.** No cartão a imagem saía desfocada e o slogan não se lia. Não é
do ficheiro: o WhatsApp corta-a ao quadrado central, reduz a uma miniatura muito
pequena e amplia-a. Aumentar a resolução não ajuda; o que ajuda é haver menos
coisas e maiores no quadrado central.

**O que mudou:** `images/nexugal-partilha-5.jpg`, 2400 × 1260, JPEG de 125 KB, com
o N (640 px de altura) e o nome maiores e sem slogan, escolhida pelo Rui numa
comparação simulada (Opção B). O slogan já aparece escrito ao lado da imagem, na
descrição do cartão. Custo aceite: no LinkedIn a imagem deixa de o mostrar. Sem
texto, serve às duas línguas, por isso `IMAGEM` no `SEO.js` passou a uma só. O
texto alternativo diz o que a imagem mostra (regra de 7.32): "Logótipo da
Nexugal." e "Nexugal logo.". Saíram as `-4-pt` e `-4-en`.

**Armadilha de teste:** o `nexugal-build` do `.claude/launch.json` serve com
`serve -s`, que entrega o `index.html` português em qualquer endereço sem
ficheiro próprio, o `/us` incluído. Em `/us` e `/us/faq` o React queixa-se então
de erros 418, 423 e 425, e não é avaria do site: o site publicado segue o
`vercel.json`. Abrir `/` num separador novo não dá erro nenhum.

**Publicado a 09/11** (secção 6). Verificado no site: `/`, `/us`, `/faq` e `/us/faq`
apontam para a imagem nova, com o texto alternativo de cada língua; ela responde
`image/jpeg`, igual byte a byte à do repositório; o `/us` abre sem erros na
consola; o `/contacto` continua com o `#root` vazio; o `/sobre` continua a dar 308.

**O que isto torna velho:** o texto alternativo de 7.3 e 7.32 e a imagem de 7.33.

### 7.35 O aviso do formulário com o email, enquanto o servidor não volta (09/11/2026)

Ramo `rui/aviso-erro-formulario-email`, PR #24, **publicado a 09/11** (secção 6).

**O que o Rui viu:** no telemóvel, com internet, o formulário dizia "Não foi
possível falar com o servidor. Verifique a ligação à internet e tente outra
vez." A causa é o backend em baixo (secção 6), e a frase mandava o visitante à
procura de um problema que não era dele.

**O que mudou:** só o `networkError` do `translations.js`: "Não foi possível
enviar a mensagem neste momento. Escreva-nos para geral@nexugal.com." (EN "We
could not send your message right now. Please write to us at
geral@nexugal.com."). O endereço é o do rodapé. O `nexugal.com` tem o email na
Hostinger (MX `mx1` e `mx2.hostinger.com`); o Claude não enviou nenhuma mensagem
de teste, por isso falta confirmar que a caixa recebe. **Quando o servidor
voltar, a frase pode ficar:** continua certa para quem tiver um problema de rede.

**O Claude não consegue repor o servidor:** a sessão do Railway guardada neste
computador é a do Rui, e essa conta não vê o projeto. Criar um servidor novo na
conta dele é possível, mas tem custo, deixa os contactos antigos para trás e
precisa de uma chave do Resend. Ficou como alternativa, se o Henrique não
resolver.

**Armadilha:** com a VPN Happ ligada neste computador, tudo sai por Singapura
(`x-vercel-id` a começar por `sin1`), e o DNS é o da VPN, que não mostra o MX:
para ver registos, usar `https://dns.google/resolve`. O que se mede de velocidade
com ela ligada não representa Portugal. A demora do cartão do WhatsApp no
computador (7.34) pode vir daí; no telemóvel o cartão sai grande e nítido.

**Verificado:** `CI=true npm run build` com `Compiled successfully.`; teste de
contraste 18 de 18; no `npm start`, em `/contacto` e `/us/contact`, com o envio
simulado a falhar, o aviso novo aparece, o botão destrava, sem scroll para o lado
nem erros na consola. No site publicado: as duas frases novas no JavaScript
servido, as antigas fora, e o formulário a apontar ao Railway, como antes.

### 7.36 Os contactos numa folha do Google Sheets (09/11/2026)

Ramo `rui/formulario-google-sheets`, PR #26, **publicado a 09/11** (secção 6).
Solução enquanto o backend está em baixo (7.35), pedida pelo Rui: grátis, e com
os contactos guardados.

**Como funciona:** o `ContactPage.js` envia para um script do Google (Apps
Script, em `FOLHA_CONTACTOS_URL`) que grava uma linha na folha "Contactos
Nexugal" e manda um aviso para `geral@nexugal.com` (a caixa da Hostinger, pedido
do Rui; o primeiro teste foi para a conta dona da folha), com o email do cliente
como resposta. O código do script está em `frontend/scripts/google-sheets-contactos.gs`.
A folha tem uma só página: o limite na linha 1 (pedido do Rui), os títulos na 2 e
os contactos da 3 para baixo. Enquanto não houver contactos, está vazia.

**Porque não a Formspree:** no plano gratuito só dá 50 contactos por mês,
guarda-os 30 dias e não liga a nenhuma folha. Chegou a ser preparada e saiu.

**O endereço da folha não vai para o repositório**, que é público. O do script
vai, porque está no JavaScript do site de qualquer forma.

**Quem vê o quê:** a folha está em "Restrito", só para o dono (o Rui quer no
máximo ele e o sócio). O script está em "Qualquer pessoa" e tem de ficar: os
visitantes não têm sessão Google. Isso só deixa acrescentar linhas; a resposta
diz apenas `{"ok":true}`.

**Armadilhas:**

- **"Qualquer pessoa, editor" é a partilha da folha, não a do script.** Aconteceu
  a 09/11: a folha ficou aberta a quem tivesse o link, e voltou a Restrito antes
  de ter dados. Para confirmar sem ler nada: o `export?format=csv` da folha, sem
  sessão, tem de dar 401.
- **O script responde 401 enquanto a autorização não estiver concluída**, ou se
  o acesso não for "Qualquer pessoa". O Google avisa que a app não está verificada;
  é normal num script próprio.
- **O corpo vai em `URLSearchParams`**, porque o Google não atende o pedido de
  verificação prévio do browser (CORS) nem lê os campos em `multipart`.
- **O CSP** do `vercel.json` autoriza `script.google.com` e
  `script.googleusercontent.com` (o Google responde por um redirecionamento).
- **Mudar o código do script não muda o que está no ar:** é preciso Implantar,
  Gerenciar implantações, lápis, Nova versão. O endereço mantém-se.

**Quando o backend voltar:** repor o envio para `${REACT_APP_API_URL}/api/leads`
(histórico do git), e tirar o bloco "Envio do Formulário" da política de
privacidade, ou decidir manter os dois.

**Verificado:** `CI=true npm run build` com `Compiled successfully.`; teste de
contraste 18 de 18; no `npm start`, um envio real pelo formulário chegou ao
script (200, com a resposta `ok`) e mostrou a mensagem de sucesso; com o envio
simulado, a falha de rede, a recusa e uma resposta em HTML mostram cada uma o seu
aviso, em PT e EN; a folha sem sessão dá 401; o campo-armadilha não grava nada.

### 7.37 Revisão final e de segurança (09/11/2026)

A pedido do Rui, depois de publicado o 7.36. Só leitura: não se mudou nada no site.

**Confirmado pelo Rui:** o formulário no site publicado grava na folha e o aviso
chega ao `geral@nexugal.com`; a folha está partilhada só com ele e com o sócio.

**Sem problemas encontrados:**

- Nenhuma chave real no repositório nem no histórico (procurados os formatos do
  Resend, GitHub, AWS, Google, JWT, ligações Postgres e chaves privadas). Nenhum
  ficheiro `.env` no git. Só aparece o `admin123`, o valor por omissão já conhecido.
- O site publicado traz HSTS, CSP, `X-Frame-Options: DENY`, `nosniff`,
  `Referrer-Policy` e `Permissions-Policy`. O `.map` do JavaScript dá 403, e o
  JavaScript servido não traz segredos (o único "SECRET" é interno do React).
- `.env`, `.git/config`, `CLAUDE.md` e `backend/main.py` não são servidos: esses
  endereços devolvem a página do site.
- Nenhum `dangerouslySetInnerHTML` nem `eval` no frontend.
- A folha sem sessão dá 401. O aviso por email tem o destinatário fixo, por isso o
  script não serve para enviar spam a terceiros; o que o visitante escreve fica em
  texto simples e não corre como fórmula.

**Riscos que ficam, por ordem:**

1. **O script aceita envios de qualquer pessoa, e a armadilha só trava robôs
   simples.** O endereço está no JavaScript público. Alguém podia encher a folha
   ou gastar os 100 emails por dia. Sem limite por hora no script. Não se
   acrescentou nada: obriga o Rui a colar e implantar outra vez.
2. **`backend/main.py` tem valores por omissão no repositório público**
   (`ADMIN_PASSWORD="admin123"`, `JWT_SECRET="change-this-in-production"`). Quando
   o backend voltar, o Henrique tem de confirmar que as duas variáveis estão
   definidas no Railway.
3. **O script tem autorização sobre todas as folhas da conta.** Dá para limitar a
   esta com `/** @OnlyCurrentDoc */` no topo, e nova implantação.
4. **`npm audit`: 64 avisos, 3 críticos.** Quase todos são de ferramentas de build
   (o `react-scripts` está em `dependencies`), que não chegam ao visitante. No que
   chega ao browser só há o `react-router-dom` 7.13.1: os avisos graves são dos
   modos de servidor e RSC, que o site não usa (`BrowserRouter` em alojamento
   estático), e os de redirecionamento dependem de ligações vindas do visitante,
   que o site não tem. Sem exposição hoje; atualizar quando se mexer no site.
5. **CSP com `'unsafe-inline'`** em `script-src`, e ainda autoriza a Google Fonts,
   sem uso (7.11). Sem `form-action` nem `base-uri`. Baixo risco, sem texto de
   visitantes a ir para o HTML.
6. **RGPD:** os dados ficam na conta Google, com infraestrutura nos Estados
   Unidos. O topo da política diz "Em conformidade com o RGPD"; o Rui ficou de
   confirmar. O prazo de 3 anos da política aplica-se à folha, e apagar é manual.

**A sessão do Railway neste computador ficou iniciada**, por decisão do Rui, com
permissões totais sobre a conta dele. Para terminar: `railway logout`.

**Feito a seguir, a pedido do Rui (pontos 1 a 4 de cima):**

- **Limite no script:** 20 envios por hora e 80 por dia, contados por
  `dentroDoLimite`. Acima disso responde `{"ok":false}` e o visitante vê o aviso
  de tentar outra vez. **E `@OnlyCurrentDoc`:** só acede a esta folha. O código está
  em `frontend/scripts/google-sheets-contactos.gs`; só vale depois de colado no
  Apps Script e implantado numa nova versão.
- **`backend/main.py`:** em produção, com o `JWT_SECRET` ou a `ADMIN_PASSWORD` nos
  valores por omissão, o servidor recusa arrancar e diz porquê. Em local continua
  igual. Só o `ast` o leu: o backend não correu. Se o Railway não arrancar quando
  o Henrique o repuser, é a primeira coisa a ver.
- **Bibliotecas:** `react-router-dom` passou de 7.13.1 a 7.18.5, e o
  `npm audit fix` sem `--force` atualizou o resto: de 64 avisos e 3 críticos para
  36 e 0, e nenhum no `react-router`. Os que sobram são de ferramentas de build
  presas ao `react-scripts`; resolvê-los obrigava a sair do Create React App.
  **Não correr `npm audit fix --omit=dev`:** tira o `esbuild` do `node_modules`
  e o build falha no `pre-renderizar`; repõe-se com `npm install`. Verificado com
  um servidor local que segue as regras do `vercel.json`, em `/`, `/us`, `/faq`,
  `/us/faq`, `/sobre`, `/contacto`, `/privacidade` e `/admin/login`, sem erros na
  consola.

**Ramos:** a pedido do Rui, ficaram só dois no GitHub (secção 6). Os outros, já
juntos ao `main`, foram apagados: os nomes que este ficheiro refere ficam como
histórico, e os commits continuam no `main`. O único que não estava junto, o
`rui/emails-avaliacao-gratuita` (PR #6, fechado), ficou guardado na etiqueta
`arquivo/emails-avaliacao-gratuita`.

### 7.38 O formulário preso em "A enviar..." (09/11/2026)

Ramo `rui/formulario-mais-rapido`, PR #31, **publicado a 09/11** (secção 6).

**O que o Rui viu:** no computador, com a VPN, um envio demorou 15 s. No
telemóvel, em Wi-Fi fraco e sem VPN, duas tentativas ficaram mais de 1 minuto em
"A enviar...", no site ainda sem esta alteração.

**O que mudou** (só o `ContactPage.js`):

- **`LIMITE_ESPERA_MS`, 40 s:** o `fetch` leva um `AbortController`. Se o tempo
  acabar, o visitante vê o `networkError`, com o email, e o botão destrava. O
  contacto pode ter ficado gravado na mesma, e nesse caso chega repetido.
- **`acordarScript`:** ao primeiro foco no formulário sai um pedido só com
  `_gotcha=acordar`. O script responde sem gravar, sem email e sem contar para o
  limite. **O ganho não ficou provado:** medido com `curl`, 3,7 a 4,1 s parado
  contra 2,9 a 4,0 s logo a seguir a outro pedido. Se não fizer diferença, sai.

**O que se aprendeu com as Execuções do Apps Script:**

- Dentro do script, o campo-armadilha demora 0,4 a 1,0 s, e o único envio
  verdadeiro que lá aparece demorou 4,9 s (folha e email). Por fora, um pedido
  soma cerca de 2,5 a 4 s do próprio Google, antes de o script correr.
- **As duas tentativas do telemóvel não aparecem nas Execuções:** todas as linhas
  desse período têm correspondência com testes do Claude. O pedido não chegou ao
  script, por isso a causa está entre o telemóvel e o Google, e não no código da
  folha. Ficou por apurar se foi só o Wi-Fi. Se voltar a acontecer, abrir o
  endereço do script no browser do telemóvel: se o Google responder com uma página
  de erro a dizer que falta o `doGet`, o telemóvel chega lá.
- **As horas das Execuções vinham 8 horas à frente de Lisboa** (GMT+8, o mesmo
  que o relógio deste computador mostrava). Para bater certo com o que o script
  grava, somar ou tirar essa diferença: `Utilities.formatDate` usa sempre
  `Europe/Lisbon`.

**Verificado:** build com `CI=true` e teste de contraste 18 de 18. No `npm start`,
com o envio simulado: o pedido de arranque sai uma só vez, e espera esgotada,
resposta presa a meio, recusa e sucesso mostram o que devem. No site publicado, o
pedido de arranque foi até ao Google e voltou `{"ok":true}`, sem erros na consola.
**Confirmado pelo Rui a 10/11:** um envio verdadeiro no telemóvel, com esta
versão, chegou e foi rápido.

### 7.39 O Search Console verificado pelo domínio (10/11/2026)

**A conta:** o Rui criou uma conta Google com o `geral@nexugal.com` (sem Gmail,
com o email da Hostinger), para o Search Console ficar com a empresa e não com
uma conta pessoal. O sócio pode ser acrescentado lá dentro como utilizador.

**A barreira que o Rui encontrou antes:** o domínio foi comprado na Hostinger, e o
Google manda pôr o código lá. Mas os servidores de nomes são os da Vercel
(`ns1.vercel-dns.com`), e um registo posto na Hostinger não vale nada. **Os
registos do nexugal.com mudam-se na Vercel**, com a conta deste computador.

**O que se fez:** um registo TXT na raiz do domínio,
`google-site-verification=AnEeNDrPrtypvw16Au-TbzSiICRH86zvJMoyQFCmOVQ`, com
`npx vercel dns add nexugal.com @ TXT "<código>"` (registo
`rec_0310b638a4ebcaf08be33bad`). Passou à primeira, e o DNS público mostrou-o no
mesmo minuto. **Não apagar:** se sair, o Google deixa de dar o domínio como
verificado. Os outros registos (MX e SPF da Hostinger, DMARC, o `resend` e o
`send` do Resend, e o TXT `a7c594...`, de antes) não se tocaram.

### 7.40 O site diz onde a Nexugal trabalha (10/11/2026)

Ramo `rui/onde-trabalhamos`, PR #35, **publicado a 11/11** (secção 6). Verificado
no site: a frase na língua certa no HTML de `/`, `/us`, `/faq` e `/us/faq`, a
pergunta "Onde trabalham?" em quinto lugar entre oito, o `areaServed` com
Portugal e `Worldwide`, sem erros na consola. **Muda a decisão de 16/09** (7.3), por pedido do Rui:
para o Google e as ferramentas de IA (ChatGPT, Gemini, Claude) ligarem a Nexugal a
pesquisas como "consultoria no Norte" ou "em Portugal", o site tem de o dizer.

**A frase**, a partir do pedido do Rui ("Zona Norte de Portugal a trabalhar para
todo o país como também para empresas de fora do país"): "Estamos na zona Norte
de Portugal e trabalhamos com empresas de todo o país e também do estrangeiro."
(EN "We are based in the north of Portugal and work with businesses across the
country and abroad."). A primeira versão, "Somos da zona Norte do país e
trabalhamos com empresas de todo o país.", não chegou a ser publicada. Está em
três sítios:

- **"O nosso percurso"**, no fim do primeiro parágrafo (`about.historia`), que é o
  único que se vê no telemóvel sem o "Ler mais";
- **FAQ**, pergunta nova "Onde trabalham?" (EN "Where do you work?"), a quinta, com
  a frase como resposta e "todo o país" e "estrangeiro" em destaque. O JSON-LD da
  FAQ apanha-a sozinho, sem as marcas;
- **dados para o Google**, `areaServed` com Portugal e `Worldwide`
  (`AREA_SERVIDA`, no `SEO.js`), na `Organization` e no `ProfessionalService`.

**Fica como estava, por decisão do Rui:** o rodapé com "Braga, Portugal" e a
morada de Braga nos dados estruturados.

**Verificado:** `CI=true npm run build` com `Compiled successfully.`; teste de
contraste 18 de 18; zero travessões no `translations.js`; no HTML já desenhado
das quatro páginas, a frase na língua certa e o `areaServed`; os dados da FAQ com
a pergunta nova, sem `[ ]`. Num browser sem janela (Playwright), a 390px: o
parágrafo com a frase, a pergunta nova a abrir com "todo o país" a 600 e
azul-médio, oito perguntas, auditoria de contraste de 7.5 sem falhas em `/faq` e
`/us/faq`, sem scroll para o lado e sem erros na consola.

**A 07/12/2026 a frase saiu do site (7.44).**

**Armadilha de teste:** o browser do painel do Claude devolveu capturas antigas
mesmo com a página descida (7.4). As capturas que se mandaram ao Rui saíram do
Playwright (`mcp__plugin_playwright_playwright__*`), que só grava ficheiros dentro
da pasta do projeto, em `.playwright-mcp/`: apagar essa pasta no fim, que não vai
para o git.

### 7.41 O Perfil da Empresa no Google (10 e 11/11/2026)

Criado pelo Rui na conta Google `geral@nexugal.com` (7.39), em
business.google.com, como **empresa que vai ao cliente**, sem morada pública:
categoria "Business management consultant", áreas Portugal, Braga e mais cinco,
segunda a sexta das 9h às 18h (o mesmo dos dados estruturados do site), o
telefone (apagado a 13/12, 7.45) e o site do JSON-LD, a descrição, o N como logótipo e a imagem de
partilha como capa. A morada de verificação é a do Rui e não aparece.
**Verificação pedida a 10/11, até 5 dias.** O crédito de 400 € do Google Ads e
o Google Workspace ficaram de fora: o Workspace mudava o email do domínio, que
está na Hostinger.

**Ficou um perfil a mais**, de quando o Rui voltou atrás a meio: dois "Nexugal"
no Gerenciador, um "Processando" (fica) e um "Verificação obrigatória" (para
apagar). Ao mudar alguma coisa no perfil, mudar também no site, e o contrário:
horário, telefone e o que a empresa faz têm de bater certo nos dois.

### 7.42 A página da NexuFood, a app para restaurantes (04/12/2026)

Ramo `rui/nexufood`, PR #37, junto ao `main` no `3b76555` e **publicado a
04/12, à 01h44** (secção 6). O Rui escolheu o desenho em imagens (três
maquetas, no computador e no telemóvel, com dois logótipos) e mandou construir e
publicar nessa noite, sem pré-visualização. As maquetas e os ficheiros de origem
estão na pasta dele, `C:\Users\ruipe\Downloads\nexufood-site`.

#### As regras do Rui para esta página (não reabrir sem ele)

- **Não promete nada além dos cinco pontos e do preço**, e **não tem ligação
  para a demo**.
- **Nada de cookies nem rastreio novos**: o vídeo e as imagens vêm do próprio
  site, e a página não tem o aviso de cookies (como a FAQ e o contacto).
- O título é dele: "Traga os clientes até ao seu restaurante. E faça-os voltar."
- **Desenho 2, "a montra", com o logótipo B** ("Food" a vermelho) em fundo branco.
- **O formulário não tem campo de assunto.** O contacto chega marcado.
- O menu de cima diz "EXEMPLOS", e não "EXEMPLOS DE SERVIÇOS", para caber tudo
  nos portáteis pequenos.

#### A página (`pages/NexuFoodPage.js`, `/nexufood` e `/us/nexufood`)

- O menu e o rodapé são os da Nexugal. O corpo é branco, com vermelho e preto.
- **Em cima:** o logótipo com "um produto Nexugal", o título, e a montra: o
  telemóvel ao centro com o vídeo de um prato a correr, três pontos à esquerda
  e dois à direita, cada um ligado ao telemóvel por um fio vermelho. Por baixo,
  "A partir de 19,95 €/mês" e o botão "Falar connosco". Abaixo de 1024px o
  telemóvel fica primeiro e os cinco pontos em lista.
- **Faixa preta:** "Cada restaurante com o seu visual." e o menu nos quatro
  estilos (Cartaz, Programa, Mosaico e Créditos), em quatro telemóveis (dois a
  dois no telemóvel). Fecha com o logótipo, o preço e o botão outra vez.
- **Os cinco pontos**, em `nexufood.pontos` no `translations.js`: menu digital e
  dinâmico, com vídeos dos pratos; ligação à equipa do restaurante, com os
  avisos na hora; pedidos, direto para a cozinha; reservas, online; contactar os
  clientes, registo para descontos.
- **O inglês foi escrito pelo Claude, e o Rui ficou de o rever.** As capturas da
  app são as portuguesas nas duas línguas.
- **Cores**, em `nf` no `tailwind.config.js`: vermelho `#D7261E` (5,0 para 1
  sobre branco), `#B01D16` para texto pequeno, `#F0392E` sobre o preto (só em
  letra grande), preto `#171212`. **Não é a cor de alerta** (7.3), que continua
  só onde alguma coisa está mal.
- **Logótipo** (`LogoNexuFood`, em `components/NexuFood.js`): o N da Nexugal
  passado a vermelho (`images/nexufood/n-132.png`, feito do
  `nexugal-n.png` original, que está no histórico do git) e o nome em Space
  Grotesk, "Nexu" a preto e "Food" a vermelho; em fundo preto, branco e vermelho.

#### O vídeo

- `video/nexufood-prato.mp4`: o `Polvo-feed.mp4` do Rui reduzido a 540 × 1168
  (era 780 × 1688), 15,75 s, sem faixa de som, 1,1 MB (eram 2 MB). O fim liga
  com o princípio.
- Corre sozinho, sem som e em repetição, sem controlos. **O HTML traz só a
  capa** (`images/nexufood/prato-600.webp`, o primeiro quadro), e o vídeo só é
  pedido depois de a página acabar de carregar. Fora do ecrã, para.
- Fica pela capa quem pediu menos movimento ou poupança de dados no sistema, e
  quem tem um telemóvel que não deixa os vídeos arrancar sozinhos.
- É um `<video>` simples, não o `VideoNexugal.js` da secção de exemplos.

#### As entradas na página inicial

- **Menu de cima** (`Header.js`): "NEXUFOOD" a seguir a "EXEMPLOS", a preto e a
  negrito, com a etiqueta vermelha "Novo" (EN "New"). No menu de telemóvel, o
  mesmo. Com mais um item, a lista do menu de telemóvel ficou a 6px entre itens
  em ecrãs até 500px de altura (eram 12px) e a 24px entre 501 e 600px.
- **Etiqueta A** (`Exemplos.js`): "Restaurantes", com "Novo", no fim do índice.
  Não salta para um bloco, leva à página. (Desde 07/12 é a primeira e salta
  para o bloco, 7.43.)
- **Bloco B:** o último da secção (desde 07/12 o primeiro, 7.43), com o título da página, "NexuFood, um produto
  Nexugal.", o botão "Conhecer a NexuFood" e o telemóvel com a capa do vídeo.
- Os textos estão em `exemplos.nexufood`, **fora de `exemplos.blocos`** de
  propósito: os blocos são também a lista de serviços do rodapé e os saltos do
  índice.

#### O formulário

Quem carrega em "Falar connosco" vai para `/contacto?assunto=nexufood` (EN
`/us/contact?assunto=nexufood`). O `ContactPage.js` não mostra nada de novo, e
envia a mensagem com **`[NexuFood]` no início**. É o que a folha grava na coluna
"Mensagem" e o que o email de aviso mostra no corpo. **O assunto do email não
muda** ("Novo contacto Nexugal: nome"): para o mudar era preciso mexer no script
da folha e implantá-lo outra vez (7.36), e o Rui estava a dormir.

#### O que o WhatsApp lê

A `/nexufood` e a `/us/nexufood` vêm já desenhadas (`PAGINAS` no
`pre-renderizar.js` e duas reescritas no `vercel.json`), com o seu título
("NexuFood, a app para restaurantes da Nexugal", EN "NexuFood, the restaurant app
by Nexugal"), a sua descrição e **a sua imagem de partilha**,
`images/nexufood-partilha-1.jpg`: o N vermelho e o nome, em branco, dentro do
quadrado central que o WhatsApp corta. JPEG de 2400 × 1260, como a da Nexugal,
porque o tipo e as medidas estão escritos uma vez só no `public/index.html`. No
`SEO.js`, a página é a `nexufood`. O `sitemap.xml` ganhou as duas páginas.

#### Testado

Em local, com um servidor que segue o `vercel.json` (`.claude/servidor-vercel.js`,
configuração `nexugal-vercel` do `launch.json`, porta 4180; fora do git) e o
Playwright, e depois no site publicado:

- `CI=true npm run build` e teste de contraste, 18 de 18.
- **Tamanhos:** 320, 375, 414, 768, 820, 1023, 1024, 1152, 1279, 1280, 1440 e
  1920px, em PT e EN, na página nova e na inicial: sem scroll para o lado, sem
  erros na consola, os textos dos pontos sem tocar no telemóvel. Menu de
  telemóvel aberto a 375×812, 320×568, 844×390, 740×360, 667×375 e 568×320: cabe
  em todos.
- **Caminhos:** o item do menu (no computador e no telemóvel), a etiqueta e o
  bloco levam à página, que abre no topo; a bandeira troca de língua na própria
  página, com o vídeo a continuar; o EXEMPLOS do menu, a partir da página nova,
  leva à secção da página inicial; "Falar connosco" abre o formulário.
- **Vídeo**, num telemóvel emulado (Chrome a fazer de iPhone, rede 4G lenta e
  processador 4 vezes mais lento): primeira imagem aos 1,6 s, fim do
  carregamento aos 3,8 s, vídeo pedido só depois disso e a correr aos 4,9 s, sem
  som. Com "menos movimento", o vídeo nem é pedido. **Não foi visto num iPhone
  verdadeiro.**
- **Envio de teste**, pelo formulário, a partir do botão da página: a linha
  chegou à folha "Contactos Nexugal" a 04/12 à 01h12, com o nome "TESTE Claude
  (apagar)" e a mensagem a começar por `[NexuFood]`. **O email não foi
  confirmado:** a caixa `geral@nexugal.com` está na Hostinger e o Claude não a
  abre. No site publicado, o pedido de arranque do formulário respondeu
  `{"ok":true}` em 2 s.
- **O resto do site:** as secções da página inicial, a FAQ, o contacto e a
  política de privacidade medidas peça a peça contra o site que estava
  publicado, a 375, 1024 e 1280px: 213 medidas iguais, e só o texto total da
  página inicial diferente (o que entrou). Auditoria de contraste de 7.5 sem
  falhas na página nova e na inicial, a 380, 1024, 1280 e 1920px, PT e EN.
- **No site publicado:** as duas páginas com o `#root` preenchido, o `lang`, o
  título e a imagem de cada uma, pedidas como WhatsApp e como Facebook; a imagem
  de partilha igual byte a byte à do repositório; o vídeo a responder `206` a um
  pedido do meio; o `/contacto` com o `#root` vazio e o `/sobre` com 308, como
  antes.

#### Fica por fazer

- **O Rui rever o inglês.**
- **Apagar a linha de teste** da folha (a de 04/12, "TESTE Claude (apagar)").
- **Confirmar que o email de aviso chegou** ao `geral@nexugal.com`.
- **Ver a pré-visualização no WhatsApp num telemóvel**, esperando que o cartão
  apareça antes de enviar (7.34). O Claude só confirmou o que o WhatsApp lê.
- **Ver o vídeo num iPhone verdadeiro.**
- Se o Rui quiser "NexuFood" também no **assunto** do email: mudar o `avisar`
  do `google-sheets-contactos.gs`, colar no Apps Script e implantar uma versão
  nova (7.36). **Preparado a 07/12 (7.43)**, ainda não está no `main`.
- Pedir ao Google, no Search Console, para indexar a `/nexufood`.

### 7.43 A faixa da NexuFood, "Restaurantes" primeiro e o preço com IVA (07/12/2026)

PR #39, junto ao `main` no `11424a5` e **publicado a 07/12** (secção 6).

**Como se chegou aqui.** O Rui pediu seis coisas e esboços em imagem antes de
aplicar: o assunto do email, "Restaurantes" primeiro, um "Novo" visível no
cabeçalho (três maneiras), voz e legendas no vídeo, os cinco pontos em dois
ecrãs com setas, e o preço com IVA. Os esboços ficaram no ramo
`rui/nexufood-dois-ecras` (`840040d`), que **não entra no site**. Depois de os
ver, o Rui escolheu só três coisas: "Do que mostraste, só quero isto. O resto
fica de fora". A voz e as legendas ficam de lado; o desenho da página da
NexuFood fica como está até haver as imagens do painel.

**O que mudou:**

- **Faixa preta no topo** (`Header.js`, opção C dos esboços), em todos os
  tamanhos: "Novo", "NexuFood, a app para restaurantes" e "Ver" (EN "New",
  "NexuFood, the restaurant app", "Discover"), toda ela uma ligação para a
  página da NexuFood. Textos em `nav.faixa`. Tem 36px (`h-9`) e vive dentro
  do cabeçalho fixo. **Fecha-se** (altura 0, fora do teclado) quando a página
  desce mais de 50px e com o menu de telemóvel aberto: o cabeçalho volta aos
  80px de sempre, e o `scroll-padding-top` e os `scroll-mt` das secções
  continuam certos. **Não aparece na própria página da NexuFood.** O hero
  ganhou os 36px por cima (`pt-[148px] lg:pt-[164px]`, eram `pt-28 lg:pt-32`).
- **"Restaurantes" primeiro** (`Exemplos.js`): a primeira etiqueta do índice,
  que agora salta para o bloco (`id="restaurantes"`), e o primeiro bloco. O
  bloco fica com o fundo neve e o telemóvel à esquerda, para os quatro blocos
  a seguir continuarem a alternar como estavam. O título do bloco passou a ser
  o da página (`nexufood.titulo`), com a segunda frase sem se partir ao meio
  ("faça-os" partia no hífen); saiu o `exemplos.nexufood.titulo`.
- **Preço:** "A partir de 19,95 € + IVA/mês" (EN "From €19.95 + VAT/month"), em
  `nexufood.preco.depois` e nas duas descrições do `SEO.js`.

**Armadilhas:**

- **A faixa ocupa o topo do hero.** Uma página nova com este cabeçalho tem de
  deixar 116px por cima do conteúdo (80 do cabeçalho e 36 da faixa), ou
  esconder a faixa nela, como faz a da NexuFood.
- A faixa só fecha com o evento de scroll; o `Header.js` chama a mesma conta
  uma vez ao montar, para quem chega a meio da página.

**Testado** com o build de produção, num servidor que segue o `vercel.json`,
a 320, 375, 820, 1024 e 1440px, em PT e EN: faixa com 36px e a caber (também a
320), o título do hero abaixo do cabeçalho, a faixa a fechar ao descer e com o
menu aberto, o clique a levar à NexuFood (sem faixa lá), a etiqueta e o bloco
em primeiro, o preço novo, sem scroll para o lado e sem erros na consola.
Teste de contraste 18 de 18; auditoria de 7.5 sem falhas em `/`, `/us`,
`/nexufood` e `/us/nexufood` a 375 e 1440px. **No site publicado**, nos quatro
tamanhos e nas duas línguas: a faixa, o clique, a etiqueta, o preço e nenhum
erro na consola; o `/contacto` e o `/sobre` (308) como antes.

**O que ficou preparado e não está no `main`** (no ramo
`rui/nexufood-dois-ecras`):

- **O assunto do email com "[NexuFood]"**: o `google-sheets-contactos.gs`
  completo foi entregue ao Rui (`Downloads\nexufood-site\script-da-folha-assunto-nexufood.txt`)
  para colar no Apps Script. Funciona com o site atual. Quando ele o colar, a
  cópia do repositório deve passar a ser essa.
- **A página em dois ecrãs** (cliente e estabelecimento), com setas para o
  sítio exato de cada ponto, legendas e altifalante. Os sítios das setas são
  provisórios e o ecrã do estabelecimento é um lugar reservado.
- **Voz:** não há voz de homem em português de Portugal neste computador nem
  chave configurada. Opções dadas ao Rui: ElevenLabs (plano Starter, cerca de
  6 dólares por mês, uso comercial) ou Azure Speech (voz "Duarte", grátis para
  este volume). Três textos escritos, nenhum escolhido. A chave, quando houver,
  vai para uma variável de ambiente do Windows, nunca para o chat.

### 7.44 A frase "Estamos na zona Norte" sai do site (07/12/2026)

Ramo `rui/tirar-frase-norte`, PR #41, **publicado a 07/12** (secção 6). Pedido do Rui: tirar só a frase "Estamos na zona
Norte de Portugal e trabalhamos com empresas de todo o país e também do
estrangeiro." (EN "We are based in the north of Portugal and work with businesses
across the country and abroad."), e deixar o resto como está.

- **"O nosso percurso":** o primeiro parágrafo acaba agora em "...que deviam
  estar no crescimento."
- **FAQ:** a pergunta "Onde trabalham?" (EN "Where do you work?") saiu toda,
  porque a resposta era só esta frase. A FAQ volta a ter sete perguntas.
- **Ficou, por não ser a frase:** o `areaServed` (Portugal e `Worldwide`) dos
  dados para o Google, no `SEO.js`, e o rodapé com "Braga, Portugal".

**Verificado:** `CI=true npm run build` passa; no HTML já desenhado de `/`, `/us`,
`/faq` e `/us/faq` a frase não aparece e a FAQ tem sete perguntas nos dados para
o Google; no browser, sem erros na consola e sem scroll para o lado. No site
publicado, a frase e a pergunta não aparecem no HTML de `/`, `/us`, `/faq` e
`/us/faq` nem no JavaScript servido.

### 7.45 O número de telemóvel sai do site (13/12/2026)

PR #43, junto ao `main` no `064020c` e **publicado a 13/12** (secção 6). Pedido
do Rui: o número de telemóvel dele deixa de estar no site.

- **Onde estava:** no rodapé (`footer.contact.phone`, PT e EN, mostrado no
  `Footer.js` com um link `tel:`) e no `telephone` dos dados para o Google
  (`SEO.js`, na `Organization` e no `ProfessionalService`). Procurado em todo o
  repositório, com e sem espaços e com e sem +351: não estava em mais sítio
  nenhum (nem no `public/index.html`, nem no backend).
- **Como ficou:** o "Contacto" do rodapé tem o email e a morada. Os dados para o
  Google ficam só com o email. **Não voltar a pôr um telefone no site sem o Rui
  pedir.**
- **Continua no histórico do git**, que é público. Tirá-lo de lá obrigava a
  reescrever o histórico do repositório do Henrique; não se fez.
- **Fora do site:** o Rui tirou o número do LinkedIn (página da empresa e perfil
  dele). No Perfil da Empresa no Google o número foi apagado a 13/12, mas ficou
  "Pendente", à espera da revisão do Google, com um aviso de que a revisão está
  a demorar. Se não sair em alguns dias, é pelo botão de contactar o suporte
  que lá aparece.

**Verificado no site publicado:** o código-fonte de `/`, `/us`, `/nexufood`,
`/us/nexufood`, `/faq` e `/contacto` e o JavaScript servido (`064020c`) sem o
número, sem `tel:` e sem `telephone`; o rodapé de `/us` com o email e a morada.

### 7.46 O Sobre outra vez em página própria, a cibersegurança fora, e "Opções como:" (16/12/2026)

PR #46, junto ao `main` no `b4c8c05` e **publicado a 16/12** (secção 6). Pedido do
Rui, com o texto do Sobre escrito por ele, aprovado na pré-visualização.

**Decisão que muda: o Sobre volta a ser uma página à parte.** Substitui a de
02/10/2026 (7.18), que o tinha posto na página inicial.

#### A página do Sobre (`pages/SobrePage.js`, `/sobre` e `/us/about`)

- O texto português é o do Rui, palavra por palavra, em `about.paragrafos` no
  `translations.js`. O inglês foi escrito pelo Claude e aprovado pelo Rui. O
  título é "O nosso percurso" (EN "Our journey") e a etiqueta "Quem somos".
- Saiu o texto antigo ("Desde 2025", "mais de 20 clientes") e o "Ler mais" do
  telemóvel. O texto novo diz "Começámos em 2026" e "o nosso foco são os
  restaurantes". Sem destaques a azul: o Rui não os pediu neste texto.
- Tem o menu de cima e o rodapé do site, como a NexuFood, e a bandeira fica na
  própria página (`PARES`, no `LanguageContext.js`).
- O SOBRE do menu e o "Sobre" do rodapé levam à página, sempre com `Link`.
- Vem já desenhada no HTML (`PAGINAS` do `pre-renderizar.js` e `vercel.json`).
  No `SEO.js` é a `about`: título "Sobre, Nexugal | O nosso percurso", e a
  descrição é o primeiro parágrafo da página, lido do `translations.js`. O
  `sitemap.xml` ganhou as duas páginas (são doze).
- **Saíram os redirecionamentos** de `/sobre` e `/us/about`, no `vercel.json` e
  no `App.js`. Agora é ao contrário: quem chega a `/#sobre` ou `/us#sobre` vai
  para a página (`hooks/useSobreAntigo.js`).

#### "Como trabalhamos" sozinho

A secção ocupa a largura toda e tem o id `processo` (o id `sobre` deixou de
existir). A partir de 1024px os quatro passos ficam lado a lado, com a linha
deitada a ligar os círculos; abaixo disso ficam ao alto, como estavam. O título
passou ao tamanho dos outros títulos de secção (48px no computador, eram 36).

#### A cibersegurança saiu do site

Decisão do Rui. Saiu da resposta da FAQ sobre os serviços (PT e EN), do
`serviceType` e da lista de serviços do `SEO.js` (são cinco, com as posições
renumeradas) e das palavras-chave do `index.html`. **Não voltar a pô-la.** Os
outros serviços ficaram como estavam.

#### A página da NexuFood

- "Opções como:" (EN "Options such as:"), em `nexufood.opcoes`, por cima dos
  cinco pontos: abaixo de 1024px logo acima da lista, a partir daí ao centro das
  duas colunas, por cima do telemóvel.
- "Contactar os clientes" diz "fidelizações e ofertas promocionais" (EN "loyalty
  and promotional offers"); era "registo para descontos".
- "Cada restaurante com o seu visual" perdeu o ponto final, nas duas línguas.

#### Verificado em local

Num servidor que segue o `vercel.json`, a 375, 1024 e 1440px, em PT e EN, na
página inicial, no Sobre, na NexuFood e na FAQ: sem scroll para o lado e sem
erros na consola; auditoria de contraste de 7.5 sem falhas nas três primeiras.
`CI=true npm run build` e teste de contraste, 18 de 18. `/#sobre`, `/us#sobre`,
`/#sobre?fbclid=1` e `/?a=1#sobre` acabam na página certa. **O browser com o 308
antigo guardado foi simulado** (o `/sobre` a responder sempre com o
redirecionamento para `/#sobre`): chega à página com um só pedido, sem ciclo,
também ao recarregar.

**Verificado no site publicado:** as oito páginas desenhadas chegam com o texto,
o título e o canonical certos, o `/sobre` e o `/us/about` respondem 200 (já não
308), o `/#sobre` e o `/us#sobre` levam à página, o menu e o rodapé também; sem
"cibersegurança" no HTML nem no JavaScript; sem scroll para o lado a 375, 1024 e
1440px e sem erros na consola.

**O Rui confirmou:** o ano é mesmo 2026, e o resto do site (página inicial e FAQ,
que falam de empresas de qualquer setor) fica como está por agora, porque vem aí
uma página inicial nova.

**Por fazer:** pedir ao Google, no Search Console, para reler o
`sitemap.xml` e indexar a `/sobre`.

### 7.47 A parte inicial da NexuFood no telemóvel fica como está (16/12/2026)

O Rui pediu outro exemplo de desenho para a parte inicial da página da NexuFood
no telemóvel (até 767px), viu-o ao lado do atual e **escolheu o atual**. Não
voltar a propor o outro sem ele pedir: era um bloco preto com o título à
esquerda, o preço e o botão logo por baixo, o telemóvel metade sobre o preto e
metade sobre o branco, e os cinco pontos em duas colunas.

Nunca esteve no `main` nem no site, e o ramo dele
(`rui/nexufood-inicio-telemovel`) foi apagado no mesmo dia, a pedido do Rui.

### 7.48 A página inicial nova, com os restaurantes em primeiro plano (17/12/2026)

PR #48, junto ao `main` no `c71722a` e **publicado a 17/12, às 00h22** (secção
6). Pedido do Rui de 16/12/2026, no
`PROMPT-pagina-inicial.md` do `nexugal-pagina-inicial-v3.zip` (na pasta dele,
`C:\Users\ruipe\Desktop\Nexugal\Nexufood`). O topo foi escolhido por ele, num
esboço; o desenho do resto da página é proposta do Claude. O Rui autorizou juntar
e publicar enquanto dormia, com uma lista de condições. **Fica no ar tal como
está até ele escolher um dos designs novos de 19/12 (7.49 e 7.50).**

#### As decisões do Rui (substituem as de 7.1, 7.3, 7.28 e 7.43)

- **O foco da Nexugal passa a ser a restauração, com a NexuFood.** Quem abre a
  página percebe as duas coisas no topo: automação de processos para empresas, e
  o foco nos restaurantes.
- **Fotografias em vez de desenhos.** Na página inicial não há ilustrações,
  esquemas, ícones grandes nem maquetas desenhadas em código: só as fotografias
  que ele mandar e as capturas da app.
- **Saíram da página:** o vídeo, o esquema do topo e a mancha azul, os quatro
  desenhos dos exemplos, a faixa preta, a etiqueta "Novo" e o HOME do menu.
- Os blocos separam-se só pelo fundo, em cores muito leves, sem linhas nem
  sombras. Nenhuma cor nova.
- **Não inventar clientes, opiniões, números nem funcionalidades.** Ainda não há
  restaurantes clientes.
- O botão flutuante não pode tapar o telemóvel de uma fotografia.
- A página da NexuFood não se tocou: lá mudaram só o menu e o rodapé, que são os
  mesmos.

#### A página, por ordem

| Bloco | Ficheiro | Fundo | Id |
|---|---|---|---|
| Topo | `Topo.js` | branco | `home` |
| Restaurantes | `Restaurantes.js` | `nf-creme` a 45% | `restaurantes` |
| Outros serviços | `OutrosServicos.js` | branco | `outros-servicos` |
| Integrações | `Integracoes.js` | `azul-claro` a 10% | |
| Como trabalhamos | `Process.js` | branco | `processo` |
| Perguntas frequentes | `PerguntasFrequentes.js` | `neve` | `faq` |
| Convite final | `CallToAction.js` | branco | `contacto-final` |
| Rodapé | `Footer.js` | `neve` | |

- **Menu:** NEXUFOOD, OUTROS SERVIÇOS, SOBRE, FAQ, botão "Contactar" e bandeira,
  sempre sobre branco sólido e com 80px. No telemóvel e no rodapé, a mesma ordem.
- **O FAQ do menu leva à secção (`#faq`); o do rodapé leva à página `/faq`.** A
  página é a única com os dados da FAQ para o Google, e sem essa ligação ninguém
  lá chegava. As perguntas são as mesmas, do mesmo sítio (`faq.items`).
- **Textos novos:** `topo`, `flutuante`, `exemplos.tituloOutros` e os textos
  alternativos das fotografias (`fotografia`). Os do topo são **provisórios**
  (do Rui). O resto é o que já havia, sem mudar uma palavra.
- **Saíram por não estarem na lista do Rui:** o título "Isto é o que fazemos, em
  concreto", o índice "Saltar para" e o convite "Tem tarefas que se repetem...".
- `/#exemplos` continua a funcionar, para ligações antigas.
- **O título do topo já não se escreve letra a letra.**
- O botão flutuante só aparece entre os outros serviços e as perguntas
  frequentes, e ficou mais pequeno no computador.
- **O contacto e a FAQ passaram a abrir no topo.** Quem lá ia a partir de baixo
  caía a meio da página; já acontecia antes.

#### O topo e as fotografias

- O tamanho e o desvanecer da fotografia do topo são CSS (`.topo`, no
  `index.css`, com as contas explicadas). A máscara é a que o Rui pediu. Na
  imagem não há nada gravado.
- Num ecrã de 1440 a fotografia é como no esboço. Entre 1024 e 1439px a caixa
  dela encolhe pela esquerda, para o texto ficar sobre branco e a mão e o
  telemóvel na parte opaca. Até 1023px, o texto primeiro e a fotografia por
  baixo.
- Os ficheiros estão em `public/images/inicio/`, em WebP e em três larguras. Até
  479px, o topo e os restaurantes usam um recorte ao alto (`-tlm-`).
- A da esplanada foi recortada, sem o lado esquerdo: o original desvanece para
  branco desse lado, porque nasceu para ter texto por cima.
- **São provisórias.** As definitivas chegam depois de o Rui aprovar, e entram
  com nomes novos (7.4). Com outro enquadramento, refazer as contas do `.topo`.

#### Sem uso, à espera do OK do Rui para se apagarem

`Hero.js`, `EsquemaIntegracoes.js`, `Exemplos.js`, `VisuaisExemplos.js`,
`VideoNexugal.js` e `useTypewriter.js`. No `translations.js`, os blocos `hero` e
`video` e, em `exemplos`, o `rotulo`, o `titulo`, o `indiceTitulo`, o `fecho` e,
em cada bloco, o `visual` e a `arte`. Em `public/`, os `video/nexugal-video*`
(quase 16 MB), o `video/pausa-nexugal.svg` e o `images/nexugal-n-132.png`.
**Ficam**, porque ainda servem: o `indice` de cada bloco (é a lista de serviços
do rodapé) e o `video/nexufood-prato.mp4` (página da NexuFood).

#### Verificado em local

- `CI=true npm run build`, e teste de contraste com 36 de 36 (17 pares novos).
- 23 tamanhos, de 320 a 2560px, em PT e EN: sem scroll para o lado, os telemóveis
  das duas fotografias inteiros, o menu numa linha. O contraste do texto do topo
  mediu-se sobre a fotografia já esbatida: o mais justo é 4,81 (mínimo 4,5).
- A página vista inteira a 375, 768, 1024, 1440 e 1920px, em PT e EN.
- Um percurso de visitante em PT e EN, com 180 verificações e a consola limpa:
  menu, rodapé, bandeira, botões, âncoras, perguntas, botão flutuante, aviso de
  cookies, formulário (com o envio simulado, sem mensagens reais) e as páginas
  NexuFood, Sobre e FAQ.
- Auditoria de contraste de 7.5 nas doze páginas e em cinco larguras: zero
  falhas.
- O que o Google e o WhatsApp leem (título, descrição, dados) ficou igual ao
  publicado, nas oito páginas desenhadas.

#### Verificado no site publicado

- O mesmo percurso de visitante (180 de 180, com o envio do formulário preso no
  teste), os mesmos 23 tamanhos e a mesma auditoria de contraste, em
  www.nexugal.com: zero falhas. As treze páginas respondem 200, e as 24
  fotografias são iguais byte a byte às do repositório.
- **Velocidade**, num telemóvel simulado em 4G lenta com o processador 4 vezes
  mais lento: página composta aos 1,0 s, carregada aos 2,0 s, 319 KB. O que a
  marca como composta é a fotografia do topo, que é pedida logo.

#### Dúvidas e sugestões deixadas ao Rui

- O título, a descrição e a imagem que o Google e o WhatsApp mostram ainda não
  falam de restaurantes. As respostas da FAQ também não.
- No computador, o botão flutuante repete o "Contactar" do menu, que está sempre
  à vista: podia ficar só no telemóvel.
- A app das fotografias está em português também em `/us`.
- A página do Sobre ficou com 36px de branco a mais em cima, que eram da faixa
  preta. Não se mexeu, por não estar no pedido.

**O que isto torna velho:** em 7.1, o hero, o botão flutuante e a secção de
exemplos; o vídeo de 7.28; as entradas da NexuFood na página inicial de 7.42; a
faixa preta de 7.43 (uma página com este cabeçalho volta a precisar de 80px em
cima, e não de 116); e a linha do tempo do "Como trabalhamos" de 7.18 e 7.46.

### 7.49 Quatro designs da página inicial, para o Rui escolher (19/12/2026)

Ramo `rui/quatro-designs`, feito a partir do `main` no `2811ba5`. **Nada disto se
junta ao `main` nem se publica sem o OK expresso do Rui.** A página publicada a
17/12 (7.48) fica no ar até ele escolher.

#### As decisões do Rui

- **Botão flutuante só onde o "Contactar" do menu não está à vista**: até
  1023px, que é onde há menu de telemóvel.
- **O FAQ do menu abre a página `/faq`** (EN `/us/faq`), como já fazia o do
  rodapé. **A secção "Dúvidas Frequentes" sai da página inicial.**
- **Volta a frase "Tem tarefas que se repetem todas as semanas..."** com o botão
  "Entre em contacto", logo a seguir aos outros serviços. O título "Isto é o que
  fazemos, em concreto" e os atalhos "Saltar para" ficam de fora.
- **A fotografia da esplanada sai**, porque repete o telemóvel do topo. Os
  ficheiros dela não se apagam.
- **O bloco dos restaurantes tem duas versões:** "Vídeo e estilos" (o telemóvel
  com o vídeo do prato e 2 ou 3 ecrãs dos estilos de menu) e "Sem imagem" (só o
  rótulo, o título, a frase e o botão).
- **Quatro designs, do topo ao rodapé, inspirados no menudigital.pt.** O topo, o
  menu e o rodapé são iguais nos quatro. Só design: os textos são os que já
  havia. Nada de legendas, ícones, selos ou imagens novas, nem do rosa, do
  laranja e da letra com serifas deles. Números de ordem só se o design os pedir.
- **As sombras leves passam a ser permitidas.**

#### O que está feito

- **As páginas:** `/design-1` a `/design-4` e `/us/design-1` a `/us/design-4`,
  com `noindex` na página e no `vercel.json`, e fora do `sitemap.xml`.
- **A barra de teste**, fixa no fundo, troca a versão do bloco dos restaurantes e
  leva ao bloco. A versão fica no endereço (`?restaurantes=sem-imagem`), e a
  bandeira mantém o design e a versão. A barra está só em português.
- **`src/designs/`:** `PaginaDeTeste.js` (a casca e a barra), `pecas.js` (o que os
  quatro partilham) e um ficheiro por design:

| Design | No computador | No telemóvel |
|---|---|---|
| 1, cartões | fotografia em cima e número, dois por linha | filas que se arrastam com o dedo, com o cartão seguinte a espreitar |
| 2, blocos alternados | fotografia grande e o texto em caixinhas brancas, a trocar de lado | a fotografia encosta a uma margem do ecrã, ora à esquerda ora à direita, e a caixinha sobe para cima dela |
| 3, mosaico | fotografias de tamanhos diferentes, ligadas às caixas pelo número | o mosaico é o menu: toca-se numa fotografia e abre o texto dela. Os passos funcionam igual, com os números |
| 4, meio a meio | cartões divididos, dois por linha, em xadrez | o título de um lado e a fotografia do outro, com o texto por baixo |

- **A página inicial (`/`) do ramo não mudou**, fora o menu e o botão flutuante:
  a frase que volta e a saída da FAQ estão só nos designs.

#### Armadilhas

- **No design 3, no telemóvel, três dos quatro textos estão fechados.** As
  ligações do rodapé (`#exemplo-stock`) abrem o texto certo, com um efeito no
  `OutrosServicos` dele. Continuam todos no HTML.
- **`overflow-x-clip`, e não `hidden`**, no invólucro da página: com `hidden`, o
  título que fica preso ao descer (design 2) deixa de prender.
- **`--barra-de-teste`** é a altura da barra. O aviso de cookies e o botão
  flutuante somam-na ao fundo, com 0 por omissão nas outras páginas.
- **`Texto`** (em `pecas.js`) não deixa partir no hífen as palavras como
  "conte-nos". Passar por ele qualquer frase nova.

#### O que o Rui respondeu

Viu os quatro e pediu uma mistura do 4 e do 2, com seis títulos em teste, e
aprovou as quatro perguntas da FAQ: está tudo em 7.50. **O que falta escolher
está lá.** O PR é o #50, em rascunho.

#### Quando ele escolher

1. O design escolhido passa para o `Layout` do `App.js`, no lugar de
   `Restaurantes`, `OutrosServicos`, `Integracoes`, `Process`,
   `PerguntasFrequentes` e `CallToAction`, só com a versão escolhida dos
   restaurantes.
2. Saem os outros três, a `PaginaDeTeste.js`, as rotas, os endereços do
   `useAncora.js` e do `LanguageContext.js`, os cabeçalhos do `vercel.json` e a
   `--barra-de-teste`.
3. O `/#faq` deixa de ter secção na página inicial: levar quem lá chegue à `/faq`,
   como o `useSobreAntigo.js` faz com o `/#sobre`.
4. A `/` é desenhada em Node no build: refazer o teste de hidratação (7.32).
5. Perguntar-lhe se os componentes antigos se apagam.

#### Verificado em local

- `CI=true npm run build` com `Compiled successfully.` e teste de contraste, 49 de
  49 (13 pares novos).
- Os quatro designs, em PT e EN e com as duas versões, em 18 larguras de 320 a
  2560px (as cinco pedidas incluídas): sem scroll para o lado, nenhum texto cortado,
  sobreposto ou fora da caixa, telemóveis inteiros, fotografias carregadas e consola
  limpa. Auditoria de contraste de 7.5 sem falhas: o mais justo é o "andar sozinho"
  sobre o neve (3,07, para um mínimo de 3).
- Um percurso em cada um, no computador e no telemóvel: menu, rodapé, âncoras,
  bandeira, barra, botões, aviso de cookies acima da barra, botão flutuante sem
  tapar os telemóveis, vídeo a tocar sem som, e os seletores do design 3.
- `/`, `/us`, `/nexufood`, `/us/nexufood` e `/faq` medidas peça a peça contra o site
  publicado, a 375, 768 e 1440px: iguais.

### 7.50 A mistura dos designs 4 e 2, em três exemplos, e os seis títulos (19/12/2026)

Mesmo ramo (`rui/quatro-designs`) e mesmo PR (#50, em rascunho). **Nada disto se
junta ao `main` nem se publica sem o OK expresso do Rui.**

#### As decisões do Rui

- **A página nova, por ordem:** o topo (só muda o título), os restaurantes do
  design 4, os outros serviços do design 2, o cartão da frase "Tem tarefas que se
  repetem..." do design 2, o "Como trabalhamos" e o convite final do design 4, e o
  rodapé. No telemóvel, cada parte segue o design de onde vem.
- **A tira "Fazemos integrações com" sai.** A secção das perguntas também não
  entra, e o FAQ do menu e do rodapé abre a `/faq`.
- **Três exemplos, que só mudam no bloco dos restaurantes**, no que está ao lado
  do vídeo: 1, os estilos Programa e Créditos; 2, outras partes da app; 3, sem
  imagem.
- **O título "O nosso foco: restaurantes." sai.** Há seis em teste, escritos por
  ele, com a parte a vermelho marcada. A frase por baixo fica igual.
- **As perguntas da NexuFood na `/faq` são sete**, as quatro de 7.49 e mais três
  dele: chamar o empregado, abrir o menu e as línguas.
- **A descrição para o Google e o WhatsApp não se aplica ainda.** Propõe-se outra
  vez depois de ele escolher o título, de acordo com ele.

#### O que está feito

- **As páginas:** `/exemplo-1` a `/exemplo-3` e `/us/exemplo-1` a
  `/us/exemplo-3`, com `noindex` na página e no `vercel.json` e fora do sitemap.
  Os `/design-1` a `/design-4` continuam a abrir.
- **`designs/Mistura.js`** só junta as peças dos designs 2 e 4, sem as copiar: uma
  mudança num deles muda também a mistura.
- **A barra de teste** destas páginas tem os seis títulos. O escolhido fica no
  endereço (`?titulo=3`), e a bandeira mantém-no.
- **Os títulos** estão em `topo.titulos` no `translations.js`, com a parte a
  vermelho entre `[ ]`. O `\u00A0` é um espaço que não deixa partir a linha ali
  ("enche mesas" fica junto). O `Topo.js` recebe-os na propriedade `titulo`; sem
  ela, mostra o título de sempre.
- **As sete perguntas** estão no fim de `faq.items`, PT e EN, pela ordem de quem
  conhece a app: o que é, como se abre, línguas, visual, empregado, cozinha e
  preço. Os destaques a azul foram escolha do Claude.

| | Português | Inglês (do Claude, por rever) |
|---|---|---|
| 1 | Mais clientes [à mesa]. Menos papelada no escritório. | More guests [at the table]. Less paperwork in the office. |
| 2 | Do [menu] à fatura, tudo a trabalhar por si. | From [menu] to invoice, it all works for you. |
| 3 | [Clientes que voltam]. Trabalho que se faz sozinho. | [Customers who come back]. Work that does itself. |
| 4 | Tecnologia que [enche mesas] e esvazia secretárias. | Technology that [fills tables] and clears desks. |
| 5 | O seu [restaurante] cheio. O resto, tratamos nós. | Your [restaurant], full. We take care of the rest. |
| 6 | Feito para [restaurantes]. Pronto para qualquer empresa. | Made for [restaurants]. Ready for any business. |

#### Os ecrãs do exemplo 2

- **Vêm da demo publicada da NexuFood**, com os dados da Tasca Nexu. O endereço
  está no Plano-NexuFood do Rui, e não se escreve aqui, porque este repositório é
  público. Outro estilo: `?estilo=programa`, `creditos` ou `mosaico`; sem nada, é
  o Cartaz.
- `images/nexufood/app-empregado-420.webp` é o "Chamar empregado", no estilo
  Programa, e `app-pedido-420.webp` o "Pedido", no estilo Créditos, com o polvo do
  vídeo. Capturas a 390 × 844 e 3x, só reduzidas para 420px, como as dos estilos.
- **Porquê esses estilos:** no Cartaz, o do vídeo, a folha é preta, e em pequeno,
  sobre o painel preto, não se lia nada.
- **O registo ficou de fora:** a demo mostra lá uma caixa a dizer "Demonstração".
- **A demo é partilhada por todos:** o que se pede ou chama numa mesa aparece a
  quem a estiver a mostrar. As capturas foram feitas sem carregar em enviar, e com
  tudo o que não fosse leitura bloqueado.

#### À espera do Rui

Pré-visualização (pede a sessão da Vercel): `https://nexusgal-laddingpage-1ohz75agw-nexugal.vercel.app/exemplo-1`.

- Qual dos três exemplos, e qual dos seis títulos.
- Rever o inglês dos títulos e das perguntas novas.

**Quando ele escolher**, valem os passos de 7.49, e mais: o título escolhido passa
para `topo.titulo` (com as frases e o vermelho entre `[ ]`), saem o `topo.segunda`,
o `topo.foco` e o `topo.titulos`, e as imagens que o exemplo escolhido não usar. E
propor-lhe a descrição nova para o Google.

#### Verificado em local

- `CI=true npm run build` com `Compiled successfully.` e teste de contraste, 49 de
  49.
- Os três exemplos com os seis títulos, em PT e EN e em 13 larguras de 320 a
  2560px (as cinco pedidas incluídas): 468 combinações sem nada cortado,
  sobreposto ou a sair do ecrã, telemóveis inteiros e consola limpa. Só a 320px,
  nos títulos 5 e 6 em português, a barra de teste tapa 18px do botão do topo
  antes de se descer; sem a barra, cabe.
- O contraste do título sobre a fotografia esbatida, medido ponto a ponto: o mais
  justo é o "restaurante" do título 5, com 3,75 (mínimo 3).
- Um percurso em cada um, no computador e no telemóvel, e as 14 perguntas da
  `/faq` abertas uma a uma a 320, 375 e 1440px: 273 verificações, zero falhas.
- Os quatro designs continuam a funcionar como em 7.49, e a `/` mantém o título
  atual.
