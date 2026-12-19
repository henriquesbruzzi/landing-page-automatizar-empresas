import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import { useAncoraAoChegar } from './hooks/useAncoraAoChegar';
import { useSobreAntigo } from './hooks/useSobreAntigo';
import SEO from './components/SEO';
import Header from './components/Header';
import Topo from './components/Topo';
import Restaurantes from './components/Restaurantes';
import OutrosServicos from './components/OutrosServicos';
import Integracoes from './components/Integracoes';
import Process from './components/Process';
import PerguntasFrequentes from './components/PerguntasFrequentes';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import ContactPage from './components/ContactPage';
import FAQPage from './components/FAQPage';
import CookieBanner from './components/CookieBanner';
import BotaoContactoFlutuante from './components/BotaoContactoFlutuante';
import NexuFoodPage from './pages/NexuFoodPage';
import SobrePage from './pages/SobrePage';

// Páginas que quase nenhum visitante abre vêm num ficheiro à parte, que só
// descarrega quando alguém as pede. Até 21/09/2026 iam no ficheiro principal, e
// quem abria a página inicial descarregava também a administração (11% do
// código). O resto do site continua no ficheiro principal, para abrir de imediato.
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'));
const AdminLeadsPage = lazy(() => import('./pages/AdminLeadsPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));

// Os quatro designs da página inicial, de 19/12/2026, para o Rui escolher um:
// /design-1 a /design-4 e /us/design-1 a /us/design-4. Saem todos quando o
// escolhido passar para a página inicial (Layout, mais abaixo).
const PaginaDeTeste = lazy(() => import('./designs/PaginaDeTeste'));
const DESIGNS = [1, 2, 3, 4];
// E os três exemplos da mistura que ele pediu a seguir (designs/Mistura.js):
// /exemplo-1 a /exemplo-3 e /us/exemplo-1 a /us/exemplo-3.
const EXEMPLOS = [1, 2, 3];

// Enquanto o ficheiro da página chega, fica o branco da página.
function APedido({ children }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}

// A autenticação é gerida pelo cookie HttpOnly no servidor.
// O AdminLeadsPage redireciona automaticamente para login em caso de 401.
function RequireAdminAuth({ children }) {
  return children;
}

function Layout({ lang }) {
  // Quem chega com uma secção no endereço (/#faq) cai nela
  useAncoraAoChegar();
  // O /#sobre já não é uma secção: leva à página do Sobre
  useSobreAntigo(lang);

  return (
    <>
      <SEO lang={lang} page="home" />
      <div className="relative bg-white overflow-hidden">
        <Header />
        {/* A página inicial de 16/12/2026: os restaurantes em primeiro plano, e
            fotografias em vez de desenhos. Os blocos separam-se só pelo fundo,
            e dois seguidos nunca têm o mesmo. Os componentes da página antiga
            (Hero, Exemplos, VisuaisExemplos, EsquemaIntegracoes e
            VideoNexugal) ficaram na pasta, sem uso, até o Rui aprovar esta. */}
        <main>
          <Topo />
          {/* O id é só para as ligações antigas a /#exemplos */}
          <div id="exemplos">
            <Restaurantes />
            <OutrosServicos />
          </div>
          <Integracoes />
          <Process />
          <PerguntasFrequentes />
          <CallToAction />
        </main>
        <Footer />
        <CookieBanner />
        <BotaoContactoFlutuante />
      </div>
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Routes>
        {/* PT — Página principal */}
        <Route
          path="/"
          element={
            <Layout lang="pt" />
          }
        />
        {/* PT — Formulário de contacto */}
        <Route
          path="/contacto"
          element={
            <>
              <SEO lang="pt" page="contact" />
              <ContactPage />
            </>
          }
        />

        {/* PT — FAQ */}
        <Route
          path="/faq"
          element={
            <>
              <SEO lang="pt" page="faq" />
              <FAQPage />
            </>
          }
        />

        {/* EN — Página principal */}
        <Route
          path="/us"
          element={
            <Layout lang="en" />
          }
        />
        {/* EN — Contact form */}
        <Route
          path="/us/contact"
          element={
            <>
              <SEO lang="en" page="contact" />
              <ContactPage />
            </>
          }
        />
        {/* EN — FAQ */}
        <Route
          path="/us/faq"
          element={
            <>
              <SEO lang="en" page="faq" />
              <FAQPage />
            </>
          }
        />

        {/* NexuFood, a app para restaurantes. No ficheiro principal, e não à
            parte como a política de privacidade: vem já desenhada no HTML
            (scripts/pre-renderizar.js), e o React tem de a ter à mão para a
            aproveitar. */}
        <Route
          path="/nexufood"
          element={
            <>
              <SEO lang="pt" page="nexufood" />
              <NexuFoodPage />
            </>
          }
        />
        <Route
          path="/us/nexufood"
          element={
            <>
              <SEO lang="en" page="nexufood" />
              <NexuFoodPage />
            </>
          }
        />

        {/* Sobre. Também vem já desenhada no HTML, e por isso também vai no
            ficheiro principal. */}
        <Route
          path="/sobre"
          element={
            <>
              <SEO lang="pt" page="about" />
              <SobrePage />
            </>
          }
        />
        <Route
          path="/us/about"
          element={
            <>
              <SEO lang="en" page="about" />
              <SobrePage />
            </>
          }
        />

        {/* Páginas de teste dos designs */}
        {DESIGNS.flatMap((numero) =>
          ['/design-', '/us/design-'].map((base) => (
            <Route
              key={base + numero}
              path={base + numero}
              element={
                <APedido>
                  <PaginaDeTeste numero={numero} />
                </APedido>
              }
            />
          ))
        )}
        {EXEMPLOS.flatMap((numero) =>
          ['/exemplo-', '/us/exemplo-'].map((base) => (
            <Route
              key={base + numero}
              path={base + numero}
              element={
                <APedido>
                  <PaginaDeTeste exemplo={numero} />
                </APedido>
              }
            />
          ))
        )}

        {/* Admin — Login */}
        <Route
          path="/admin/login"
          element={
            <APedido>
              <AdminLoginPage />
            </APedido>
          }
        />

        {/* Admin — Leads (restrito) */}
        <Route
          path="/admin/leads"
          element={
            <RequireAdminAuth>
              <APedido>
                <AdminLeadsPage />
              </APedido>
            </RequireAdminAuth>
          }
        />

        {/* PT — Política de Privacidade */}
        <Route
          path="/privacidade"
          element={
            <>
              <SEO lang="pt" page="privacy" />
              <APedido>
                <PrivacyPolicyPage />
              </APedido>
            </>
          }
        />

        {/* EN — Privacy Policy */}
        <Route
          path="/us/privacy"
          element={
            <>
              <SEO lang="en" page="privacy" />
              <APedido>
                <PrivacyPolicyPage />
              </APedido>
            </>
          }
        />
      </Routes>
    </LanguageProvider>
  );
}

export default App;
