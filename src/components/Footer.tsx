import { useLanguage } from '../context/LanguageContext';
import type { LocalizedString } from '../types/portfolio';
import { pickText, uiCopy } from '../utils/i18n';

interface FooterProps {
  footerText: LocalizedString;
}

export function Footer({ footerText }: FooterProps) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang];

  const handleBackToTop = () => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>{pickText(footerText, lang)}</p>
        <button type="button" className="back-to-top" onClick={handleBackToTop}>
          {copy.backToTop}
        </button>
      </div>
    </footer>
  );
}
