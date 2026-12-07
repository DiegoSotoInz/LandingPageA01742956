/**
 * HAIL MARY × ROCKET TEC SINALOA 2026
 * Interacciones de la landing: reloj, cuenta regresiva, modelo, gráficas y navegación.
 */
(() => {
  "use strict";

  const CONFIG = {
    launch: "2026-12-02T07:00:00-07:00",
    model: "./Simulación-Cohete-Equipo-03.rpl.json",
    zone: "America/Mazatlan"
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const pad = value => String(value).padStart(2, "0");
  const fmt = value => Number(value || 0).toLocaleString("es-MX", { maximumFractionDigits: 1 });

  function initClockAndCountdown() {
    const clock = $("#culiacan-clock");
    const target = new Date(CONFIG.launch).getTime();
    const days = $("#cd-days"), hours = $("#cd-hours"), minutes = $("#cd-minutes"), seconds = $("#cd-seconds");
    const prefix = $("#cd-prefix"), badge = $("#countdown-state-badge"), message = $("#countdown-status-msg");

    const updateClock = () => {
      if (clock) clock.textContent = new Intl.DateTimeFormat("es-MX", {
        timeZone: CONFIG.zone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      }).format(new Date());
    };
    const updateCountdown = () => {
      const diff = target - Date.now();
      if (!days || !hours || !minutes || !seconds) return;
      if (diff <= 0) {
        days.textContent = hours.textContent = minutes.textContent = seconds.textContent = "00";
        if (prefix) prefix.textContent = "T+";
        if (badge) badge.textContent = "VENTANA ALCANZADA";
        if (message) message.textContent = "La fecha objetivo del lanzamiento ha llegado (hora de Culiacán).";
        return;
      }
      const total = Math.floor(diff / 1000);
      days.textContent = pad(Math.floor(total / 86400));
      hours.textContent = pad(Math.floor((total % 86400) / 3600));
      minutes.textContent = pad(Math.floor((total % 3600) / 60));
      seconds.textContent = pad(total % 60);
      if (prefix) prefix.textContent = "T−";
      if (badge) badge.textContent = "PRE-LANZAMIENTO";
    };
    updateClock();
    updateCountdown();
    window.setInterval(updateClock, 1000);
    window.setInterval(updateCountdown, 1000);
  }

  const subsystemDescriptions = {
    nose: ["Ojiva", "Geometría ogival de PLA Aero; longitud de 60 mm y diámetro nominal de 28 mm."],
    body: ["Fuselaje", "Cuerpo principal de 215.9 mm de longitud y 28 mm de diámetro, fabricado con recubrimiento de papel de 120 gsm."],
    fins: ["Aletas", "Cuatro aletas de PLA con cuerda raíz de 60 mm, cuerda de punta de 20 mm y envergadura de 20 mm."],
    motor: ["Motor y soporte", "Motor Estes A10-3T de 8.0 g, con 3.0 g de propelente; soporte de motor de PLA Aero."],
    recovery: ["Recuperación", "Paracaídas octagonal de 282 mm, Cd 0.75, cuerdas de 380 mm y despliegue por eyección."],
    altimeter: ["Altímetro", "Altímetro Estes de 12 g ubicado en la estación longitudinal de 62.5 mm."],
    extras: ["Protección", "Papel retardante de 1.0 g, ubicado en la estación longitudinal de 187.9 mm."]
  };

  function renderBlueprint(model) {
    const host = $("#rocket-blueprint-host");
    if (!host) return;
    const d = model?.design || {};
    const nose = d.nose || { length: 60, diameter: 28, mass: 3.9 };
    const body = d.body || { length: 215.9, diameter: 28, mass: 7.6 };
    const totalLength = Number(nose.length || 60) + Number(body.length || 215.9);
    const scale = 2.35;
    const x0 = 82, yMid = 178, nosePx = nose.length * scale, bodyPx = body.length * scale;
    const bodyH = 28 * scale, xShoulder = x0 + nosePx, xEnd = xShoulder + bodyPx;
    const dimY = 285;

    host.innerHTML = `
      <svg class="rocket-blueprint" viewBox="0 0 940 370" role="img" aria-label="Plano lateral del cohete HAIL MARY con cotas y componentes internos">
        <defs>
          <pattern id="blue-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#24446b" stroke-opacity=".42" stroke-width=".7"/></pattern>
          <linearGradient id="rocket-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8fc8ff" stop-opacity=".22"/><stop offset="1" stop-color="#469aff" stop-opacity=".05"/></linearGradient>
        </defs>
        <rect width="940" height="370" fill="url(#blue-grid)"/>
        <text x="28" y="28" class="bp-kicker">HAIL MARY / VISTA LATERAL</text>
        <text x="910" y="28" text-anchor="end" class="bp-kicker">MODELO TEÓRICO · mm</text>
        <line x1="50" y1="${yMid}" x2="890" y2="${yMid}" class="bp-centerline"/>
        <g class="rocket-outline">
          <path d="M${x0} ${yMid - bodyH / 2} Q${x0 + nosePx * .45} ${yMid - bodyH / 2 - 2} ${xShoulder} ${yMid - bodyH / 2} L${xEnd} ${yMid - bodyH / 2} L${xEnd} ${yMid + bodyH / 2} L${xShoulder} ${yMid + bodyH / 2} Q${x0 + nosePx * .45} ${yMid + bodyH / 2 + 2} ${x0} ${yMid + bodyH / 2} Z" fill="url(#rocket-fill)" stroke="#8fc8ff" stroke-width="2"/>
          <path d="M${xEnd - 46} ${yMid + bodyH / 2 - 2} L${xEnd - 72} ${yMid + bodyH / 2 + 48} L${xEnd - 20} ${yMid + bodyH / 2 + 48} L${xEnd - 7} ${yMid + bodyH / 2 - 2}" fill="#469aff" fill-opacity=".12" stroke="#8fc8ff" stroke-width="1.5"/>
          <path d="M${xEnd - 46} ${yMid - bodyH / 2 + 2} L${xEnd - 72} ${yMid - bodyH / 2 - 48} L${xEnd - 20} ${yMid - bodyH / 2 - 48} L${xEnd - 7} ${yMid - bodyH / 2 + 2}" fill="#469aff" fill-opacity=".12" stroke="#8fc8ff" stroke-width="1.5"/>
          <line x1="${xShoulder}" y1="${yMid - bodyH / 2}" x2="${xShoulder}" y2="${yMid + bodyH / 2}" class="bp-joint"/>
        </g>
        <g class="bp-internals">
          <rect x="${xShoulder + 12}" y="${yMid - 17}" width="38" height="34" rx="2" class="bp-part bp-part--nose"/>
          <rect x="${xShoulder + 63}" y="${yMid - 22}" width="23" height="44" rx="2" class="bp-part bp-part--altimeter"/>
          <rect x="${xShoulder + 112}" y="${yMid - 17}" width="90" height="34" rx="2" class="bp-part bp-part--recovery"/>
          <rect x="${xEnd - 58}" y="${yMid - 15}" width="52" height="30" rx="2" class="bp-part bp-part--motor"/>
          <text x="${xShoulder + 31}" y="${yMid + 4}" text-anchor="middle" class="bp-label">CARGA</text>
          <text x="${xShoulder + 74}" y="${yMid + 4}" text-anchor="middle" class="bp-label">ALT.</text>
          <text x="${xShoulder + 157}" y="${yMid + 4}" text-anchor="middle" class="bp-label">RECUP.</text>
          <text x="${xEnd - 32}" y="${yMid + 4}" text-anchor="middle" class="bp-label">MOTOR</text>
        </g>
        <g class="bp-dimensions">
          <line x1="${x0}" y1="${dimY}" x2="${xEnd}" y2="${dimY}" class="bp-dim"/>
          <line x1="${x0}" y1="${dimY - 7}" x2="${x0}" y2="${dimY + 7}" class="bp-dim"/>
          <line x1="${xEnd}" y1="${dimY - 7}" x2="${xEnd}" y2="${dimY + 7}" class="bp-dim"/>
          <text x="${(x0 + xEnd) / 2}" y="${dimY - 10}" text-anchor="middle" class="bp-dim-label">LONGITUD TOTAL ${fmt(totalLength)} mm</text>
          <line x1="${x0}" y1="115" x2="${xShoulder}" y2="115" class="bp-dim"/>
          <text x="${(x0 + xShoulder) / 2}" y="105" text-anchor="middle" class="bp-small">${fmt(nose.length)} mm · OJIVA</text>
          <line x1="${xShoulder}" y1="115" x2="${xEnd}" y2="115" class="bp-dim"/>
          <text x="${(xShoulder + xEnd) / 2}" y="105" text-anchor="middle" class="bp-small">${fmt(body.length)} mm · FUSELAJE</text>
        </g>
        <text x="28" y="340" class="bp-small">Ø ${fmt(body.diameter || 28)} mm · ${Number(d.fins?.count || 4)} ALETAS · MOTOR ${d.motor?.id || "A10-3T"}</text>
        <text x="910" y="340" text-anchor="end" class="bp-small">ESCALA VISUAL PROPORCIONAL</text>
      </svg>`;
    host.dataset.view = "cutaway";

    const layerButtons = $$('[data-layer]');
    layerButtons.forEach(button => button.addEventListener('click', () => {
      const mode = button.dataset.layer;
      layerButtons.forEach(item => {
        item.classList.toggle('is-active', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
      const internals = $('.bp-internals', host);
      if (internals) internals.style.display = mode === 'cutaway' ? '' : 'none';
      host.dataset.view = mode;
    }));
    const dimensions = $('[data-toggle="dimensions"]');
    dimensions?.addEventListener('click', () => {
      const visible = dimensions.getAttribute('aria-pressed') !== 'true';
      dimensions.setAttribute('aria-pressed', String(visible));
      dimensions.classList.toggle('is-active', visible);
      const group = $('.bp-dimensions', host);
      if (group) group.style.display = visible ? '' : 'none';
    });
  }

  function renderMasses(model) {
    const host = $('#mass-bars');
    if (!host) return;
    const d = model?.design || {};
    const parts = [
      ['Ojiva', d.nose?.mass ?? 3.9], ['Fuselaje', d.body?.mass ?? 7.6], ['Aletas', d.fins?.mass ?? 2.6],
      ['Soporte de motor', d.motorMount?.mass ?? 3.1], ['Recuperación', d.recovery?.mass ?? 1.9],
      ['Altímetro', d.altimeter?.mass ?? 12], ['Papel retardante', d.extras?.reduce((sum, item) => sum + Number(item.mass || 0), 0) ?? 1],
      ['Motor', d.motor?.mass ?? 8]
    ];
    const total = parts.reduce((sum, item) => sum + Number(item[1]), 0);
    host.innerHTML = parts.map(([name, mass]) => `
      <div class="mass-row">
        <div class="mass-row-meta"><span>${name}</span><strong>${fmt(mass)} g</strong></div>
        <div class="mass-track"><span class="mass-fill" style="width:${total ? (mass / total * 100).toFixed(1) : 0}%"></span></div>
      </div>`).join('');
  }

  function renderSubsystems() {
    const selector = $('#subsystem-selector'), detail = $('#subsystem-detail');
    if (!selector || !detail) return;
    const keys = Object.keys(subsystemDescriptions);
    selector.innerHTML = keys.map((key, index) => `<button type="button" class="subsystem-btn${index === 0 ? ' is-active' : ''}" role="tab" aria-selected="${index === 0}" data-subsystem="${key}">${subsystemDescriptions[key][0]}</button>`).join('');
    const show = key => {
      const [title, description] = subsystemDescriptions[key];
      detail.innerHTML = `<span class="mono-kicker">SUBSISTEMA / ${title.toUpperCase()}</span><p>${description}</p>`;
      $$('.subsystem-btn', selector).forEach(button => {
        const active = button.dataset.subsystem === key;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-selected', String(active));
      });
    };
    selector.addEventListener('click', event => {
      const button = event.target.closest('[data-subsystem]');
      if (button) show(button.dataset.subsystem);
    });
    show(keys[0]);
  }

  function initCharts() {
    const charts = {
      posicion: { src: 'Posición-s-t (1).png', title: 'Posición s(t)', tag: 'SIMULACIÓN TEÓRICA // CINEMÁTICA', caption: 'Evolución de la posición vertical durante el ascenso, apogeo y descenso.' },
      velocidad: { src: 'Velocidad-v-t (1).png', title: 'Velocidad v(t)', tag: 'SIMULACIÓN TEÓRICA // CINEMÁTICA', caption: 'Velocidad vertical durante las fases propulsada, inercial y de recuperación.' },
      aceleracion: { src: 'Aceleración-dv-dt (1).png', title: 'Aceleración dv/dt', tag: 'SIMULACIÓN TEÓRICA // DINÁMICA', caption: 'Aceleración resultante del vehículo durante el perfil simulado.' },
      fuerzas: { src: 'Fuerzas-y-suma-de-fuerzas-ΣF (1).png', title: 'Fuerzas y ΣF', tag: 'SIMULACIÓN TEÓRICA // DINÁMICA', caption: 'Descomposición de fuerzas y suma resultante del modelo.' }
    };
    const img = $('#active-chart-img'), title = $('#active-chart-title'), tag = $('#active-chart-tag'), caption = $('#active-chart-caption');
    const openLightbox = key => {
      const item = charts[key];
      if (!item) return;
      const box = $('#chart-lightbox'), lightImg = $('#lightbox-img');
      if (!box || !lightImg) return;
      lightImg.src = encodeURI(item.src);
      lightImg.alt = item.title;
      $('#lightbox-title').textContent = item.title;
      $('#lightbox-caption').textContent = item.caption;
      box.hidden = false;
      document.body.classList.add('lightbox-open');
      $('[data-close-lightbox]', box)?.focus();
    };
    const selectChart = key => {
      const item = charts[key];
      if (!item) return;
      if (img) { img.src = encodeURI(item.src); img.alt = item.title; }
      if (title) title.textContent = item.title;
      if (tag) tag.textContent = item.tag;
      if (caption) caption.textContent = item.caption;
      $$('.chart-tab').forEach(button => {
        const active = button.dataset.chartId === key;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-selected', String(active));
      });
      $('#open-lightbox-btn')?.setAttribute('data-current-chart', key);
    };
    $$('.chart-tab').forEach(button => button.addEventListener('click', () => selectChart(button.dataset.chartId)));
    $$('[data-chart-view]').forEach(button => button.addEventListener('click', () => {
      const grid = button.dataset.chartView === 'grid';
      $('#charts-focused')?.toggleAttribute('hidden', grid);
      $('#charts-grid')?.toggleAttribute('hidden', !grid);
      $$('[data-chart-view]').forEach(item => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
    }));
    $('#open-lightbox-btn')?.addEventListener('click', () => openLightbox($('#open-lightbox-btn').dataset.currentChart || 'posicion'));
    $$('[data-zoom-chart]').forEach(button => button.addEventListener('click', () => openLightbox(button.dataset.zoomChart)));
    const close = () => {
      const box = $('#chart-lightbox');
      if (box) box.hidden = true;
      document.body.classList.remove('lightbox-open');
    };
    $$('[data-close-lightbox]').forEach(element => element.addEventListener('click', close));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !$('#chart-lightbox')?.hidden) close();
    });
    selectChart('posicion');
  }


  function initTeamGallery() {
    const gallery = $('#team-group-carousel');
    const image = $('#team-group-image', gallery);
    const label = $('#team-group-label', gallery);
    if (!gallery || !image || !label) return;

    const photos = [
      { src: 'equipo-grupal.jpg', alt: 'Equipo HAIL MARY antes del lanzamiento', label: 'Antes del lanzamiento' },
      { src: 'equipo-grupal2.png', alt: 'Equipo HAIL MARY después del lanzamiento', label: 'Después del lanzamiento' }
    ];
    let activeIndex = 0;

    const showPhoto = nextIndex => {
      activeIndex = (nextIndex + photos.length) % photos.length;
      const photo = photos[activeIndex];
      image.src = photo.src;
      image.alt = photo.alt;
      label.textContent = photo.label;
    };

    $('[data-team-prev]', gallery)?.addEventListener('click', () => showPhoto(activeIndex - 1));
    $('[data-team-next]', gallery)?.addEventListener('click', () => showPhoto(activeIndex + 1));
    showPhoto(0);
  }

  function initNavigation() {
    const toggle = $('#nav-toggle'), nav = $('#main-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') !== 'true';
        toggle.setAttribute('aria-expanded', String(open));
        nav.classList.toggle('is-open', open);
      });
      $$('a', nav).forEach(link => link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }));
    }
    const links = $$('.main-nav a');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          links.forEach(link => link.classList.toggle('is-active', link.hash === `#${entry.target.id}`));
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      links.forEach(link => {
        const section = $(link.hash);
        if (section) observer.observe(section);
      });
    }
  }

  function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(element => element.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .08 });
    items.forEach(element => observer.observe(element));
  }

  async function loadModel() {
    try {
      const response = await fetch(encodeURI(CONFIG.model), { cache: 'no-cache' });
      if (!response.ok) throw new Error('No se pudo cargar el modelo');
      const model = await response.json();
      renderBlueprint(model);
      renderMasses(model);
    } catch (error) {
      console.warn('HAIL MARY: se utiliza el plano y balance de masas de respaldo.', error);
      renderBlueprint({ design: {} });
      renderMasses({ design: {} });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initClockAndCountdown();
    initNavigation();
    initReveal();
    initTeamGallery();
    initCharts();
    renderSubsystems();
    loadModel();
  });
})();
