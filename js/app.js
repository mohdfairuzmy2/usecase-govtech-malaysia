(function () {
  'use strict';

  const grid = document.getElementById('initiativeGrid');
  const detailSection = document.getElementById('detailSection');
  const detailContent = document.getElementById('detailContent');
  const agenciesTabs = document.getElementById('agenciesTabs');
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const siteHeader = document.getElementById('siteHeader');

  const ICONS = {
    myanak: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    mymobility: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 12h18"/><path d="M7 6V4"/><path d="M17 6V4"/><circle cx="7" cy="18" r="1.5" fill="currentColor" stroke="none"/><circle cx="17" cy="18" r="1.5" fill="currentColor" stroke="none"/></svg>',
    mynotifikasi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    mycommunity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    smartagro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V12"/><path d="M12 12C12 8 8 4 4 4c0 4 4 8 8 8z"/><path d="M12 12c0-4 4-8 8-8 0 4-4 8-8 8z"/><path d="M2 22h20"/></svg>'
  };

  const VALUE_ICONS = {
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    gov: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M6 21V7l6-4 6 4v14"/><path d="M9 21v-4h6v4"/></svg>',
    agency: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7h3v3H7z"/><path d="M14 7h3v3h-3z"/><path d="M7 14h3v3H7z"/><path d="M14 14h3v3h-3z"/></svg>',
    service: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    ngo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    market: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    farmer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V12"/><path d="M12 12C12 8 8 4 4 4c0 4 4 8 8 8z"/><path d="M12 12c0-4 4-8 8-8 0 4-4 8-8 8z"/></svg>'
  };

  function getValueIconKey(title) {
    const key = title.toLowerCase();
    if (/rakyat|citizen|petani|farmer/.test(key)) return 'people';
    if (/kerajaan|government/.test(key)) return 'gov';
    if (/ngo|csr|komuniti|community/.test(key)) return 'ngo';
    if (/pasaran|market/.test(key)) return 'market';
    if (/agensi|agency|teknikal|technical/.test(key)) return 'agency';
    return 'service';
  }

  function renderStrategicValue(values) {
    return values.map((v, i) => {
      const iconKey = getValueIconKey(v.title);
      const icon = VALUE_ICONS[iconKey === 'people' && /petani|farmer/i.test(v.title) ? 'farmer' : iconKey] || VALUE_ICONS.service;
      return `
        <article class="value-item value-item--${iconKey}" style="--value-delay:${i * 0.08}s">
          <span class="value-index">${String(i + 1).padStart(2, '0')}</span>
          <div class="value-icon-ring">
            <div class="value-icon">${icon}</div>
          </div>
          <div class="value-body">
            <h4>${v.title}</h4>
            <p>${v.desc}</p>
          </div>
          <span class="value-corner" aria-hidden="true"></span>
        </article>`;
    }).join('');
  }

  function themeStyle(theme) {
    if (!theme) return '';
    return [
      `--theme-primary:${theme.primary}`,
      `--theme-accent:${theme.accent}`,
      `--theme-light:${theme.light}`,
      `--theme-border:${theme.border}`,
      `--theme-dark:${theme.dark}`,
      `--theme-gradient:linear-gradient(90deg,${theme.primary},${theme.accent})`
    ].join(';');
  }

  function uc(id) {
    const base = USE_CASES.find(c => c.id === id);
    return getLocalizedUseCase(base);
  }

  function renderInitiativeCards() {
    grid.innerHTML = USE_CASES.map((raw, i) => {
      const item = getLocalizedUseCase(raw);
      return `
      <article class="initiative-card" data-id="${item.id}" style="${themeStyle(item.theme)};--card-delay:${i * 0.06}s">
        <div class="card-accent-bar"></div>
        <div class="card-top">
          <div class="card-icon" aria-hidden="true">${ICONS[item.id] || item.icon}</div>
          <span class="card-badge">${item.badge}</span>
        </div>
        <div class="card-body">
          <h3>${item.name}</h3>
          <p class="tagline">${item.tagline}</p>
          <p class="card-desc">${item.summary}</p>
        </div>
        <div class="card-meta">
          <span class="meta-chip">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            ${item.serviceFlow.length} ${t('card.flows')}
          </span>
          <span class="meta-chip">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>
            ${item.coreAgencies.length} ${t('card.agencies')}
          </span>
        </div>
        <div class="card-footer">
          <a href="#/${item.id}" class="card-btn" data-id="${item.id}">
            ${t('card.details')}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </div>
      </article>`;
    }).join('');
  }

  function getRouteId() {
    const hash = window.location.hash.replace(/^#\/?/, '');
    return USE_CASES.some(item => item.id === hash) ? hash : null;
  }

  function setRoute(id) {
    const next = id ? `#/${id}` : '#initiatives';
    if (window.location.hash !== next) {
      window.location.hash = next;
    }
  }

  function renderDetail(id, { updateRoute = true } = {}) {
    const item = uc(id);
    if (!item) return;

    if (updateRoute) setRoute(id);

    const features = item.mobileFeatures.map(f => `
      <div class="phone-feature">
        <div class="pf-icon">${f.icon}</div>
        <span>${f.label}</span>
      </div>
    `).join('');

    detailContent.innerHTML = `
      <a class="detail-back" href="#initiatives" data-action="back">${t('detail.back')}</a>

      <section class="detail-hero-infographic" aria-label="${t('detail.infographic.alt')} ${item.name}">
        <div class="detail-hero-copy">
          <span class="card-badge">${item.badge}</span>
          <h1>${item.name}</h1>
          <p class="tagline">${item.tagline}</p>
          <p class="summary">${item.description}</p>
          <div class="infographic-stats">
            <div class="info-stat">
              <strong>${item.serviceFlow.length}</strong>
              <span>${t('detail.stat.flows')}</span>
            </div>
            <div class="info-stat">
              <strong>${item.coreAgencies.length}</strong>
              <span>${t('detail.stat.core')}</span>
            </div>
            <div class="info-stat">
              <strong>${item.principles.length}</strong>
              <span>${t('detail.stat.principles')}</span>
            </div>
          </div>
        </div>
        <figure class="infographic-frame">
          <span class="infographic-label">${t('detail.infographic.label')}</span>
          <button type="button" class="infographic-zoom" data-action="zoom-infographic" aria-label="${t('detail.infographic.zoom')} ${item.name}">
            <img src="${item.infographic}" alt="${t('detail.infographic.alt')} ${item.name}" loading="lazy" decoding="async" fetchpriority="low">
          </button>
          <figcaption>${t('detail.infographic.hint')}</figcaption>
        </figure>
      </section>

      <div class="detail-grid">
        <div class="detail-main">
          <div class="detail-block">
            <h3>${t('detail.what', { name: item.name })}</h3>
            <p>${item.description}</p>
          </div>

          <div class="detail-block detail-block--strategic">
            <div class="strategic-header">
              <h3>${t('detail.strategic')}</h3>
              <p class="strategic-sub">${t('detail.strategic.sub')}</p>
            </div>
            <div class="value-grid">
              ${renderStrategicValue(item.strategicValue)}
            </div>
          </div>

          <div class="detail-block">
            <h3>${t('detail.flow')}</h3>
            <div class="flow-steps">
              ${item.serviceFlow.map((s, i) => `
                <div class="flow-step">
                  <span class="flow-step-num">${i + 1}</span>
                  <h4>${s.step}</h4>
                  <p><strong>${s.agency}</strong> — ${s.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="detail-block">
            <h3>${t('detail.principles')}</h3>
            <ul class="principles-list">
              ${item.principles.map(p => `<li>${p}</li>`).join('')}
            </ul>
          </div>
        </div>

        <aside class="mobile-preview">
          <div class="mobile-preview-label">${t('detail.preview')}</div>
          <div class="phone-frame">
            <div class="phone-screen">
              <div class="phone-header">
                <span>${item.icon} ${item.name}</span>
                <span>🔔</span>
              </div>
              <div class="phone-welcome">
                <h5>${t('detail.welcome')}</h5>
                <p>${item.tagline}</p>
              </div>
              <div class="phone-grid">${features}</div>
              <div class="phone-nav">
                <span>${t('detail.phone.home')}</span>
                <span>${t('detail.phone.notify')}</span>
                <span>${t('detail.phone.profile')}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <div class="agencies-detail">
        <div class="agency-panel agency-panel--core">
          <div class="agency-panel-head">
            <span class="agency-panel-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M3 21h18"/><path d="M6 21V7l6-4 6 4v14"/></svg>
            </span>
            <h3>${t('detail.core')}</h3>
          </div>
          <div class="agency-panel-grid">
            ${AgencyDisplay.renderGrid(item.coreAgencies)}
          </div>
        </div>
        <div class="agency-panel agency-panel--support">
          <div class="agency-panel-head">
            <span class="agency-panel-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </span>
            <h3>${t('detail.support')}</h3>
          </div>
          <div class="agency-panel-grid">
            ${AgencyDisplay.renderGrid(item.supportAgencies)}
          </div>
        </div>
      </div>

      <div class="detail-principle">
        <span class="shield">★</span>
        <div>
          <strong>${t('detail.main')}</strong>
          <p>${item.mainPrinciple}</p>
        </div>
      </div>
    `;

    detailSection.style.cssText = themeStyle(item.theme);
    document.getElementById('home').classList.add('hidden');
    document.querySelector('.marquee-bar').classList.add('hidden');
    document.getElementById('initiatives').classList.add('hidden');
    document.getElementById('framework').classList.add('hidden');
    document.getElementById('business').classList.add('hidden');
    document.getElementById('agencies').classList.add('hidden');
    document.querySelector('.site-footer').classList.add('hidden');
    detailSection.classList.remove('hidden');
    document.body.classList.add('detail-view');
    document.title = t('page.title.detail', { name: item.name });
    window.scrollTo(0, 0);
  }

  function showHome({ updateRoute = true } = {}) {
    if (updateRoute) setRoute(null);

    detailSection.classList.add('hidden');
    detailSection.style.cssText = '';
    document.getElementById('home').classList.remove('hidden');
    document.querySelector('.marquee-bar').classList.remove('hidden');
    document.getElementById('initiatives').classList.remove('hidden');
    document.getElementById('framework').classList.remove('hidden');
    document.getElementById('business').classList.remove('hidden');
    document.getElementById('agencies').classList.remove('hidden');
    document.querySelector('.site-footer').classList.remove('hidden');
    document.body.classList.remove('detail-view');
    document.title = t('page.title');
    window.scrollTo(0, 0);
  }

  function handleRoute() {
    const id = getRouteId();
    if (id) {
      renderDetail(id, { updateRoute: false });
      return;
    }

    if (detailSection.classList.contains('hidden')) return;
    showHome({ updateRoute: false });
  }

  function renderAgencyPanel(item, active = false) {
    return `
        <div class="tab-panel ${active ? 'active' : ''}" data-panel="${item.id}">
          <div class="tab-agencies-grid">
            <div class="agency-panel agency-panel--core">
              <div class="agency-panel-head">
                <span class="agency-panel-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M3 21h18"/><path d="M6 21V7l6-4 6 4v14"/></svg>
                </span>
                <h3>${t('detail.tab.core', { name: item.name })}</h3>
              </div>
              <div class="agency-panel-grid">
                ${AgencyDisplay.renderGrid(item.coreAgencies)}
              </div>
            </div>
            <div class="agency-panel agency-panel--support">
              <div class="agency-panel-head">
                <span class="agency-panel-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </span>
                <h3>${t('detail.tab.support', { name: item.name })}</h3>
              </div>
              <div class="agency-panel-grid">
                ${AgencyDisplay.renderGrid(item.supportAgencies)}
              </div>
            </div>
          </div>
        </div>`;
  }

  function ensureAgencyPanel(tabId) {
    if (agenciesTabs.querySelector(`[data-panel="${tabId}"]`)) return;

    const raw = USE_CASES.find(c => c.id === tabId);
    if (!raw) return;

    agenciesTabs.insertAdjacentHTML('beforeend', renderAgencyPanel(getLocalizedUseCase(raw)));
  }

  function renderAgenciesTabs({ lazy = false } = {}) {
    const firstItem = getLocalizedUseCase(USE_CASES[0]);
    agenciesTabs.innerHTML = `
      <div class="init-benefits-nav agencies-tabs-nav" role="tablist">
        ${USE_CASES.map((raw, i) => {
          const item = getLocalizedUseCase(raw);
          const theme = item.theme ?? { primary: '#2563eb', light: '#eff6ff' };
          return `
          <button type="button" class="init-nav-btn ${i === 0 ? 'active' : ''}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" data-tab="${item.id}" style="--tab-primary:${theme.primary}; --tab-light:${theme.light}">
            <span class="init-nav-icon">${item.icon ?? '📋'}</span>
            <span class="init-nav-name">${item.name}</span>
          </button>`;
        }).join('')}
      </div>
      ${lazy
        ? renderAgencyPanel(firstItem, true)
        : USE_CASES.map((raw, i) => renderAgencyPanel(getLocalizedUseCase(raw), i === 0)).join('')}
    `;
  }

  function openInfographicLightbox(src, name) {
    if (!src) return;

    document.getElementById('infographicLightbox')?.remove();

    const overlay = document.createElement('div');
    overlay.id = 'infographicLightbox';
    overlay.className = 'infographic-lightbox';
    overlay.innerHTML = `
      <div class="infographic-lightbox-inner" role="dialog" aria-modal="true" aria-label="${t('detail.infographic.alt')} ${name}">
        <button type="button" class="lightbox-close" data-action="close-lightbox" aria-label="${t('lightbox.close')}">×</button>
        <p class="lightbox-title">${t('detail.infographic.alt')} ${name}</p>
        <img src="${src}" alt="${t('detail.infographic.alt')} ${name}">
      </div>
    `;

    overlay.addEventListener('click', e => {
      if (e.target === overlay || e.target.closest('[data-action="close-lightbox"]')) {
        overlay.remove();
        document.body.classList.remove('lightbox-open');
      }
    });

    document.body.appendChild(overlay);
    document.body.classList.add('lightbox-open');
  }

  function refreshAll() {
    renderInitiativeCards();
    renderAgenciesTabs({ lazy: false });
    const id = getRouteId();
    if (id && !detailSection.classList.contains('hidden')) {
      renderDetail(id, { updateRoute: false });
    } else {
      document.title = t('page.title');
    }
  }

  function initBenefitsTabs() {
    const nav = document.getElementById('initBenefitsNav');
    const stage = document.getElementById('stakeholderMatrix');
    const dots = document.getElementById('initBenefitsDots');
    if (!nav || !stage) return;

    function activate(tabId) {
      I18N.ensureBenefitPanel(tabId);

      nav.querySelectorAll('.init-nav-btn').forEach(btn => {
        const on = btn.dataset.initTab === tabId;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      stage.querySelectorAll('.init-panel').forEach(panel => {
        panel.classList.toggle('active', panel.dataset.initPanel === tabId);
      });
      dots?.querySelectorAll('.init-dot').forEach(dot => {
        dot.classList.toggle('active', dot.dataset.initTab === tabId);
      });
    }

    function handleClick(e) {
      const trigger = e.target.closest('[data-init-tab]');
      if (!trigger) return;
      activate(trigger.dataset.initTab);
    }

    nav.onclick = handleClick;
    dots && (dots.onclick = handleClick);
  }

  function bindEvents() {
    grid.addEventListener('click', e => {
      const link = e.target.closest('.card-btn');
      if (!link) return;
      e.preventDefault();
      renderDetail(link.dataset.id);
    });

    detailContent.addEventListener('click', e => {
      if (e.target.closest('[data-action="back"]')) {
        e.preventDefault();
        showHome();
        return;
      }

      const zoomBtn = e.target.closest('[data-action="zoom-infographic"]');
      if (zoomBtn) {
        const img = zoomBtn.querySelector('img');
        const name = img?.alt?.replace(new RegExp(`^${t('detail.infographic.alt')}\\s`), '') || 'Use Case';
        openInfographicLightbox(img?.src, name);
      }
    });

    document.querySelectorAll('[data-nav="home"]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        showHome();
      });
    });

    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.addEventListener('click', () => I18N.setLang(btn.dataset.lang));
    });

    window.onLanguageChange = () => {
      I18N.applyStatic();
      I18N.applyStaticSections();
      refreshAll();
      initBenefitsTabs();
    };

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        document.getElementById('infographicLightbox')?.remove();
        document.body.classList.remove('lightbox-open');
      }
    });

    window.addEventListener('hashchange', handleRoute);

    agenciesTabs.addEventListener('click', e => {
      const btn = e.target.closest('.init-nav-btn[data-tab]');
      if (!btn) return;
      const tabId = btn.dataset.tab;
      ensureAgencyPanel(tabId);
      agenciesTabs.querySelectorAll('.init-nav-btn[data-tab]').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      agenciesTabs.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      agenciesTabs.querySelector(`[data-panel="${tabId}"]`).classList.add('active');
    });

    navToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', mainNav.classList.contains('open'));
    });

    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    let scrollTicking = false;
    window.addEventListener('scroll', () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        siteHeader.classList.toggle('scrolled', window.scrollY > 20);
        scrollTicking = false;
      });
    }, { passive: true });

    registerServiceWorker();
  }

  const APP_CACHE_VERSION = '5';

  async function migrateAppCache() {
    const storageKey = 'govtech-cache-version';
    if (localStorage.getItem(storageKey) === APP_CACHE_VERSION) return false;

    localStorage.setItem(storageKey, APP_CACHE_VERSION);

    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(name => caches.delete(name)));
    }

    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map(reg => reg.unregister()));
    }

    return true;
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') return;

    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });

    window.addEventListener('load', () => {
      migrateAppCache().then(migrated => {
        if (migrated) {
          window.location.reload();
          return;
        }

        navigator.serviceWorker.register('./sw.js').then(reg => {
          reg.update();

          if (reg.waiting) {
            reg.waiting.postMessage('SKIP_WAITING');
          }

          reg.addEventListener('updatefound', () => {
            const worker = reg.installing;
            if (!worker) return;
            worker.addEventListener('statechange', () => {
              if (worker.state === 'installed' && navigator.serviceWorker.controller) {
                worker.postMessage('SKIP_WAITING');
              }
            });
          });
        }).catch(() => {});
      });
    });
  }

  function scheduleIdle(fn, timeout = 2000) {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(fn, { timeout });
    } else {
      setTimeout(fn, 1);
    }
  }

  function deferBelowFoldSections() {
    let done = false;
    const run = () => {
      if (done) return;
      done = true;
      I18N.applyStaticSections({ lazyBenefits: true });
      initBenefitsTabs();
      renderAgenciesTabs({ lazy: true });
      observer?.disconnect();
    };

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(entries => {
          if (entries.some(entry => entry.isIntersecting)) run();
        }, { rootMargin: '240px' })
      : null;

    ['#framework', '#business', '#agencies'].forEach(selector => {
      const el = document.querySelector(selector);
      if (el) observer?.observe(el);
    });

    scheduleIdle(run);
  }

  I18N.applyStatic();
  I18N.updateLangButtons();
  renderInitiativeCards();
  bindEvents();
  handleRoute();
  deferBelowFoldSections();
})();
