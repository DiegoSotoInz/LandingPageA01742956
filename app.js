    const svg = `
      <svg class="rocket-blueprint" viewBox="0 0 940 370" role="img" aria-label="Plano lateral del cohete HAIL MARY con cotas y componentes internos">
        <defs>
          <pattern id="blue-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#24446b" stroke-opacity=".42" stroke-width=".7"/></pattern>
          <linearGradient id="rocket-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#dcecff" stop-opacity=".32"/><stop offset="1" stop-color="#469aff" stop-opacity=".08"/></linearGradient>
        </defs>
        <rect width="940" height="370" fill="url(#blue-grid)"/>
        <text x="28" y="28" class="bp-kicker">HAIL MARY / VISTA LATERAL</text>
        <text x="910" y="28" text-anchor="end" class="bp-kicker">MODELO TEÓRICO · mm</text>
        <line x1="50" y1="${yMid}" x2="890" y2="${yMid}" class="bp-centerline"/>

        <g class="rocket-outline">
          <path d="M${x0} ${yMid-bodyH/2} C${x0+nosePx*.25} ${yMid-bodyH/2-10} ${x0+nosePx*.82} ${yMid-bodyH/2-2} ${xShoulder} ${yMid-bodyH/2} L${xEnd} ${yMid-bodyH/2} L${xEnd} ${yMid+bodyH/2} L${xShoulder} ${yMid+bodyH/2} C${x0+nosePx*.82} ${yMid+bodyH/2+2} ${x0+nosePx*.25} ${yMid+bodyH/2+10} ${x0} ${yMid+bodyH/2} Z" fill="url(#rocket-fill)" stroke="#9dc9ef" stroke-width="2"/>
          <line x1="${xShoulder}" y1="${yMid-bodyH/2}" x2="${xShoulder}" y2="${yMid+bodyH/2}" class="bp-joint"/>

          <path d="M${xEnd-105} ${yMid+bodyH/2} L${xEnd-66} ${yMid+bodyH/2+18} L${xEnd-18} ${yMid+bodyH/2+18} L${xEnd-18} ${yMid+bodyH/2} Z" fill="#469aff" fill-opacity=".14" stroke="#8fc8ff" stroke-width="1.5"/>
          <path d="M${xEnd-105} ${yMid-bodyH/2} L${xEnd-66} ${yMid-bodyH/2-18} L${xEnd-18} ${yMid-bodyH/2-18} L${xEnd-18} ${yMid-bodyH/2} Z" fill="#469aff" fill-opacity=".14" stroke="#8fc8ff" stroke-width="1.5"/>

          <rect x="${xEnd-18}" y="${yMid-17}" width="58" height="34" rx="4" fill="#b56b32" fill-opacity=".16" stroke="#d5a36e" stroke-width="1.5"/>
          <rect x="${xEnd+40}" y="${yMid-13}" width="18" height="26" rx="2" fill="#8ba3b8" fill-opacity=".35" stroke="#b9c7d3" stroke-width="1.5"/>
          <line x1="${xEnd-18}" y1="${yMid-11}" x2="${xEnd+40}" y2="${yMid-11}" stroke="#d5a36e" stroke-width="1" opacity=".7"/>
          <line x1="${xEnd-18}" y1="${yMid+11}" x2="${xEnd+40}" y2="${yMid+11}" stroke="#d5a36e" stroke-width="1" opacity=".7"/>
        </g>

        <g class="bp-internals">
          <circle cx="${xShoulder+82}" cy="${yMid}" r="24" fill="#ff8350" fill-opacity=".16" stroke="#ff8350" stroke-width="1.5"/>
          <path d="M${xShoulder+82-24} ${yMid}H${xShoulder+82+24}M${xShoulder+82} ${yMid-24}V${yMid+24}" stroke="#ff8350" stroke-width="1"/>
          <circle cx="${xShoulder+82}" cy="${yMid}" r="4" fill="#ff8350"/>

          <rect x="${xShoulder+24}" y="${yMid-17}" width="38" height="34" rx="3" class="bp-part bp-part--nose"/>
          <rect x="${xShoulder+125}" y="${yMid-22}" width="28" height="44" rx="3" class="bp-part bp-part--altimeter"/>
          <rect x="${xShoulder+166}" y="${yMid-17}" width="94" height="34" rx="3" class="bp-part bp-part--recovery"/>
          <rect x="${xEnd-66}" y="${yMid-15}" width="48" height="30" rx="3" class="bp-part bp-part--motor"/>

          <text x="${xShoulder+43}" y="${yMid+4}" text-anchor="middle" class="bp-label">OJIVA</text>
          <text x="${xShoulder+82}" y="${yMid+36}" text-anchor="middle" class="bp-label bp-label--accent">CP</text>
          <text x="${xShoulder+139}" y="${yMid+4}" text-anchor="middle" class="bp-label">ALT.</text>
          <text x="${xShoulder+213}" y="${yMid+4}" text-anchor="middle" class="bp-label">RECUP.</text>
          <text x="${xEnd-42}" y="${yMid+4}" text-anchor="middle" class="bp-label">MOTOR</text>
        </g>

        <g class="bp-dimensions">
          <line x1="${x0}" y1="${dimY}" x2="${xEnd+58}" y2="${dimY}" class="bp-dim"/>
          <line x1="${x0}" y1="${dimY-7}" x2="${x0}" y2="${dimY+7}" class="bp-dim"/>
          <line x1="${xEnd+58}" y1="${dimY-7}" x2="${xEnd+58}" y2="${dimY+7}" class="bp-dim"/>
          <text x="${(x0+xEnd+58)/2}" y="${dimY-10}" text-anchor="middle" class="bp-dim-label">LONGITUD TOTAL ${fmt(totalLength)} mm</text>
          <line x1="${x0}" y1="115" x2="${xShoulder}" y2="115" class="bp-dim"/>
          <text x="${(x0+xShoulder)/2}" y="105" text-anchor="middle" class="bp-small">${fmt(nose.length)} mm · OJIVA</text>
          <line x1="${xShoulder}" y1="115" x2="${xEnd+58}" y2="115" class="bp-dim"/>
          <text x="${(xShoulder+xEnd+58)/2}" y="105" text-anchor="middle" class="bp-small">${fmt(body.length)} mm · FUSELAJE</text>
        </g>
        <text x="28" y="340" class="bp-small">Ø ${fmt(body.diameter || 28)} mm · ${Number(d.fins?.count || 4)} ALETAS · MOTOR ${d.motor?.id || "A10-3T"}</text>
        <text x="910" y="340" text-anchor="end" class="bp-small">ESCALA VISUAL PROPORCIONAL</text>
      </svg>`;

    host.innerHTML = svg;
