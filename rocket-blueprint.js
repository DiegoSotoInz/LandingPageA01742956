(() => {
  "use strict";

  function renderRocketReference() {
    const host = document.querySelector("#rocket-blueprint-host");
    if (!host || host.querySelector("[data-custom-blueprint]")) return;

    host.innerHTML = `
      <svg class="rocket-blueprint" data-custom-blueprint viewBox="0 0 940 240" role="img" aria-labelledby="rocket-title rocket-description" xmlns="http://www.w3.org/2000/svg">
        <title id="rocket-title">Arquitectura interna del cohete HAIL MARY</title>
        <desc id="rocket-description">Vista lateral con ojiva y altímetro Estes, papel ignífugo, paracaídas, centro de masa, centro de presión, motor y aletas.</desc>
        <defs>
          <pattern id="rocket-paper" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="8" height="8" fill="#f2a76e"/><path d="M0 0V8" stroke="#fff0cf" stroke-width="3"/></pattern>
          <linearGradient id="rocket-motor" x2="0" y2="1"><stop stop-color="#d7c7a6"/><stop offset=".5" stop-color="#9e8a68"/><stop offset="1" stop-color="#e1d1b3"/></linearGradient>
        </defs>
        <line x1="70" y1="112" x2="890" y2="112" stroke="#8fc8ff" stroke-opacity=".35" stroke-dasharray="5 5"/>
        <path d="M730 91 L816 40 L866 40 L866 91 Z M730 133 L816 184 L866 184 L866 133 Z" fill="#469aff" fill-opacity=".27" stroke="#8fc8ff" stroke-width="1.5"/>
        <path d="M106 112 Q132 91 188 91 L744 91 L744 133 L188 133 Q132 133 106 112 Z" fill="#f4f1e9" stroke="#8993a1" stroke-width="1.6"/>
        <path d="M106 112 Q132 91 188 91 L188 133 Q132 133 106 112 Z" fill="#e6e2d9" stroke="#8993a1" stroke-width="1"/>
        <line x1="188" y1="92" x2="188" y2="132" stroke="#a5a9ae"/><line x1="744" y1="92" x2="744" y2="132" stroke="#a5a9ae"/>
        <rect x="127" y="99" width="95" height="26" rx="5" fill="#20252c" stroke="#080a0d" stroke-width="2"/><rect x="172" y="105" width="37" height="14" rx="2" fill="#d5d8c6"/><text x="190" y="115" text-anchor="middle" font-family="monospace" font-size="8" fill="#172018">0000</text><circle cx="158" cy="112" r="5" fill="#d8d9d4" stroke="#555"/>
        <text x="153" y="74" text-anchor="middle" fill="#eaf2ff" font-family="Arial,sans-serif" font-size="12">Ojiva + altímetro Estes</text><line x1="153" y1="78" x2="153" y2="96" stroke="#aab7ca"/>
        <path d="M430 96 Q438 90 446 96 L451 128 Q441 134 432 128 Z" fill="url(#rocket-paper)" stroke="#c77b49"/>
        <path d="M480 99 Q490 91 501 98 L513 94 L521 101 L532 97 L540 105 L535 119 L541 127 L529 132 L518 126 L507 132 L497 125 L486 130 L478 121 L483 111 Z" fill="#e8b8c2" fill-opacity=".83" stroke="#cf9ca8" stroke-width="1.2"/><path d="M484 103l12 22m0-25 12 27m0-28 11 25m0-23 10 18" stroke="#f8e4e7"/>
        <text x="440" y="68" text-anchor="middle" fill="#eaf2ff" font-family="Arial,sans-serif" font-size="11">Papel ignífugo</text><line x1="440" y1="72" x2="440" y2="93" stroke="#aab7ca"/><text x="509" y="68" text-anchor="middle" fill="#eaf2ff" font-family="Arial,sans-serif" font-size="11">Paracaídas</text><line x1="509" y1="72" x2="509" y2="94" stroke="#aab7ca"/>
        <circle cx="390" cy="112" r="9" fill="#fff" stroke="#111827" stroke-width="2"/><text x="390" y="115" text-anchor="middle" fill="#111827" font-family="Arial,sans-serif" font-size="8" font-weight="700">CM</text><text x="390" y="84" text-anchor="middle" fill="#eaf2ff" font-family="Arial,sans-serif" font-size="10">Centro de masa</text>
        <circle cx="610" cy="112" r="9" fill="#fff" stroke="#dc2626" stroke-width="2"/><circle cx="610" cy="112" r="2.5" fill="#dc2626"/><text x="610" y="84" text-anchor="middle" fill="#f87171" font-family="Arial,sans-serif" font-size="10" font-weight="700">CP · Centro de presión</text>
        <rect x="744" y="99" width="100" height="26" rx="2" fill="url(#rocket-motor)" stroke="#6e6049" stroke-width="1.4"/><rect x="753" y="104" width="77" height="16" rx="1" fill="#6c7d68" fill-opacity=".72"/><path d="M755 108h72m-72 4h72m-72 4h72" stroke="#c3d0a6" stroke-opacity=".7"/><rect x="844" y="105" width="29" height="14" rx="2" fill="#b79b70" stroke="#756448"/>
        <text x="794" y="78" text-anchor="middle" fill="#eaf2ff" font-family="Arial,sans-serif" font-size="11">Motor Estes A10-3T</text><line x1="794" y1="82" x2="794" y2="97" stroke="#aab7ca"/><text x="841" y="28" text-anchor="middle" fill="#eaf2ff" font-family="Arial,sans-serif" font-size="11">Aletas</text><line x1="841" y1="32" x2="841" y2="39" stroke="#aab7ca"/><text x="465" y="158" text-anchor="middle" fill="#a9b8cb" font-family="monospace" font-size="10" letter-spacing="1">HAIL MARY · VISTA LATERAL · ARQUITECTURA INTERNA</text>
      </svg>`;
    host.dataset.view = "cutaway";
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Mantiene las pestañas compactas y distribuye su altura sin estirarlas horizontalmente.
    const chartTabsStyle = document.createElement("style");
    chartTabsStyle.textContent = `
      #charts-focused .chart-tabs {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        align-items: stretch;
        width: 100%;
      }
      #charts-focused .chart-tab {
        width: 100%;
        min-height: 0;
        height: auto;
        min-width: 0;
        align-self: stretch;
        padding-block: clamp(.75rem, 1.5vw, 1.15rem);
      }
      @media (max-width: 700px) {
        #charts-focused .chart-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }
      @media (max-width: 420px) {
        #charts-focused .chart-tabs { grid-template-columns: 1fr; }
        #charts-focused .chart-tab { min-height: 3.75rem; }
      }
    `;
    document.head.appendChild(chartTabsStyle);

    const host = document.querySelector("#rocket-blueprint-host");
    if (!host) return;
    const observer = new MutationObserver(() => {
      if (!host.querySelector("[data-custom-blueprint]")) renderRocketReference();
    });
    observer.observe(host, { childList: true });
    renderRocketReference();
  });
})();
