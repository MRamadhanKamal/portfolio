import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowDown, ArrowRight, Check, Copy, Mail } from 'lucide-react';
import type { Discipline, PortfolioData } from '../types/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { disciplineLabels, formatPeriod, pickList, pickText, uiCopy } from '../utils/i18n';
import { safeUrl } from '../utils/url';
import { DownloadCvButton } from '../components/DownloadCvButton';
import { Badge, ExternalLink, SectionHeader, TechList } from '../components/ui';

interface HomePageProps {
  data: PortfolioData;
}

const DISCIPLINES: Array<Discipline | 'all'> = ['all', 'full-stack', 'mobile', 'backend'];

let caseStudyPrefetched = false;

function prefetchCaseStudy() {
  if (caseStudyPrefetched) return;
  caseStudyPrefetched = true;
  void import('./CaseStudyPage').catch(() => {
    caseStudyPrefetched = false;
  });
}

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'RK';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function HomePage({ data }: HomePageProps) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang];
  const [searchParams, setSearchParams] = useSearchParams();
  const rawDiscipline = searchParams.get('discipline');
  const filter: Discipline | 'all' =
    rawDiscipline === 'full-stack' || rawDiscipline === 'mobile' || rawDiscipline === 'backend'
      ? rawDiscipline
      : 'all';
  const [filterSeq, setFilterSeq] = useState(0);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [portraitFailed, setPortraitFailed] = useState(false);
  const filterTabsRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [indicator, setIndicator] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
    ready: boolean;
  }>({ x: 0, y: 0, w: 0, h: 0, ready: false });

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleSelectFilter = (next: Discipline | 'all') => {
    if (next === filter) return;
    const nextParams = new URLSearchParams(searchParams);
    if (next === 'all') {
      nextParams.delete('discipline');
    } else {
      nextParams.set('discipline', next);
    }
    setSearchParams(nextParams, { replace: true });
    setFilterSeq((seq) => seq + 1);
  };

  useLayoutEffect(() => {
    const container = filterTabsRef.current;
    if (!container) return;

    let activeBtn: HTMLButtonElement | null = null;
    const measure = () => {
      activeBtn = container.querySelector<HTMLButtonElement>(
        `.filter-tab[data-discipline="${filter}"]`
      );
      if (!activeBtn) return;
      setIndicator({
        x: activeBtn.offsetLeft,
        y: activeBtn.offsetTop,
        w: activeBtn.offsetWidth,
        h: activeBtn.offsetHeight,
        ready: true,
      });
    };

    measure();
    let disposed = false;
    document.fonts?.ready.then(() => {
      if (!disposed) measure();
    });
    window.addEventListener('resize', measure, { passive: true });
    let ro: ResizeObserver | undefined;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(measure);
      ro.observe(container);
      if (activeBtn) ro.observe(activeBtn);
    }
    return () => {
      disposed = true;
      window.removeEventListener('resize', measure);
      ro?.disconnect();
    };
  }, [filter, lang]);

  useEffect(() => {
    document.title = `${data.profile.shortName} | ${pickText(data.profile.role, lang)}`;
  }, [data.profile.shortName, data.profile.role, lang]);

  const publishedProjects = useMemo(
    () =>
      [...(data.projects ?? [])]
        .filter((item) => item.published)
        .sort((a, b) => a.order - b.order),
    [data.projects]
  );

  const filterCounts = useMemo(() => {
    const counts: Record<Discipline | 'all', number> = {
      all: publishedProjects.length,
      'full-stack': 0,
      mobile: 0,
      backend: 0,
    };
    publishedProjects.forEach((proj) => {
      (proj.disciplines ?? []).forEach((d) => {
        if (d in counts) {
          counts[d] += 1;
        }
      });
    });
    return counts;
  }, [publishedProjects]);

  const differentiatingDisciplines = useMemo(
    () =>
      DISCIPLINES.filter(
        (d) =>
          d !== 'all' &&
          filterCounts[d] > 0 &&
          filterCounts[d] < publishedProjects.length
      ),
    [filterCounts, publishedProjects.length]
  );

  const showFilterTabs =
    differentiatingDisciplines.length >= 2 || publishedProjects.length >= 4;

  const activeFilter: Discipline | 'all' = showFilterTabs ? filter : 'all';

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? publishedProjects
        : publishedProjects.filter((p) => (p.disciplines ?? []).includes(activeFilter)),
    [publishedProjects, activeFilter]
  );

  const filterAnnouncement =
    filterSeq > 0 && showFilterTabs
      ? visibleProjects.length === 1
        ? copy.filterResultAnnounceOne
        : copy.filterResultAnnounce.replace('{count}', String(visibleProjects.length))
      : '';

  const experiences = useMemo(
    () =>
      [...(data.experience ?? [])]
        .filter((item) => item.published)
        .sort((a, b) => a.order - b.order),
    [data.experience]
  );

  const skills = useMemo(
    () =>
      [...(data.skills ?? [])]
        .filter((item) => item.published)
        .sort((a, b) => a.order - b.order),
    [data.skills]
  );

  const certifications = useMemo(
    () => (data.certifications ?? []).filter((item) => item.published),
    [data.certifications]
  );

  const services = useMemo(
    () =>
      [...(data.services ?? [])]
        .filter((item) => item.published)
        .sort((a, b) => a.order - b.order),
    [data.services]
  );

  const highlights = data.highlights ?? [];
  const contactLinks = data.contact.links ?? [];

  const githubLink = contactLinks.find((l) => l.icon === 'github');
  const linkedinLink = contactLinks.find((l) => l.icon === 'linkedin');
  const whatsappLink = contactLinks.find((l) => l.icon === 'whatsapp');
  const whatsappProjectUrl = whatsappLink
    ? `${whatsappLink.url}?text=${encodeURIComponent(copy.whatsappPrefill)}`
    : undefined;

  const handleCopyEmail = async () => {
    const text = data.contact.email;
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        const ok = document.execCommand('copy');
        temp.remove();
        if (!ok) throw new Error('copy-failed');
      }
      setCopyState('copied');
      copyTimerRef.current = window.setTimeout(() => {
        setCopyState('idle');
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      setCopyState('failed');
    }
  };

  return (
    <main id="main-content">
      {/* HERO */}
      <section id="home" className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>{data.profile.name}</h1>
            <p className="hero-role">{copy.heroRoleLine}</p>
            <p className="hero-summary">{pickText(data.profile.summary, lang)}</p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                {copy.viewProjects}
                <ArrowDown size={16} strokeWidth={2} className="icon-nudge-down" aria-hidden="true" />
              </a>
              <DownloadCvButton data={data} variant="secondary" />
            </div>

            <div className="hero-meta-links">
              <span className="hero-status">
                <span className="status-dot" aria-hidden="true" />
                <span>{pickText(data.profile.availability, lang)}</span>
              </span>
              <span className="meta-sep" aria-hidden="true">
                ·
              </span>
              <span>{data.profile.location}</span>
              {githubLink ? (
                <>
                  <span className="meta-sep" aria-hidden="true">
                    ·
                  </span>
                  <ExternalLink className="btn-ghost" href={githubLink.url}>
                    GitHub
                  </ExternalLink>
                </>
              ) : null}
              {linkedinLink ? (
                <>
                  {githubLink ? (
                    <span className="meta-sep" aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                  <ExternalLink className="btn-ghost" href={linkedinLink.url}>
                    LinkedIn
                  </ExternalLink>
                </>
              ) : null}
            </div>
          </div>

          <figure className="hero-portrait">
            {portraitFailed ? (
              <div
                className="portrait-fallback"
                role="img"
                aria-label={pickText(data.profile.portraitAlt, lang)}
              >
                {getInitials(data.profile.name)}
              </div>
            ) : (
              <img
                src={safeUrl(data.profile.portrait)}
                alt={pickText(data.profile.portraitAlt, lang)}
                width={288}
                height={317}
                decoding="async"
                fetchPriority="high"
                onError={() => setPortraitFailed(true)}
              />
            )}
          </figure>
        </div>

        {highlights.length > 0 ? (
          <div className="container">
            <dl className="highlights-strip" aria-label={copy.highlightsAria}>
              {highlights.map((item, idx) => (
                <div className="highlight-item" key={idx}>
                  <dt>{pickText(item.label, lang)}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <div className="container">
          <SectionHeader
            title={copy.selectedProjects}
            description={copy.projectsDesc}
            actions={
              showFilterTabs ? (
                <div
                  ref={filterTabsRef}
                  className={indicator.ready ? 'filter-tabs has-indicator' : 'filter-tabs'}
                  role="group"
                  aria-label={copy.filterAria}
                >
                  <span
                    className="filter-indicator"
                    aria-hidden="true"
                    style={{
                      transform: `translate3d(${indicator.x}px, ${indicator.y}px, 0)`,
                      width: `${indicator.w}px`,
                      height: `${indicator.h}px`,
                    }}
                  />
                  {DISCIPLINES.map((key) => {
                    const active = activeFilter === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        data-discipline={key}
                        aria-pressed={active}
                        className={active ? 'filter-tab is-active' : 'filter-tab'}
                        onClick={() => handleSelectFilter(key)}
                      >
                        <span>{disciplineLabels[key][lang]}</span>
                        <span className="filter-count">{filterCounts[key]}</span>
                      </button>
                    );
                  })}
                </div>
              ) : undefined
            }
          />

          <div className="sr-only" role="status" aria-live="polite">
            {filterAnnouncement}
          </div>

          <div className="projects-grid">
            {visibleProjects.length === 0 ? (
              <div className="empty-state">
                <h3>{copy.emptyFilterTitle}</h3>
                <p>{copy.emptyFilterDesc}</p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => handleSelectFilter('all')}
                >
                  {copy.resetFilter}
                </button>
              </div>
            ) : (
              visibleProjects.map((proj, idx) => {
                const badgeText = pickText(proj.badge, lang);
                const links = proj.links ?? [];
                const isAnimating = filterSeq > 0;
                const cardStyle = isAnimating
                  ? ({ '--stagger-index': Math.min(idx, 3) } as CSSProperties)
                  : undefined;

                return (
                  <article
                    key={proj.slug}
                    style={cardStyle}
                    className={[
                      'project-card',
                      proj.featured ? 'is-featured' : '',
                      isAnimating ? 'project-card-enter' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <div className="project-body">
                      <div className="project-main">
                        <div className="project-meta">
                          <h3>
                            <Link
                              to={`/projects/${proj.slug}`}
                              onMouseEnter={prefetchCaseStudy}
                              onFocus={prefetchCaseStudy}
                            >
                              {pickText(proj.title, lang)}
                            </Link>
                          </h3>
                          {badgeText ? (
                            <Badge tone={proj.featured ? 'accent' : 'neutral'}>{badgeText}</Badge>
                          ) : null}
                        </div>

                        <div className="project-submeta">
                          {proj.organization} · {formatPeriod(proj.period, lang)}
                        </div>

                        <p>{pickText(proj.summary, lang)}</p>
                      </div>

                      <div className="project-stack">
                        <TechList items={proj.tech ?? []} />
                      </div>
                    </div>

                    <div className="project-links">
                      <Link
                        className="project-link"
                        to={`/projects/${proj.slug}`}
                        onMouseEnter={prefetchCaseStudy}
                        onFocus={prefetchCaseStudy}
                      >
                        <span>
                          {copy.readCaseStudy}
                          <span className="sr-only">: {pickText(proj.title, lang)}</span>
                        </span>
                        <ArrowRight size={15} strokeWidth={2} className="icon-nudge-right" aria-hidden="true" />
                      </Link>

                      {links.length > 0 ? (
                        <div className="project-links-group">
                          {links.map((lnk, idx) => (
                            <ExternalLink
                              key={idx}
                              className="project-link project-link-secondary"
                              href={lnk.url}
                            >
                              {pickText(lnk.label, lang)}
                            </ExternalLink>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      {experiences.length > 0 ? (
        <section id="experience" className="section section-alt">
          <div className="container">
            <SectionHeader title={copy.workExperience} />

            <div className="experience-list">
              {experiences.map((exp, idx) => {
                const badgeText = pickText(exp.badge, lang);
                return (
                  <article className="exp-item" key={`${exp.company}-${idx}`}>
                    <div className="exp-date">{formatPeriod(exp.period, lang)}</div>
                    <div className="exp-content">
                      <div className="exp-heading">
                        <h3>{pickText(exp.role, lang)}</h3>
                        {badgeText ? <Badge tone="neutral">{badgeText}</Badge> : null}
                      </div>
                      <p className="exp-company">{exp.company}</p>
                      <ul className="exp-bullets">
                        {pickList(exp.bullets, lang).map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                      <TechList items={exp.tech ?? []} />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* SKILLS */}
      {skills.length > 0 ? (
        <section id="skills" className="section">
          <div className="container">
            <SectionHeader title={copy.coreSkills} />

            <div className="skills-grid">
              {skills.map((group, idx) => (
                <div className="skill-group" key={idx}>
                  <h3>{pickText(group.category, lang)}</h3>
                  <div className="skill-tags">
                    {(group.items ?? []).map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* EDUCATION & CERTIFICATIONS */}
      <section id="education" className="section section-alt">
        <div className="container">
          <div className="credentials-grid">
            <div>
              <h2>{copy.education}</h2>
              <div className="edu-block">
                <div className="edu-date">{formatPeriod(data.education.period, lang)}</div>
                <h3>{data.education.institution}</h3>
                <p className="edu-degree">{pickText(data.education.degree, lang)}</p>
                <p className="edu-gpa">
                  {copy.gpaPrefix} {data.education.gpa}
                </p>
              </div>
            </div>

            {certifications.length > 0 ? (
              <div>
                <h2>{copy.certifications}</h2>
                <ul className="cert-list">
                  {certifications.map((cert, idx) => (
                    <li className="cert-row" key={idx}>
                      <div>
                        <h3>{cert.name}</h3>
                        <p>{cert.issuer}</p>
                      </div>
                      <span className="cert-year">{cert.year}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      {services.length > 0 ? (
        <section id="services" className="section">
          <div className="container">
            <SectionHeader title={copy.servicesTitle} description={copy.servicesDesc} />

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-item" key={service.id}>
                  <h3>{pickText(service.title, lang)}</h3>
                  <p>{pickText(service.description, lang)}</p>
                  <TechList items={service.deliverables ?? []} />
                </article>
              ))}
            </div>

            <div className="services-cta">
              <p>{copy.servicesCtaText}</p>
              <div className="services-cta-actions">
                {whatsappProjectUrl ? (
                  <ExternalLink className="btn btn-primary" href={whatsappProjectUrl} iconSize={16}>
                    {copy.discussWhatsapp}
                  </ExternalLink>
                ) : null}
                <a className="btn btn-secondary" href={`mailto:${data.contact.email}`}>
                  <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
                  {copy.sendProjectBrief}
                </a>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* CONTACT */}
      <section id="contact" className="section section-alt">
        <div className="container contact-wrap">
          <div className="contact-intro">
            <h2>{pickText(data.contact.heading, lang)}</h2>
            <p>{pickText(data.contact.text, lang)}</p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${data.contact.email}`}>
                <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
                {copy.sendEmail}
              </a>
              <button
                type="button"
                className={
                  copyState === 'copied' ? 'btn btn-secondary btn-confirmed' : 'btn btn-secondary'
                }
                onClick={handleCopyEmail}
              >
                {copyState === 'copied' ? (
                  <Check size={16} strokeWidth={2} className="icon-pop" aria-hidden="true" />
                ) : (
                  <Copy size={16} strokeWidth={1.9} aria-hidden="true" />
                )}
                {copyState === 'copied' ? copy.emailCopied : copy.copyEmail}
              </button>
            </div>
            <div className="sr-only" role="status" aria-live="polite">
              {copyState === 'copied' ? copy.emailCopiedAnnounce : ''}
            </div>
            {copyState === 'failed' ? (
              <p className="cv-error" role="alert">
                {copy.copyFailed}
              </p>
            ) : null}
          </div>

          <ul className="contact-list">
            {contactLinks.map((item, idx) => (
              <li key={idx}>
                <ExternalLink href={item.url} showIcon iconSize={14}>
                  <span className="contact-label">{item.label}</span>
                  <span className="contact-value-wrap">
                    <span className="contact-value">{item.value}</span>
                  </span>
                  {item.icon === 'mail' ? (
                    <Mail size={14} strokeWidth={2} className="contact-row-icon" aria-hidden="true" />
                  ) : null}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
