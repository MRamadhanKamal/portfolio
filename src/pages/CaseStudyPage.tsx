import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { disciplineLabels, formatPeriod, pickList, pickText, uiCopy } from '../utils/i18n';
import { safeUrl } from '../utils/url';
import { DownloadCvButton } from '../components/DownloadCvButton';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { Badge, ExternalLink, TechList } from '../components/ui';

interface CaseStudyPageProps {
  data: PortfolioData;
}

export function CaseStudyPage({ data }: CaseStudyPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const { lang } = useLanguage();
  const copy = uiCopy[lang];
  const [activeShotIndex, setActiveShotIndex] = useState<number | null>(null);
  const [failedShots, setFailedShots] = useState<Record<number, boolean>>({});
  const [activeToc, setActiveToc] = useState<string>('problem');
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const publishedProjects = useMemo(
    () =>
      [...(data.projects ?? [])]
        .filter((item) => item.published)
        .sort((a, b) => a.order - b.order),
    [data.projects]
  );

  const currentIndex = publishedProjects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? publishedProjects[currentIndex] : undefined;
  const nextProject =
    publishedProjects.length > 1 && currentIndex >= 0
      ? publishedProjects[(currentIndex + 1) % publishedProjects.length]
      : undefined;

  const screenshots = project?.caseStudy?.screenshots ?? [];
  const activeShot = activeShotIndex !== null ? screenshots[activeShotIndex] : null;

  useEffect(() => {
    setActiveShotIndex(null);
    setFailedShots({});
    setActiveToc('problem');
  }, [slug]);

  useEffect(() => {
    if (!project || !location.hash) return;
    let targetId = location.hash.slice(1);
    try {
      targetId = decodeURIComponent(targetId);
    } catch {
      return;
    }
    const rafId = window.requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'auto' });
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [project, location.hash]);

  useEffect(() => {
    if (project) {
      document.title = `${pickText(project.title, lang)} — ${data.profile.shortName}`;
    } else {
      document.title = `${copy.notFoundTitle} — ${data.profile.shortName}`;
    }
  }, [project, lang, data.profile.shortName, copy.notFoundTitle]);

  useEffect(() => {
    if (!project || !('IntersectionObserver' in window)) return;
    const ids = ['problem', 'architecture', 'decisions', 'outcomes', 'screenshots', 'stack'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveToc(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));

    const onScrollBottom = () => {
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
      if (atBottom && sections.length > 0) {
        setActiveToc(sections[sections.length - 1].id);
      }
    };
    window.addEventListener('scroll', onScrollBottom, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollBottom);
    };
  }, [project, slug]);

  useEffect(() => {
    if (activeShotIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveShotIndex(null);
        return;
      }
      if (event.key === 'ArrowLeft' && screenshots.length > 1) {
        event.preventDefault();
        setActiveShotIndex((prev) =>
          prev === null ? null : (prev - 1 + screenshots.length) % screenshots.length
        );
        return;
      }
      if (event.key === 'ArrowRight' && screenshots.length > 1) {
        event.preventDefault();
        setActiveShotIndex((prev) =>
          prev === null ? null : (prev + 1) % screenshots.length
        );
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      triggerRef.current?.focus();
    };
  }, [activeShotIndex, screenshots.length]);

  if (!project) {
    return (
      <main id="main-content" className="container not-found">
        <h1>{copy.notFoundTitle}</h1>
        <p>{copy.notFoundDesc}</p>
        <Link className="btn btn-primary" to="/#projects">
          <ArrowLeft size={16} strokeWidth={2} className="icon-nudge-left" aria-hidden="true" />
          {copy.backToProjects}
        </Link>
      </main>
    );
  }

  const decisions = pickList(project.caseStudy?.decisions, lang);
  const outcomes = pickList(project.caseStudy?.outcomes, lang);
  const links = project.links ?? [];
  const disciplines = project.disciplines ?? [];
  const techStack = project.tech ?? [];

  const tocItems = [
    { id: 'problem', label: copy.caseProblem, show: true },
    { id: 'architecture', label: copy.caseArchitecture, show: true },
    { id: 'decisions', label: copy.caseDecisions, show: decisions.length > 0 },
    { id: 'outcomes', label: copy.caseOutcomes, show: outcomes.length > 0 },
    { id: 'screenshots', label: copy.caseScreenshots, show: screenshots.length > 0 },
    { id: 'stack', label: copy.caseStack, show: true },
  ].filter((item) => item.show);

  return (
    <main id="main-content" className="container case-page">
      <Link className="breadcrumb-link" to="/#projects">
        <ArrowLeft size={16} strokeWidth={2} className="icon-nudge-left" aria-hidden="true" />
        {copy.backToProjects}
      </Link>

      <header className="case-header">
        <h1>{pickText(project.title, lang)}</h1>

        <div className="case-badges">
          {disciplines.map((d) => (
            <Badge key={d}>{disciplineLabels[d][lang]}</Badge>
          ))}
        </div>

        <p className="case-lead">{pickText(project.summary, lang)}</p>

        <dl className="case-facts">
          <div className="case-fact">
            <dt>{copy.caseOrganization}</dt>
            <dd>{project.organization}</dd>
          </div>
          <div className="case-fact">
            <dt>{copy.casePeriod}</dt>
            <dd>{formatPeriod(project.period, lang)}</dd>
          </div>
          <div className="case-fact">
            <dt>{copy.caseRole}</dt>
            <dd>{pickText(project.role, lang)}</dd>
          </div>
        </dl>

        <div className="case-header-actions">
          {links.map((lnk, idx) => (
            <ExternalLink
              key={idx}
              className={idx === 0 ? 'btn btn-primary' : 'btn btn-secondary'}
              href={lnk.url}
              iconSize={16}
            >
              {pickText(lnk.label, lang)}
            </ExternalLink>
          ))}
          <DownloadCvButton data={data} variant="secondary" />
        </div>
      </header>

      <div className="case-layout">
        <article className="case-article">
          <details className="case-toc-mobile">
            <summary>{copy.onThisPage}</summary>
            <ul>
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={activeToc === item.id ? 'is-active' : undefined}
                    aria-current={activeToc === item.id ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>

          <section id="problem" className="case-section">
            <h2>{copy.caseProblem}</h2>
            <p>{pickText(project.caseStudy.problem, lang)}</p>
          </section>

          <section id="architecture" className="case-section">
            <h2>{copy.caseArchitecture}</h2>
            <p>{pickText(project.caseStudy.architecture, lang)}</p>
            <ArchitectureDiagram slug={project.slug} lang={lang} />
          </section>

          {decisions.length > 0 ? (
            <section id="decisions" className="case-section">
              <h2>{copy.caseDecisions}</h2>
              <ul className="case-bullets">
                {decisions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {outcomes.length > 0 ? (
            <section id="outcomes" className="case-section">
              <h2>{copy.caseOutcomes}</h2>
              <ul className="case-bullets">
                {outcomes.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {screenshots.length > 0 ? (
            <section id="screenshots" className="case-section">
              <h2>{copy.caseScreenshots}</h2>
              <div className="case-gallery">
                {screenshots.map((shot, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="shot-card"
                    disabled={Boolean(failedShots[idx])}
                    onClick={(event) => {
                      if (failedShots[idx]) return;
                      triggerRef.current = event.currentTarget;
                      setActiveShotIndex(idx);
                    }}
                  >
                    {failedShots[idx] ? (
                      <div className="shot-fallback" role="img" aria-label={copy.imageLoadFailed}>
                        {copy.imageLoadFailed}
                      </div>
                    ) : (
                      <img
                        src={safeUrl(shot.image)}
                        alt={pickText(shot.caption, lang)}
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedShots((prev) => ({
                            ...prev,
                            [idx]: true,
                          }))
                        }
                      />
                    )}
                    <div className="shot-caption">{pickText(shot.caption, lang)}</div>
                  </button>
                ))}
              </div>
            </section>
          ) : null}

          <section id="stack" className="case-section">
            <h2>{copy.caseStack}</h2>
            <TechList items={techStack} />
          </section>
        </article>

        <aside className="case-toc" aria-label={copy.onThisPage}>
          <div className="case-toc-title">{copy.onThisPage}</div>
          <ul>
            {tocItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeToc === item.id ? 'is-active' : undefined}
                  aria-current={activeToc === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {nextProject ? (
        <div className="case-next">
          <div>
            <div className="case-next-label">{copy.nextProject}</div>
            <Link className="case-next-link" to={`/projects/${nextProject.slug}`}>
              {pickText(nextProject.title, lang)}
              <ArrowRight size={20} strokeWidth={2} className="icon-nudge-right" aria-hidden="true" />
            </Link>
          </div>
          <Link className="btn btn-secondary" to="/#projects">
            {copy.backToProjects}
          </Link>
        </div>
      ) : null}

      {activeShot ? (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={pickText(activeShot.caption, lang)}
          onClick={() => setActiveShotIndex(null)}
        >
          <div
            ref={dialogRef}
            className="lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={safeUrl(activeShot.image)} alt={pickText(activeShot.caption, lang)} />
            <div className="lightbox-bar">
              <span>{pickText(activeShot.caption, lang)}</span>
              <div className="lightbox-controls">
                {screenshots.length > 1 ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      aria-label={copy.prevImage}
                      onClick={() =>
                        setActiveShotIndex((prev) =>
                          prev === null ? null : (prev - 1 + screenshots.length) % screenshots.length
                        )
                      }
                    >
                      <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      aria-label={copy.nextImage}
                      onClick={() =>
                        setActiveShotIndex((prev) =>
                          prev === null ? null : (prev + 1) % screenshots.length
                        )
                      }
                    >
                      <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
                    </button>
                  </>
                ) : null}
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="btn btn-secondary"
                  aria-label={copy.closePreview}
                  onClick={() => setActiveShotIndex(null)}
                >
                  <X size={16} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
