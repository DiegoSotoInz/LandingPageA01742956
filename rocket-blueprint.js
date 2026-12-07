(() => {
  "use strict";

  const MODEL_URL = "./data/modelo-teorico.json";

  function renderRocket(model) {
    const host = document.querySelector("#rocket-blueprint-host");
    if (!host) return;
    const stability = model.estabilidad;
    host.innerHTML = `
      <svg class="rocket-blueprint" data-custom-blueprint viewBox="0 0 940 270" role="img" aria-labelledby="rocket-title rocket-description" xmlns="http://www.w3.org/2000/svg">
        <title id="rocket-title">${model.identificacion.vehiculo}: arquitectura interna</title>
        <desc id="rocket-description">Cohete de ${model.geometria.largoTotalCm} centímetros, estable a ${stability.calibres} calibres. Ojiva, sensor, paracaídas plegado, masa adicional M1, centro de masa, centro de presión, motor, porta motor y aletas.</desc>
        <defs>
          <pattern id="rocket-paper" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="8" height="8" fill="#f2a76e"/><path d="M0 0V8" stroke="#fff0cf" stroke-width="3"/></pattern>
          <linearGradient id="rocket-motor" x2="0" y2="1"><stop stop-color="#d7c7a6"/><stop offset=".5" stop-color="#9e8a68"/><stop offset="1" stop-color="#e1d1b3"/></linearGradient>
        </defs>
        <text x="28" y="24" class="bp-kicker">${model.identificacion.vehiculo.toUpperCase()} · CORTE INTERNO</text>
        <text x="912" y="24" text-anchor="end" class="bp-kicker">ESTABILIDAD · ${stability.calibres} CALIBRES</text>
        <line x1="72" y1="127" x2="890" y2="127" stroke="#8fc8ff" stroke-opacity=".35" stroke-dasharray="5 5"/>
        <path d="M730 106 L816 55 L866 55 L866 106 Z M730 148 L816 199 L866 199 L866 148 Z" fill="#469aff" fill-opacity=".27" stroke="#8fc8ff" stroke-width="1.5"/>
        <path d="M106 127 Q132 106 188 106 L744 106 L744 148 L188 148 Q132 148 106 127 Z" fill="#f4f1e9" stroke="#8993a1" stroke-width="1.6"/>
        <path d="M106 127 Q132 106 188 106 L188 148 Q132 148 106 127 Z" fill="#e6e2d9" stroke="#8993a1" stroke-width="1"/>
        <line x1="188" y1="107" x2="188" y2="147" stroke="#a5a9ae"/><line x1="744" y1="107" x2="744" y2="147" stroke="#a5a9ae"/>
        <rect x="127" y="114" width="80" height="26" rx="5" fill="#20252c" stroke="#080a0d" stroke-width="2"/><rect x="164" y="120" width="33" height="14" rx="2" fill="#d5d8c6"/><text x="180" y="130" text-anchor="middle" font-family="monospace" font-size="8" fill="#172018">ESTES</text>
        <text x="153" y="82" text-anchor="middle" fill="#eaf2ff" font-family="Arial,sans-serif" font-size="11">Ojiva · PLA AERO</text><line x1="153" y1="86" x2="153" y2="111" stroke="#aab7ca"/>
        <path d="M430 111 Q438 105 446 111 L451 143 Q441 149 432 143 Z" fill="url(#rocket-paper)" stroke="#c77b49"/>
        <path d="M480 114 Q490 106 501 113 L513 109 L521 116 L532 112 L540 120 L535 134 L541 142 L529 147 L518 141 L507 147 L497 140 L486 145 L478 136 L483 126 Z" fill="#e8b8c2" fill-opacity=".83" stroke="#cf9ca8" stroke-width="1.2"/><path d="M484 118l12 22m0-25 12 27m0-28 11 25m0-23 10 18" stroke="#f8e4e7"/>
        <text x="440" y="80" text-anchor="middle" fill="#eaf2ff" font-family="Arial,sans-serif" font-size="10">M1 · papel ignífugo</text><line x1="440" y1="84" x2="440" y2="108" stroke="#aab7ca"/><text x="509" y="80" text-anchor="middle" fill="#eaf2ff" font-family="Arial,sans-serif" font-size="11">Paracaídas plegado</text><line x1="509" y1="84" x2="509" y2="108" stroke="#aab7ca"/>
        <circle cx="550" cy="127" r="9" fill="#fff" stroke="#111827" stroke-width="2"/><text x="550" y="130" text-anchor="middle" fill="#111827" font-family="Arial,sans-serif" font-size="8" font-weight="700">CM</text>
        <text x="550" y="96" text-anchor="middle" fill="#eaf2ff" font-family="Arial,sans-serif" font-size="10">CM ${stability.cmConMotorCm} cm · ${stability.cmMotorQuemadoCm} cm quemado</text>
        <circle cx="698" cy="127" r="9" fill="#fff" stroke="#dc2626" stroke-width="2"/><circle cx="698" cy="127" r="2.5" fill="#dc2626"/><text x="698" y="96" text-anchor="middle" fill="#f87171" font-family="Arial,sans-serif" font-size="10" font-weight="700">CP ${stability.cpDesdePuntaCm} cm</text>
        <rect x="720" y="102" width="130" height="50" rx="3" fill="#469aff" fill-opacity=".18" stroke="#8fc8ff" stroke-dasharray="4 3"/><rect x="744" y="114" width="100" height="26" rx="2" fill="url(#rocket-motor)" stroke="#6e6049" stroke-width="1.4"/><rect x="844" y="120" width="29" height="14" rx="2" fill="#b79b70" stroke="#756448"/>
        <text x="780" y="176" text-anchor="middle" fill="#eaf2ff" font-family="Arial,sans-serif" font-size="10">Porta motor · PLA AERO</text><text x="794" y="91" text-anchor="middle" fill="#eaf2ff" font-family="Arial,sans-serif" font-size="10">Estes ${model.motor.modelo} · ${model.motor.masaG} g</text>
        <text x="841" y="43" text-anchor="middle" fill="#eaf2ff" font-family="Arial,sans-serif" font-size="11">4 aletas · PLA</text><line x1="841" y1="47" x2="841" y2="54" stroke="#aab7ca"/>
        <text x="470" y="230" text-anchor="middle" fill="#a9b8cb" font-family="monospace" font-size="10">LARGO ${model.geometria.largoTotalCm} cm · MASA AL DESPEGUE ${model.identificacion.masaAlDespegueG} g · ${model.geometria.cuerpo.diametroExteriorCm} cm Ø</text>
      </svg>`;
    host.dataset.view = "cutaway";

    document.querySelectorAll('[data-layer]').forEach(button => {
      button.onclick = () => {
        document.querySelectorAll('[data-layer]').forEach(item => {
          const active = item === button;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', String(active));
        });
        host.querySelector('svg')?.classList.toggle('blueprint-exterior', button.dataset.layer === 'exterior');
        host.dataset.view = button.dataset.layer;
      };
    });
  }

  function updatePage(model) {
    const stripItems = document.querySelectorAll('.telemetry-strip .strip-item');
    const stripValues = [
      ["LARGO TOTAL", `${model.geometria.largoTotalCm} <small>cm</small>`, "Ojiva, cuerpo y componentes seleccionados"],
      ["MASA AL DESPEGUE", `${model.identificacion.masaAlDespegueG} <small>g</small>`, `Estabilidad: ${model.identificacion.estadoEstabilidad}`],
      ["PROPULSIÓN", `Estes ${model.motor.modelo}`, `${model.motor.impulsoNs} N·s · masa quemada ${model.motor.masaQuemadaG} g`],
      ["SITIO DE LANZAMIENTO", model.lanzamiento.sitio, `${model.lanzamiento.altitudMsnm} m s.n.m. · ${model.lanzamiento.temperaturaC} °C`]
    ];
    stripItems.forEach((item, index) => {
      const value = stripValues[index];
      if (!value) return;
      const kicker = item.querySelector('.mono-kicker');
      const strong = item.querySelector('strong');
      const note = item.querySelector('.strip-note');
      if (kicker) kicker.textContent = value[0];
      if (strong) strong.innerHTML = value[1];
      if (note) note.textContent = value[2];
    });

    const rocketSection = document.querySelector('#cohete');
    const intro = rocketSection?.querySelector('.section-intro');
    if (intro) intro.textContent = `Configuración activa: ${model.identificacion.vehiculo}. Vehículo ${model.identificacion.estadoEstabilidad.toLowerCase()} (${model.estabilidad.calibres} calibres), CM ${model.estabilidad.cmConMotorCm} cm con motor / ${model.estabilidad.cmMotorQuemadoCm} cm quemado y CP ${model.estabilidad.cpDesdePuntaCm} cm desde la punta.`;

    const specs = rocketSection?.querySelectorAll('.spec-panel');
    if (specs?.length) {
      const massTitle = specs[0].querySelector('.spec-panel-head .mono-value');
      if (massTitle) massTitle.textContent = `${model.identificacion.masaAlDespegueG} g TOTAL`;
      const bars = specs[0].querySelector('#mass-bars');
      if (bars) {
        const components = [
          ['Ojiva · PLA AERO', model.geometria.ojiva.masaG],
          ['Cuerpo · Opalina 120 g', model.geometria.cuerpo.masaTuboG],
          [`Aletas · PLA (${model.aletas.cantidad})`, model.aletas.masaTotalG],
          ['Porta motor · PLA AERO', model.geometria.portaMotor.masaG],
          ['Altímetro Estes', model.sensores.altimetro.masaG],
          ['Paracaídas', model.recuperacion.masaG],
          ['Papel retardante', model.masasAdicionales.M1.masaG],
          ['Cinta', model.masasAdicionales.cinta.masaG],
          ['Masa X', model.masasAdicionales.masaX.masaG],
          [`Motor Estes ${model.motor.modelo}`, model.motor.masaG]
        ];
        bars.innerHTML = components.map(([name, mass]) => `<div class="mass-row"><div class="mass-row-meta"><span>${name}</span><strong>${mass} g</strong></div></div>`).join('');
      }
      const footnote = specs[0].querySelector('.spec-footnote');
      if (footnote) footnote.textContent = `Desglose completo de componentes: ${model.identificacion.masaAlDespegueG} g al despegue. La masa total coincide con la suma de los componentes registrados en la simulación.`;

      const dl = specs[1].querySelector('.spec-dl');
      if (dl) {
        const rows = [
          ['Identificación y estabilidad', `${model.identificacion.vehiculo} · ${model.identificacion.estadoEstabilidad} · ${model.identificacion.masaAlDespegueG} g al despegue · ${model.estabilidad.calibres} calibres`],
          ['Ojiva', `${model.geometria.ojiva.material} · ${model.geometria.ojiva.forma} · ${model.geometria.ojiva.largoConMangaCm} cm con manga · Ø ${model.geometria.ojiva.diametroCm} cm · ${model.geometria.ojiva.masaG} g`],
          ['Cuerpo', `${model.geometria.cuerpo.material} · ${model.geometria.cuerpo.largoCm} cm · Ø ${model.geometria.cuerpo.diametroExteriorCm} cm · ${model.geometria.cuerpo.vueltas} vueltas · tubo ${model.geometria.cuerpo.masaTuboG} g`],
          ['Aletas', `${model.aletas.material} · ${model.aletas.cantidad} · A ${model.aletas.dimensionesCm.A} cm · B ${model.aletas.dimensionesCm.B} cm · C ${model.aletas.dimensionesCm.C} cm · D ${model.aletas.dimensionesCm.D} cm · ${model.aletas.masaTotalG} g`],
          ['Motor y porta motor', `Estes ${model.motor.modelo} · ${model.motor.masaG} g · impulso ${model.motor.impulsoNs} N·s · masa consumida ${model.motor.masaQuemadaG} g · porta motor PLA AERO ${model.geometria.portaMotor.masaG} g`],
          ['Altímetro', `Estes ${model.sensores.altimetro.masaG} g a ${model.sensores.altimetro.distanciaDesdeTaponCm} cm del tapón`],
          ['Recuperación', `Paracaídas ${model.recuperacion.forma.toLowerCase()} Ø ${model.recuperacion.diametroMm} mm · ${model.recuperacion.masaG} g · Cd ${model.recuperacion.cd} · líneas ${model.recuperacion.lineasMm} mm · despliegue por ${model.recuperacion.despliegue.toLowerCase()}`],
          ['Masas adicionales', `Total ${model.masasAdicionales.totalG} g · papel retardante ${model.masasAdicionales.M1.masaG} g · cinta ${model.masasAdicionales.cinta.masaG} g · Masa X ${model.masasAdicionales.masaX.masaG} g`],
          ['Lanzamiento', `${model.lanzamiento.sitio} · ${model.lanzamiento.altitudMsnm} m s.n.m. · ${model.lanzamiento.temperaturaC} °C · guía ${model.lanzamiento.largoGuiaM} m · Cd fijo ${model.lanzamiento.cdFijo} · ${model.lanzamiento.coordenadas.latitud}, ${model.lanzamiento.coordenadas.longitud}`],
          ['Vuelo estimado', `Apogeo ${model.vueloEstimado.apogeoM} m a ${model.vueloEstimado.tiempoApogeoS} s · velocidad máxima ${model.vueloEstimado.velocidadMaximaMps} m/s (${model.vueloEstimado.velocidadMaximaKmh} km/h) · aceleración máxima ${model.vueloEstimado.aceleracionMaximaG} g · descenso ${model.vueloEstimado.velocidadDescensoMps} m/s · aterrizaje ${model.vueloEstimado.tiempoAterrizajeS} s`]
        ];
        dl.innerHTML = rows.map(([term, value]) => `<div><dt>${term}</dt><dd>${value}</dd></div>`).join('');
      }
    }

    document.querySelectorAll('#charts-grid .chart-card p').forEach(caption => {
      caption.textContent = 'Gráfica integrada en el sitio; su correspondencia con esta configuración seleccionada aún no está validada en el archivo de simulación.';
    });
    const activeCaption = document.querySelector('#active-chart-caption');
    if (activeCaption) activeCaption.textContent = 'La configuración JSON no contiene las series numéricas de estas gráficas; las imágenes deben verificarse contra la simulación Hail Mary 1 antes de considerarse resultados confirmados.';
  }

  document.addEventListener('DOMContentLoaded', async () => {
    // Oculta solo el logotipo Rocket Tec de la esquina superior izquierda; conserva el de colaboración.
    const headerLogoStyle = document.createElement('style');
    headerLogoStyle.textContent = '.site-header .brand-partner{display:none!important}.site-header .brand-divider{display:none!important}';
    document.head.appendChild(headerLogoStyle);

    // Botones en columna para compartir el alto de la gráfica. El ancho fijo de la columna
    // conserva el ancho horizontal; la altura se reparte entre las cuatro opciones.
    const graphTabsStyle = document.createElement('style');
    graphTabsStyle.textContent = `
      #charts-focused {
        display: grid;
        grid-template-columns: 220px minmax(0, 1fr);
        align-items: stretch;
        gap: 1rem;
      }
      #charts-focused .chart-tabs {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: .65rem;
        width: 220px;
        min-width: 220px;
        height: 100%;
      }
      #charts-focused .chart-tab {
        flex: 1 1 0;
        min-height: 0;
        width: 100%;
      }
      #charts-focused .chart-stage { min-width: 0; }
      @media (max-width: 760px) {
        #charts-focused { grid-template-columns: 1fr; }
        #charts-focused .chart-tabs {
          width: 100%;
          min-width: 0;
          height: auto;
        }
        #charts-focused .chart-tab { min-height: 4.5rem; }
      }
    `;
    document.head.appendChild(graphTabsStyle);

    const host = document.querySelector('#rocket-blueprint-host');
    try {
      const response = await fetch(MODEL_URL, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`No se pudo cargar ${MODEL_URL}`);
      const model = await response.json();
      renderRocket(model);
      updatePage(model);
      const observer = new MutationObserver(() => {
        if (!host?.querySelector('[data-custom-blueprint]')) renderRocket(model);
      });
      if (host) observer.observe(host, { childList: true });
    } catch (error) {
      console.error('No fue posible cargar el modelo teórico seleccionado.', error);
      if (host) host.setAttribute('aria-label', 'No se pudo cargar el plano del cohete.');
    }
  });
})();
