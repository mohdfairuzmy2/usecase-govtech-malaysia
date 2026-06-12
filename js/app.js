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

  function renderInitiativeCards() {
    grid.innerHTML = USE_CASES.map((uc, i) => `
      <article class="initiative-card" data-id="${uc.id}" style="--card-delay:${i * 0.06}s">
        <div class="card-accent-bar"></div>
        <div class="card-top">
          <div class="card-icon" aria-hidden="true">${ICONS[uc.id] || uc.icon}</div>
          <span class="card-badge">${uc.badge}</span>
        </div>
        <div class="card-body">
          <h3>${uc.name}</h3>
          <p class="tagline">${uc.tagline}</p>
          <p class="card-desc">${uc.summary}</p>
        </div>
        <div class="card-meta">
          <span class="meta-chip">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            ${uc.serviceFlow.length} Aliran
          </span>
          <span class="meta-chip">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>
            ${uc.coreAgencies.length} Agensi
          </span>
        </div>
        <div class="card-footer">
          <button type="button" class="card-btn" data-id="${uc.id}">
            Lihat Butiran
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      </article>
    `).join('');
  }

  function renderDetail(id) {
    const uc = USE_CASES.find(c => c.id === id);
    if (!uc) return;

    const features = uc.mobileFeatures.map(f => `
      <div class="phone-feature">
        <div class="pf-icon">${f.icon}</div>
        <span>${f.label}</span>
      </div>
    `).join('');

    detailContent.innerHTML = `
      <a class="detail-back" data-action="back">← Kembali ke Senarai</a>

      <div class="detail-header">
        <div class="detail-header-content">
          <span class="card-badge">${uc.badge}</span>
          <h1>${uc.name}</h1>
          <p class="tagline">${uc.tagline}</p>
          <p class="summary">${uc.description}</p>
        </div>
        <div class="detail-icon-large">${ICONS[uc.id] || uc.icon}</div>
      </div>

      <div class="detail-grid">
        <div class="detail-main">
          <div class="detail-block">
            <h3>Apakah ${uc.name}?</h3>
            <p>${uc.description}</p>
          </div>

          <div class="detail-block">
            <h3>Nilai Strategik</h3>
            <div class="value-grid">
              ${uc.strategicValue.map(v => `
                <div class="value-item">
                  <div class="value-icon">${v.title.charAt(0)}</div>
                  <h4>${v.title}</h4>
                  <p>${v.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="detail-block">
            <h3>Aliran Perkhidmatan</h3>
            <div class="flow-steps">
              ${uc.serviceFlow.map((s, i) => `
                <div class="flow-step">
                  <span class="flow-step-num">${i + 1}</span>
                  <h4>${s.step}</h4>
                  <p><strong>${s.agency}</strong> — ${s.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="detail-block">
            <h3>Prinsip Pelaksanaan</h3>
            <ul class="principles-list">
              ${uc.principles.map(p => `<li>${p}</li>`).join('')}
            </ul>
          </div>
        </div>

        <aside class="mobile-preview">
          <div class="mobile-preview-label">Sneak Preview Prototaip</div>
          <div class="phone-frame">
            <div class="phone-screen">
              <div class="phone-header">
                <span>${uc.icon} ${uc.name}</span>
                <span>🔔</span>
              </div>
              <div class="phone-welcome">
                <h5>Selamat datang!</h5>
                <p>${uc.tagline}</p>
              </div>
              <div class="phone-grid">${features}</div>
              <div class="phone-nav">
                <span>Utama</span>
                <span>Notifikasi</span>
                <span>Profil</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <div class="agencies-detail">
        <div class="agency-box">
          <div class="agency-box-header teal">Agensi Teras</div>
          <div class="agency-box-body">
            ${uc.coreAgencies.map(a => `
              <div class="agency-item">
                <div class="ai-icon">${a.icon}</div>
                <span>${a.name}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="agency-box">
          <div class="agency-box-header navy">Agensi Sokongan / Pelaksanaan Bertahap</div>
          <div class="agency-box-body">
            ${uc.supportAgencies.map(a => `
              <div class="agency-item">
                <div class="ai-icon">${a.icon}</div>
                <span>${a.name}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="detail-principle">
        <span class="shield">★</span>
        <div>
          <strong>Prinsip Utama</strong>
          <p>${uc.mainPrinciple}</p>
        </div>
      </div>
    `;

    document.getElementById('initiatives').classList.add('hidden');
    document.getElementById('framework').classList.add('hidden');
    document.getElementById('agencies').classList.add('hidden');
    detailSection.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showHome() {
    detailSection.classList.add('hidden');
    document.getElementById('initiatives').classList.remove('hidden');
    document.getElementById('framework').classList.remove('hidden');
    document.getElementById('agencies').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderAgenciesTabs() {
    agenciesTabs.innerHTML = `
      <div class="agencies-tabs-nav">
        ${USE_CASES.map((uc, i) => `
          <button class="tab-btn ${i === 0 ? 'active' : ''}" data-tab="${uc.id}">
            <span class="tab-dot"></span>${uc.name}
          </button>
        `).join('')}
      </div>
      ${USE_CASES.map((uc, i) => `
        <div class="tab-panel ${i === 0 ? 'active' : ''}" data-panel="${uc.id}">
          <div class="tab-agencies-grid">
            <div class="agency-box">
              <div class="agency-box-header teal">Agensi Teras — ${uc.name}</div>
              <div class="agency-box-body">
                ${uc.coreAgencies.map(a => `
                  <div class="agency-item">
                    <div class="ai-icon">${a.icon}</div>
                    <span>${a.name}</span>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="agency-box">
              <div class="agency-box-header navy">Agensi Sokongan — ${uc.name}</div>
              <div class="agency-box-body">
                ${uc.supportAgencies.map(a => `
                  <div class="agency-item">
                    <div class="ai-icon">${a.icon}</div>
                    <span>${a.name}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `).join('')}
    `;
  }

  function bindEvents() {
    grid.addEventListener('click', e => {
      const card = e.target.closest('.initiative-card');
      const btn = e.target.closest('.card-btn');
      const id = card?.dataset.id || btn?.dataset.id;
      if (id) renderDetail(id);
    });

    detailContent.addEventListener('click', e => {
      if (e.target.closest('[data-action="back"]')) showHome();
    });

    document.querySelectorAll('[data-nav="home"]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        showHome();
      });
    });

    agenciesTabs.addEventListener('click', e => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      const tabId = btn.dataset.tab;
      agenciesTabs.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      agenciesTabs.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      agenciesTabs.querySelector(`[data-panel="${tabId}"]`).classList.add('active');
    });

    navToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });

    window.addEventListener('scroll', () => {
      siteHeader.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  renderInitiativeCards();
  renderAgenciesTabs();
  bindEvents();
})();
