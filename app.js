/**
 * HAIL MARY × ROCKET TEC SINALOA 2026
 * Interacciones de la landing: reloj, cuenta regresiva, modelo, gráficas y navegación.
 */
(() => {
  "use strict";

  const CONFIG = {
    launch: "2026-12-04T11:32:00-07:00",
    model: "./data/modelo-teorico.json",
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
        const elapsed = Math.floor(Math.abs(diff) / 1000);
        days.textContent = pad(Math.floor(elapsed / 86400));
        hours.textContent = pad(Math.floor((elapsed % 86400) / 3600));
        minutes.textContent = pad(Math.floor((elapsed % 3600) / 60));
        seconds.textContent = pad(elapsed % 60);
        if (prefix) prefix.textContent = "T+";
        if (badge) badge.textContent = "MISIÓN COMPLETADA";
        if (message) message.textContent = "Lanzamiento realizado el 4 de diciembre de 2026 a las 11:32 (Sinaloa). El cohete fue recuperado completo.";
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
    nose: ["Ojiva", "Ojiva ojival de PLA AERO; 9 cm de longitud con manga, 2.8 cm de diámetro y masa de 3.9 g."],
    body: ["Fuselaje", "Cuerpo de Opalina de 120 g; 21.6 cm de largo, 2.8 cm de diámetro exterior, 3.2 vueltas y masa de tubo de 13.7 g."],
    fins: ["Aletas", "Cuatro aletas de PLA, masa total de 2.6 g. Dimensiones registradas: A 6 cm, B 2 cm, C 2 cm y D 4 cm."],
    motor: ["Motor y soporte", "Motor Estes A10-3T de 8 g; impulso reportado de 2 N·s y masa consumida de 5 g. Porta motor de PLA AERO de 3.1 g."],
    recovery: ["Recuperación", "Paracaídas octagonal de 282 mm; masa de 2.3 g, Cd 0.75, líneas de 380 mm y despliegue por eyección."],
    altimeter: ["Altímetro", "Altímetro Estes de 9.2 g, ubicado a 6.25 cm del tapón."],
    extras: ["Masas adicionales", "Masa adicional total de 2.4 g: papel retardante 1 g a 19.89 cm de la base, cinta 0.5 g a 15.59 cm y Masa X 0.9 g a 16.19 cm."]
  };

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
      posicion: { src: 'Posición-s-t (1).png', title: 'Posición s(t)', tag: 'PREDICCIÓN · MATLAB / SIMULACIÓN', caption: 'Posición vertical calculada en MATLAB durante el ascenso, apogeo y descenso. Resultado de simulación, no medición experimental.' },
      velocidad: { src: 'Velocidad-v-t (1).png', title: 'Velocidad v(t)', tag: 'PREDICCIÓN · MATLAB / SIMULACIÓN', caption: 'Velocidad vertical calculada en MATLAB a lo largo del perfil simulado. Resultado de simulación, no medición experimental.' },
      aceleracion: { src: 'Aceleración-dv-dt (1).png', title: 'Aceleración dv/dt', tag: 'PREDICCIÓN · MODELO TEÓRICO', caption: 'Aceleración calculada por el modelo teórico. Es una predicción, no una medición experimental del vuelo.' },
      fuerzas: { src: 'Fuerzas-y-suma-de-fuerzas-ΣF (1).png', title: 'Fuerzas y ΣF', tag: 'PREDICCIÓN · MODELO TEÓRICO', caption: 'Descomposición de fuerzas calculada por el modelo teórico. Es una predicción, no una medición experimental del vuelo.' }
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

  /** Convierte las listas largas de proceso en un explorador con detalle y menú lateral. */
  function initProcessExplorers() {
    const sections = ['#desarrollo', '#fabricacion', '#campana', '#resultados', '#aprendizajes', '#documentacion'];
    sections.forEach(sectionSelector => {
      $$(`${sectionSelector} .process-list`).forEach((list, listIndex) => {
        const items = Array.from(list.children).filter(item => item.matches('.process-item'));
        if (items.length < 2 || list.dataset.explorerReady === 'true') return;

        const records = items.map((item, index) => {
          const heading = $('.process-content h3', item);
          const tag = $('.process-tag', item);
          const step = $('.process-step', item);
          const content = $('.process-content', item);
          return {
            title: heading?.textContent.trim() || `Apartado ${index + 1}`,
            tag: tag?.textContent.trim() || 'DETALLE',
            step: step?.textContent.trim() || String(index + 1).padStart(2, '0'),
            html: content?.innerHTML || item.innerHTML
          };
        });

        const explorer = document.createElement('div');
        explorer.className = 'process-explorer';
        explorer.innerHTML = `
          <div class="process-explorer-detail" aria-live="polite">
            <span class="process-explorer-kicker"></span>
            <div class="process-explorer-content"></div>
          </div>
          <nav class="process-explorer-menu" aria-label="Elegir apartado"></nav>`;
        const menu = $('.process-explorer-menu', explorer);
        const detail = $('.process-explorer-detail', explorer);
        const content = $('.process-explorer-content', explorer);

        records.forEach((record, index) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'process-explorer-option';
          button.setAttribute('aria-pressed', String(index === 0));
          button.innerHTML = `<span class="process-explorer-option-number">${record.step}</span><span class="process-explorer-option-label"><strong>${record.title}</strong><small>${record.tag}</small></span><span class="process-explorer-chevron" aria-hidden="true">›</span>`;
          button.addEventListener('click', () => showRecord(index));
          menu.appendChild(button);
        });

        function showRecord(index) {
          const record = records[index];
          $('.process-explorer-kicker', detail).textContent = `${record.step} / ${record.tag}`;
          content.innerHTML = record.html;
          $$('.process-explorer-option', menu).forEach((button, buttonIndex) => {
            const active = buttonIndex === index;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', String(active));
          });
        }

        list.before(explorer);
        list.hidden = true;
        list.dataset.explorerReady = 'true';
        showRecord(0);
      });
    });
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

  document.addEventListener('DOMContentLoaded', () => {
    initClockAndCountdown();
    initNavigation();
    initReveal();
    initTeamGallery();
    initCharts();
    renderSubsystems();
    initProcessExplorers();
  });
})();
