(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Mobile navigation toggle
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.getElementById('primary-nav');

  function setMenuOpen(isOpen) {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    primaryNav.classList.toggle('is-open', isOpen);
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    });
  }

  /* ------------------------------------------------------------------------
     Active navigation link on scroll
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]'));
  const sectionMap = new Map();

  navLinks.forEach((link) => {
    const id = link.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) sectionMap.set(el, link);
  });

  if ('IntersectionObserver' in window && sectionMap.size > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((a) => a.classList.remove('is-active'));
          const active = sectionMap.get(entry.target);
          if (active) active.classList.add('is-active');
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );
    sectionMap.forEach((_, section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     Safe DOM helpers for CMS hydration (data/portfolio.json)
     ------------------------------------------------------------------------ */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  function createArrowIcon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', '7');
    line.setAttribute('y1', '17');
    line.setAttribute('x2', '17');
    line.setAttribute('y2', '7');

    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    poly.setAttribute('points', '7 7 17 7 17 17');

    svg.appendChild(line);
    svg.appendChild(poly);
    return svg;
  }

  function setText(selector, value) {
    if (!value) return;
    const node = document.querySelector(selector);
    if (node) node.textContent = value;
  }

  function safeUrl(url) {
    if (typeof url !== 'string') return '#';
    const trimmed = url.trim();
    if (
      trimmed.startsWith('https://') ||
      trimmed.startsWith('http://') ||
      trimmed.startsWith('mailto:') ||
      trimmed.startsWith('./') ||
      trimmed.startsWith('#')
    ) {
      return trimmed;
    }
    return '#';
  }

  function hydratePortfolio(data) {
    if (!data || typeof data !== 'object') return;

    if (data.profile) {
      const p = data.profile;
      setText('[data-field="shortName"]', p.shortName);
      setText('[data-field="name"]', p.name);
      setText('[data-field="summary"]', p.summary);
      setText('[data-field="about"]', p.about);
      setText('[data-field="availability"]', p.availability);
      setText('[data-field="location"]', p.location);

      const portrait = document.querySelector('[data-field="portrait"]');
      if (portrait && p.portrait) {
        portrait.setAttribute('src', safeUrl(p.portrait));
        if (p.portraitAlt) portrait.setAttribute('alt', p.portraitAlt);
      }
      if (p.shortName) {
        document.title = `${p.shortName} — ${p.role || 'Software Engineer'}`;
      }
    }

    if (Array.isArray(data.highlights)) {
      const list = document.getElementById('highlights-list');
      if (list) {
        list.replaceChildren(
          ...data.highlights.map((item) => {
            const wrap = el('div', 'highlight-item');
            wrap.appendChild(el('dt', '', item.label));
            wrap.appendChild(el('dd', '', item.value));
            return wrap;
          })
        );
      }
    }

    if (Array.isArray(data.projects)) {
      const list = document.getElementById('projects-list');
      if (list) {
        list.replaceChildren(
          ...data.projects.map((proj) => {
            const card = el('article', proj.featured ? 'project-card is-featured' : 'project-card');
            const body = el('div', 'project-body');
            const meta = el('div', 'project-meta');
            meta.appendChild(el('h3', '', proj.title));

            if (proj.badge) {
              const badgeClass = proj.featured ? 'tag-badge' : 'tag-badge tag-neutral';
              meta.appendChild(el('span', badgeClass, proj.badge));
            }
            body.appendChild(meta);
            body.appendChild(el('p', '', proj.summary));

            if (Array.isArray(proj.tech) && proj.tech.length > 0) {
              const techWrap = el('div', 'tech-list');
              proj.tech.forEach((t) => techWrap.appendChild(el('span', '', t)));
              body.appendChild(techWrap);
            }
            card.appendChild(body);

            if (Array.isArray(proj.links) && proj.links.length > 0) {
              const linksWrap = el('div', 'project-links');
              proj.links.forEach((lnk) => {
                const a = el('a', 'project-link', lnk.label);
                a.href = safeUrl(lnk.url);
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                a.appendChild(createArrowIcon());
                linksWrap.appendChild(a);
              });
              card.appendChild(linksWrap);
            }

            return card;
          })
        );
      }
    }

    if (Array.isArray(data.experience)) {
      const list = document.getElementById('experience-list');
      if (list) {
        list.replaceChildren(
          ...data.experience.map((exp) => {
            const row = el('article', 'exp-item');
            row.appendChild(el('div', 'exp-date', exp.period));

            const content = el('div', 'exp-content');
            const heading = el('div', 'exp-heading');
            heading.appendChild(el('h3', '', exp.role));
            if (exp.badge) {
              heading.appendChild(el('span', 'tag-badge tag-neutral', exp.badge));
            }
            content.appendChild(heading);
            content.appendChild(el('p', 'exp-company', exp.company));

            if (Array.isArray(exp.bullets) && exp.bullets.length > 0) {
              const ul = el('ul', 'exp-bullets');
              exp.bullets.forEach((b) => ul.appendChild(el('li', '', b)));
              content.appendChild(ul);
            }

            if (Array.isArray(exp.tech) && exp.tech.length > 0) {
              const techWrap = el('div', 'tech-list');
              exp.tech.forEach((t) => techWrap.appendChild(el('span', '', t)));
              content.appendChild(techWrap);
            }

            row.appendChild(content);
            return row;
          })
        );
      }
    }

    if (Array.isArray(data.skills)) {
      const list = document.getElementById('skills-list');
      if (list) {
        list.replaceChildren(
          ...data.skills.map((group) => {
            const wrap = el('div', 'skill-group');
            wrap.appendChild(el('h3', '', group.category));
            const tags = el('div', 'skill-tags');
            if (Array.isArray(group.items)) {
              group.items.forEach((skill) => tags.appendChild(el('span', '', skill)));
            }
            wrap.appendChild(tags);
            return wrap;
          })
        );
      }
    }

    if (data.education) {
      const block = document.getElementById('education-block');
      if (block) {
        block.replaceChildren(
          el('div', 'edu-date', data.education.period),
          el('h3', '', data.education.institution),
          el('p', 'edu-degree', data.education.degree),
          el('p', 'edu-gpa', data.education.gpa)
        );
      }
    }

    if (Array.isArray(data.certifications)) {
      const list = document.getElementById('certifications-list');
      if (list) {
        list.replaceChildren(
          ...data.certifications.map((cert) => {
            const li = el('li', 'cert-row');
            const info = el('div');
            info.appendChild(el('h3', '', cert.name));
            info.appendChild(el('p', '', cert.issuer));
            li.appendChild(info);
            li.appendChild(el('span', 'cert-year', cert.year));
            return li;
          })
        );
      }
    }

    if (data.contact) {
      setText('[data-field="contactHeading"]', data.contact.heading);
      setText('[data-field="contactText"]', data.contact.text);
      const emailBtn = document.querySelector('[data-field="contactEmailBtn"]');
      if (emailBtn && data.contact.email) {
        emailBtn.setAttribute('href', `mailto:${data.contact.email}`);
      }
      if (Array.isArray(data.contact.links)) {
        const list = document.getElementById('contact-list');
        if (list) {
          list.replaceChildren(
            ...data.contact.links.map((item) => {
              const li = el('li');
              const a = el('a');
              a.href = safeUrl(item.url);
              if (!a.href.startsWith('mailto:')) {
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
              }
              a.appendChild(el('span', 'contact-label', item.label));
              a.appendChild(el('span', 'contact-value', item.value));
              li.appendChild(a);
              return li;
            })
          );
        }
      }
    }

    if (data.footer) {
      setText('[data-field="footer"]', data.footer);
    }
  }

  /* Load data/portfolio.json when served over HTTP(S). On file://, pre-rendered HTML stays visible. */
  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
    fetch('./data/portfolio.json', { cache: 'no-cache' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json) hydratePortfolio(json);
      })
      .catch(() => {
        /* Fallback silently to pre-rendered HTML */
      });
  }
})();
