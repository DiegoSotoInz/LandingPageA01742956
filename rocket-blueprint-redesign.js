(() => {
  "use strict";

  const style = document.createElement("style");
  style.textContent = `
    .blueprint-canvas{background:#fff!important;border:1px solid #d6e1ef!important;overflow:hidden}
    .rocket-blueprint{display:block;width:100%;height:auto;background:#fff;font-family:"Alegreya Sans",Arial,sans-serif}
    .rocket-blueprint text{font-family:"Alegreya Sans",Arial,sans-serif}.rocket-blueprint .bp-kicker{fill:#42566f;font-size:12px;font-weight:800}.rocket-blueprint .bp-gridline{stroke:#edf2f7;stroke-width:1}.rocket-blueprint .bp-centerline{stroke:#7f8b99;stroke-width:1;stroke-dasharray:5 5}.rocket-blueprint .rocket-silhouette{fill:#fff8ea;stroke:#1d1d1d;stroke-width:2}.rocket-blueprint .rocket-outline-line{fill:none;stroke:#2b3a4a;stroke-width:1.5}.rocket-blueprint .bp-section-line{stroke:#9aa6b4;stroke-width:1;stroke-dasharray:4 4}.rocket-blueprint .bp-fuselage-label{fill:#6b7582;font-size:13px}.rocket-blueprint .bp-component-box{fill:#fff;stroke:#b8c2cf;stroke-width:1}.rocket-blueprint .bp-motor-box{fill:#ddd2bd;stroke:#756c61;stroke-width:1}.rocket-blueprint .bp-fin-blue{fill:#b9d5ff;stroke:#3d78c5;stroke-width:1.5}.rocket-blueprint .bp-fin-blue-inner{fill:#eaf3ff}.rocket-blueprint .bp-label-white{fill:#fff;font-size:11px;font-weight:800}.rocket-blueprint .bp-label-dark{fill:#17223a;font-size:12px;font-weight:800}.rocket-blueprint .bp-mark{fill:#b62d21}.rocket-blueprint .bp-mark-blue{fill:#0751b5}.rocket-blueprint .bp-dim{stroke:#9aa7b5;stroke-width:1}.rocket-blueprint .bp-dim-label{fill:#697789;font-size:12px;font-weight:700}.rocket-blueprint .bp-leg{stroke:#9aa7b5;stroke-width:1}.rocket-blueprint .bp-orbit{fill:none;stroke:#b62d21;stroke-width:2}.rocket-blueprint .bp-cm-dot{fill:#3d4854}.rocket-blueprint .bp-motor-body{fill:#b9a58a;stroke:#725f49;stroke-width:1}.rocket-blueprint .bp-motor-highlight{fill:#e4d8c4}.rocket-blueprint .bp-internals .bp-fan{fill:#f05a24;stroke:#b52e17;stroke-width:1}.rocket-blueprint .bp-internals .bp-recovery{fill:#fdf2f7;stroke:#c54b8d;stroke-width:1}.rocket-blueprint .bp-internals .bp-altimeter{fill:#f1f4f7;stroke:#7a8797;stroke-width:1}.rocket-blueprint .bp-internals .bp-prop{fill:#1d1d1d}.rocket-blueprint .bp-internals .bp-prop-screen{fill:#f2f4f6}.rocket-blueprint .bp-legend{fill:#65758a;font-size:11px}
  `;
  document.head.appendChild(style);

  function render() {
    const host = document.querySelector("#rocket-blueprint-host");
    if (!host) return;

    const d = window.__hailMaryModel?.design || {};
    const noseLength = Number(d.nose?.length || 60);
    const bodyLength = Number(d.body?.length || 215.9);
    const diameter = Number(d.body?.diameter || 28);
    const totalLength = noseLength + bodyLength;

    const x0 = 72, y = 177, nosePx = 130, bodyPx = 610, bodyH = 66;
    const shoulder = x0 + nosePx, end = shoulder + bodyPx;

    host.innerHTML = `
      <svg class="rocket-blueprint" viewBox="0 0 940 430" role="img" aria-label="Plano lateral técnico del cohete HAIL MARY con ojiva, fuselaje, aletas, motor y componentes internos">
        <defs>
          <linearGradient id="hm-body-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fffdf7"/><stop offset="1" stop-color="#e9eef3"/>
          </linearGradient>
          <pattern id="hm-recovery-grid" width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M0 8L8 0M-4 4L4-4M4 12L12 4" stroke="#cf6b98" stroke-width="1"/>
          </pattern>
        </defs>

        ${[62,102,142,182,222,262,302,342,382].map(gy => `<line x1="30" y1="${gy}" x2="910" y2="${gy}" class="bp-gridline"/>`).join("")}
        ${[60,110,160,210,260,310,360,410,460,510,560,610,660,710,760,810,860].map(gx => `<line x1="${gx}" y1="42" x2="${gx}" y2="382" class="bp-gridline"/>`).join("")}

        <text x="28" y="31" class="bp-kicker">HAIL MARY / VISTA LATERAL</text>
        <text x="912" y="31" text-anchor="end" class="bp-kicker">MODELO TEÓRICO · mm</text>

        <line x1="42" y1="${y}" x2="900" y2="${y}" class="bp-centerline"/>

        <g class="rocket-outline">
          <path class="rocket-silhouette" d="M${x0} ${y-bodyH/2} Q${x0+45} ${y-bodyH/2-8} ${shoulder} ${y-bodyH/2} L${end} ${y-bodyH/2} L${end} ${y+bodyH/2} L${shoulder} ${y+bodyH/2} Q${x0+45} ${y+bodyH/2+8} ${x0} ${y+bodyH/2} Z" fill="url(#hm-body-fill)"/>
          <path class="rocket-outline-line" d="M${x0} ${y-bodyH/2} Q${x0+45} ${y-bodyH/2-8} ${shoulder} ${y-bodyH/2}"/>
          <path class="rocket-outline-line" d="M${x0} ${y+bodyH/2} Q${x0+45} ${y+bodyH/2+8} ${shoulder} ${y+bodyH/2}"/>

          <path class="bp-fin-blue" d="M${end-118} ${y+bodyH/2-2} L${end-152} ${y+bodyH/2+72} L${end-84} ${y+bodyH/2+72} L${end-58} ${y+bodyH/2-2} Z"/>
          <path class="bp-fin-blue-inner" d="M${end-112} ${y+bodyH/2+10} L${end-138} ${y+bodyH/2+58} L${end-96} ${y+bodyH/2+58} L${end-82} ${y+bodyH/2+10} Z"/>
          <path class="bp-fin-blue" d="M${end-118} ${y-bodyH/2+2} L${end-152} ${y-bodyH/2-72} L${end-84} ${y-bodyH/2-72} L${end-58} ${y-bodyH/2+2} Z"/>
          <path class="bp-fin-blue-inner" d="M${end-112} ${y-bodyH/2-10} L${end-138} ${y-bodyH/2-58} L${end-96} ${y-bodyH/2-58} L${end-82} ${y-bodyH/2-10} Z"/>

          <rect x="${end-6}" y="${y-34}" width="48" height="68" rx="2" class="bp-motor-box"/>
          <rect x="${end-3}" y="${y-28}" width="45" height="56" rx="2" class="bp-motor-body"/>
          <rect x="${end+12}" y="${y-23}" width="24" height="46" class="bp-motor-highlight"/>
          <line x1="${end+13}" y1="${y-16}" x2="${end+13}" y2="${y+16}" stroke="#9a856a" stroke-width="1"/>
          <line x1="${end+21}" y1="${y-16}" x2="${end+21}" y2="${y+16}" stroke="#9a856a" stroke-width="1"/>

          <line x1="${shoulder}" y1="${y-bodyH/2}" x2="${shoulder}" y2="${y+bodyH/2}" class="bp-section-line"/>
        </g>

        <g class="bp-internals">
          <g>
            <rect x="${shoulder+32}" y="${y-31}" width="94" height="62" rx="7" class="bp-component-box"/>
            <rect x="${shoulder+39}" y="${y-24}" width="80" height="48" rx="24" fill="#1e1e1e"/>
            <circle cx="${shoulder+79}" cy="${y}" r="21" class="bp-prop-screen"/>
            ${[-18,-9,0,9,18].map(a => `<circle cx="${shoulder+79 + Math.cos(a*Math.PI/18)*13}" cy="${y + Math.sin(a*Math.PI/18)*13}" r="5" class="bp-fan"/>`).join("")}
            <circle cx="${shoulder+79}" cy="${y}" r="7" fill="#fff" stroke="#111" stroke-width="3"/>
            <text x="${shoulder+79}" y="${y-39}" text-anchor="middle" class="bp-label-dark">Ojiva</text>
          </g>

          <g>
            <rect x="${shoulder+145}" y="${y-31}" width="95" height="62" rx="4" class="bp-altimeter"/>
            <text x="${shoulder+192}" y="${y+5}" text-anchor="middle" class="bp-label-dark">ALT</text>
            <circle cx="${shoulder+192}" cy="${y+23}" r="10" fill="none" stroke="#556273" stroke-width="2"/>
            <circle cx="${shoulder+192}" cy="${y+23}" r="3" fill="#556273"/>
          </g>

          <g>
            <rect x="${shoulder+260}" y="${y-31}" width="112" height="62" rx="6" fill="url(#hm-recovery-grid)" class="bp-recovery"/>
            <rect x="${shoulder+295}" y="${y-26}" width="42" height="52" fill="#fff" fill-opacity=".72" rx="3"/>
            <text x="${shoulder+316}" y="${y-38}" text-anchor="middle" class="bp-label-dark">CP</text>
            <circle cx="${shoulder+316}" cy="${y}" r="10" fill="none" stroke="#c64a3a" stroke-width="3"/>
            <circle cx="${shoulder+316}" cy="${y}" r="3" class="bp-mark"/>
          </g>

          <g>
            <rect x="${end-72}" y="${y-31}" width="66" height="62" rx="5" class="bp-component-box"/>
            <rect x="${end-66}" y="${y-24}" width="54" height="48" fill="#fff" rx="3"/>
            <text x="${end-39}" y="${y-34}" text-anchor="middle" class="bp-label-dark">Motor</text>
            ${[0,1,2,3,4,5].map(i => `<rect x="${end-62+i*8}" y="${y-11}" width="6" height="22" fill="#bfc0bc"/><line x1="${end-62+i*8}" y1="${y-11}" x2="${end-56+i*8}" y2="${y+11}" stroke="#777"/>`).join("")}
          </g>
        </g>

        <text x="${shoulder+155}" y="${y+bodyH/2+34}" text-anchor="middle" class="bp-fuselage-label">Cuerpo</text>

        <g>
          <circle cx="${x0+248}" cy="${y}" r="6" class="bp-cm-dot"/>
          <circle cx="${x0+248}" cy="${y}" r="11" fill="none" stroke="#3d4854" stroke-width="2"/>
          <line x1="${x0+248}" y1="${y-11}" x2="${x0+248}" y2="${y+11}" stroke="#3d4854" stroke-width="2"/>
          <line x1="${x0+237}" y1="${y}" x2="${x0+259}" y2="${y}" stroke="#3d4854" stroke-width="2"/>
          <rect x="${x0+230}" y="${y+15}" width="36" height="19" rx="9" fill="#7b8796"/>
          <text x="${x0+248}" y="${y+29}" text-anchor="middle" class="bp-label-white">M1</text>

          <circle cx="${shoulder+316}" cy="${y}" r="12" fill="none" stroke="#c64a3a" stroke-width="2"/>
          <circle cx="${shoulder+316}" cy="${y}" r="4" class="bp-mark"/>

          <text x="${end-45}" y="${y-bodyH/2-82}" class="bp-fuselage-label">Aletas</text>
          <text x="${end-45}" y="${y+bodyH/2+88}" class="bp-fuselage-label">Aletas</text>
        </g>

        <g class="bp-dimensions">
          <line x1="${x0}" y1="372" x2="${end+42}" y2="372" class="bp-dim"/>
          <line x1="${x0}" y1="365" x2="${x0}" y2="379" class="bp-dim"/>
          <line x1="${end+42}" y1="365" x2="${end+42}" y2="379" class="bp-dim"/>
          <text x="${(x0+end+42)/2}" y="406" text-anchor="middle" class="bp-dim-label">${totalLength.toFixed(1)} cm</text>
          <line x1="${x0}" y1="365" x2="${x0}" y2="372" class="bp-leg"/>
          <line x1="${end+42}" y1="365" x2="${end+42}" y2="372" class="bp-leg"/>
        </g>

        <g class="bp-legend">
          <circle cx="58" cy="418" r="5" fill="#0751b5"/><text x="68" y="422">Centro de masa</text>
          <circle cx="190" cy="418" r="5" class="bp-mark"/><text x="200" y="422">Centro de presión</text>
          <rect x="345" y="413" width="12" height="8" fill="#e4d8c4"/><text x="363" y="422">Motor Estes</text>
          <path d="M480 418L492 418L492 407L480 407Z" class="bp-fin-blue"/><text x="500" y="422">Aletas</text>
        </g>
      </svg>`;

    host.dataset.view = "cutaway";
  }

  function bindExistingControls() {
    document.querySelectorAll("[data-layer]").forEach(button => {
      button.addEventListener("click", () => {
        const host = document.querySelector("#rocket-blueprint-host");
        const internals = host?.querySelector(".bp-internals");
        if (internals) internals.style.display = button.dataset.layer === "cutaway" ? "" : "none";
      });
    });

    document.querySelectorAll('[data-toggle="dimensions"]').forEach(button => {
      button.addEventListener("click", () => {
        const host = document.querySelector("#rocket-blueprint-host");
        const dimensions = host?.querySelector(".bp-dimensions");
        if (!dimensions) return;
        const visible = button.getAttribute("aria-pressed") !== "true";
        dimensions.style.display = visible ? "" : "none";
      });
    });
  }

  const originalFetch = window.fetch;
  window.fetch = async function(...args) {
    const response = await originalFetch.apply(this, args);
    if (typeof args[0] === "string" && args[0].includes(".rpl.json")) {
      try {
        const clone = response.clone();
        clone.json().then(model => { window.__hailMaryModel = model; render(); }).catch(() => {});
      } catch (_) {}
    }
    return response;
  };

  document.addEventListener("DOMContentLoaded", () => {
    render();
    bindExistingControls();

    const host = document.querySelector("#rocket-blueprint-host");
    if (host) {
      const observer = new MutationObserver(() => {
        if (!host.querySelector(".rocket-blueprint[data-hm-redesign='true']")) {
          render();
        }
      });
      observer.observe(host, {childList:true});
    }
  });
})();
