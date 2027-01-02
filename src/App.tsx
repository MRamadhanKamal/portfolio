import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import rawData from '../data/portfolio.json';
import type { PortfolioData } from './types/portfolio';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { uiCopy } from './utils/i18n';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomePage } from './pages/HomePage';

const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage }))
);

const portfolioData = rawData as unknown as PortfolioData;

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      let targetId = hash.slice(1);
      try {
        targetId = decodeURIComponent(targetId);
      } catch {
        return;
      }
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'auto' });
        }
      });
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang];

  useEffect(() => {
    document.title = `${copy.pageNotFoundTitle} — ${portfolioData.profile.shortName}`;
  }, [copy.pageNotFoundTitle]);

  return (
    <main id="main-content" className="container not-found">
      <h1>{copy.pageNotFoundTitle}</h1>
      <p>{copy.pageNotFoundDesc}</p>
      <Link className="btn btn-primary" to="/">
        <ArrowLeft size={16} strokeWidth={2} className="icon-nudge-left" aria-hidden="true" />
        {copy.backHome}
      </Link>
    </main>
  );
}

function RouteFallback() {
  const { lang } = useLanguage();
  return (
    <main id="main-content" className="container route-fallback" role="status" aria-live="polite">
      <p>{uiCopy[lang].loadingPage}</p>
    </main>
  );
}

function AppShell() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang];
  const location = useLocation();

  return (
    <div id="top">
      <ScrollManager />
      <a className="skip-link" href="#main-content">
        {copy.skipToContent}
      </a>
      <ErrorBoundary key={location.pathname} lang={lang}>
        <Header shortName={portfolioData.profile.shortName} />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage data={portfolioData} />} />
            <Route path="/projects/:slug" element={<CaseStudyPage data={portfolioData} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
        <Footer footerText={portfolioData.footer} />
      </ErrorBoundary>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </BrowserRouter>
  );
}
