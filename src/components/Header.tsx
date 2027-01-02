import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiCopy } from '../utils/i18n';

interface HeaderProps {
  shortName: string;
}

export function Header({ shortName }: HeaderProps) {
  const { lang, setLang } = useLanguage();
  const copy = uiCopy[lang];
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isCaseStudy = location.pathname.startsWith('/projects/');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isCaseStudy) {
      if (progressRef.current) {
        progressRef.current.style.transform = 'scaleX(0)';
      }
      return;
    }

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const el = progressRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const next = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      el.style.transform = `scaleX(${next})`;
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [isCaseStudy, location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;

    const rafId = window.requestAnimationFrame(() => {
      navRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!isHome) {
      setActiveSection('projects');
      return;
    }
    const ids = ['home', 'projects', 'experience', 'skills', 'education', 'services', 'contact'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0 || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === 'home' ? '' : entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );
    elements.forEach((el) => observer.observe(el));

    const onScrollBottom = () => {
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveSection('contact');
      }
    };
    window.addEventListener('scroll', onScrollBottom, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollBottom);
    };
  }, [isHome]);

  const navItems: Array<{ id: string; label: string; isCta?: boolean }> = [
    { id: 'projects', label: copy.navProjects },
    { id: 'experience', label: copy.navExperience },
    { id: 'skills', label: copy.navSkills },
    { id: 'education', label: copy.navEducation },
    { id: 'services', label: copy.navServices },
    { id: 'contact', label: copy.navContact, isCta: true },
  ];

  return (
    <header
      ref={headerRef}
      className={scrolled ? 'site-header is-scrolled' : 'site-header'}
    >
      <div className="container header-inner">
        <Link className="brand" to="/">
          {shortName}
        </Link>

        <div className="header-controls">
          <div
            className="lang-switch"
            role="group"
            aria-label={copy.langSwitchAria}
            data-lang={lang}
          >
            <span className="lang-indicator" aria-hidden="true" />
            <button
              type="button"
              className={lang === 'en' ? 'lang-btn is-active' : 'lang-btn'}
              aria-pressed={lang === 'en'}
              aria-label="English"
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={lang === 'id' ? 'lang-btn is-active' : 'lang-btn'}
              aria-pressed={lang === 'id'}
              aria-label="Bahasa Indonesia"
              onClick={() => setLang('id')}
            >
              ID
            </button>
          </div>

          <button
            ref={toggleRef}
            className="menu-toggle"
            type="button"
            aria-label={copy.menuToggleAria}
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X size={20} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>

          <nav
            ref={navRef}
            id="primary-nav"
            className={menuOpen ? 'primary-nav is-open' : 'primary-nav'}
            aria-label={copy.primaryNavAria}
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              const cls = item.isCta
                ? isActive
                  ? 'nav-cta is-active'
                  : 'nav-cta'
                : isActive
                  ? 'is-active'
                  : undefined;

              return isHome ? (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cls}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.id}
                  to={`/#${item.id}`}
                  className={cls}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
      {isCaseStudy ? (
        <div
          ref={progressRef}
          className="reading-progress"
          aria-hidden="true"
          style={{ transform: 'scaleX(0)' }}
        />
      ) : null}
    </header>
  );
}
