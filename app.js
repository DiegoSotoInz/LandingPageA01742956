/**
 * ============================================================================
 * HAIL MARY // ROCKET TEC SINALOA 2026
 * Archivo: script.js
 * Descripción: Lógica modular para control de misión, cuenta regresiva UTC-7,
 *              carga opcional de modelo teórico (.json), simulador balístico
 *              RK4 en Canvas HiDPI, pestañas accesibles y navegación ScrollSpy.
 * ============================================================================
 */

(() => {
    "use strict";

    /* ========================================================================
       CONFIGURACIÓN CENTRAL DE MISIÓN
       TODO: REEMPLAZAR LOS VALORES PROVISIONALES CON LOS DATOS REALES DEL EQUIPO
       ======================================================================== */
    const MISSION_CONFIG = {
        // Fecha exacta de lanzamiento: Miércoles 2 de diciembre de 2026, 07:00 a. m. (Culiacán, UTC-7)
        launchIsoDate: "2026-12-02T07:00:00-07:00",

        // Ruta del archivo JSON con el modelo teórico (opcional; si no existe, usa valores provisionales)
        modelJsonPath: "data/modelo-teorico.json",

        // Parámetros físicos provisionales para el integrador RK4 del simulador
        // TODO: REEMPLAZAR CON DATOS REALES (masa seca, propelente, diámetro, Cd, tiempo de quemado)
        physics: {
            dryMassKg: 4.8,          // Masa seca del cohete (kg)
            propellantMassKg: 1.6,   // Masa del propelente (kg)
            burnTimeSec: 3.4,        // Tiempo de combustión del motor (s)
            diameterM: 0.102,        // Diámetro del fuselaje (m)
            dragCoeff: 0.42,         // Coeficiente de arrastre (Cd)
            airDensitySeaLevel: 1.18,// Densidad del aire aprox. en Culiacán (kg/m³)
            gravity: 9.81,           // Gravedad estándar (m/s²)
            speedOfSound: 343.0      // Velocidad del sonido aprox. (m/s)
        }
    };

    /* ========================================================================
       1. RELOJ DE MISIÓN // CUENTA REGRESIVA EN TIEMPO REAL (UTC-7)
       ======================================================================== */
    function initMissionCountdown() {
        const daysEl = document.getElementById("days");
        const hoursEl = document.getElementById("hours");
        const minutesEl = document.getElementById("minutes");
        const secondsEl = document.getElementById("seconds");

        if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

        const prefixEl = document.getElementById("countdown-prefix");
        const statusEl = document.getElementById("launch-status");
        const targetTimestamp = new Date(MISSION_CONFIG.launchIsoDate).getTime();

        const pad2 = (n) => String(n).padStart(2, "0");

        function tick() {
            const now = Date.now();
            const diff = targetTimestamp - now;

            if (diff <= 0) {
                daysEl.textContent = "00";
                hoursEl.textContent = "00";
                minutesEl.textContent = "00";
                secondsEl.textContent = "00";

                if (prefixEl) prefixEl.textContent = "T+";
                if (statusEl) {
                    statusEl.textContent = "T-0 ALCANZADO // VENTANA DE LANZAMIENTO ACTIVA";
                    statusEl.classList.add("is-launched", "launched");
                }
                return false;
            }

            const days = Math.floor(diff / 86400000);
            const hours = Math.floor((diff % 86400000) / 3600000);
            const minutes = Math.floor((diff % 3600000) / 60000);
            const seconds = Math.floor((diff % 60000) / 1000);

            daysEl.textContent = pad2(days);
            hoursEl.textContent = pad2(hours);
            minutesEl.textContent = pad2(minutes);
            secondsEl.textContent = pad2(seconds);

            if (prefixEl) prefixEl.textContent = "T−";
            return true;
        }

        if (tick()) {
            const timerId = setInterval(() => {
                if (!tick()) clearInterval(timerId);
            }, 1000);
        }
    }

    /* ========================================================================
       2. CARGA DINÁMICA DEL MODELO TEÓRICO (.JSON)
       Si existe data/modelo-teorico.json, actualiza los parámetros físicos y
       los elementos del DOM que tengan el atributo data-json-bind="clave".
       Ejemplo de JSON esperado:
       {
         "fisica": { "masaSecaKg": 4.8, "masaPropelenteKg": 1.6, "tiempoQuemadoS": 3.4, "diametroM": 0.102, "cd": 0.42 },
         "kpis": { "apogeoObjetivo": "3,450 m", "velocidadPico": "Mach 0.85", "precisionModelo": "98.9%" }
       }
       ======================================================================== */
    async function loadTheoreticalModel(onPhysicsUpdated) {
        // Evita error CORS si el usuario abre index.html directamente desde file://
        if (window.location.protocol === "file:") return;

        try {
            const response = await fetch(MISSION_CONFIG.modelJsonPath, { cache: "no-store" });
            if (!response.ok) return;

            const data = await response.json();

            // Actualiza constantes físicas del simulador si vienen definidas en el JSON
            if (data && data.fisica) {
                const f = data.fisica;
                if (typeof f.masaSecaKg === "number") MISSION_CONFIG.physics.dryMassKg = f.masaSecaKg;
                if (typeof f.masaPropelenteKg === "number") MISSION_CONFIG.physics.propellantMassKg = f.masaPropelenteKg;
                if (typeof f.tiempoQuemadoS === "number") MISSION_CONFIG.physics.burnTimeSec = f.tiempoQuemadoS;
                if (typeof f.diametroM === "number") MISSION_CONFIG.physics.diameterM = f.diametroM;
                if (typeof f.cd === "number") MISSION_CONFIG.physics.dragCoeff = f.cd;
                if (typeof f.densidadAire === "number") MISSION_CONFIG.physics.airDensitySeaLevel = f.densidadAire;

                if (typeof onPhysicsUpdated === "function") onPhysicsUpdated();
            }

            // Enlace automático opcional mediante data-json-bind="seccion.campo"
            document.querySelectorAll("[data-json-bind]").forEach((el) => {
                const path = el.getAttribute("data-json-bind").split(".");
                let value = data;
                for (const key of path) {
                    if (value && Object.prototype.hasOwnProperty.call(value, key)) {
                        value = value[key];
                    } else {
                        value = undefined;
                        break;
                    }
                }
                if (value !== undefined && value !== null) {
                    el.textContent = String(value);
                    el.removeAttribute("data-provisional");
                }
            });
        } catch (_err) {
            // Silencioso: si aún no se sube el archivo JSON, la página sigue operando con normalidad
        }
    }

    /* ========================================================================
       3. SIMULADOR BALÍSTICO 2D CON INTEGRADOR RUNGE-KUTTA (RK4) Y CANVAS HiDPI
       ======================================================================== */
    function initTrajectorySimulator() {
        const canvas = document.getElementById("trajectory-canvas");
        const inAngle = document.getElementById("input-angle");
        const inImpulse = document.getElementById("input-impulse");
        const inWind = document.getElementById("input-wind");

        if (!canvas || !inAngle || !inImpulse || !inWind) {
            return { recalculate: () => {} };
        }

        const ctx = canvas.getContext("2d");
        const outAngle = document.getElementById("val-angle");
        const outImpulse = document.getElementById("val-impulse");
        const outWind = document.getElementById("val-wind");

        const outApogee = document.getElementById("out-apogee");
        const outRange = document.getElementById("out-range");
        const outTime = document.getElementById("out-time");
        const outMach = document.getElementById("out-mach");
        const btnRun = document.getElementById("btn-run-sim");

        let currentSim = null;
        let animProgress = 1;
        let animFrameId = null;
        let hoverPoint = null;

        /**
         * Integra la trayectoria 2D (x, y, vx, vy) usando Runge-Kutta de 4to orden (RK4)
         * considerando masa variable durante combustión, arrastre aerodinámico dependiente
         * de la densidad atmosférica por altitud y viento cruzado.
         */
        function runRK4Simulation(angleDeg, totalImpulse, windKmh) {
            const p = MISSION_CONFIG.physics;
            const rad = (angleDeg * Math.PI) / 180;
            const windMs = windKmh / 3.6;
            const area = Math.PI * Math.pow(p.diameterM / 2, 2);
            const thrustAvg = totalImpulse / p.burnTimeSec;

            const dt = 0.05; // paso de integración (s)
            const maxTime = 180;

            let t = 0;
            let state = { x: 0, y: 0, vx: 0, vy: 0 };

            const points = [{ t: 0, x: 0, y: 0, v: 0 }];
            let apogee = 0;
            let apogeeTime = 0;
            let apogeeX = 0;
            let maxSpeed = 0;

            function derivatives(time, s) {
                const isBurning = time <= p.burnTimeSec;
                const burnedFraction = Math.min(time / p.burnTimeSec, 1);
                const mass = p.dryMassKg + p.propellantMassKg * (1 - burnedFraction);

                // Densidad exponencial simplificada por altitud
                const rho = p.airDensitySeaLevel * Math.exp(-Math.max(s.y, 0) / 8500);

                // Velocidad relativa al aire (viento horizontal)
                const vRelX = s.vx - windMs;
                const vRelY = s.vy;
                const vRel = Math.hypot(vRelX, vRelY);

                // Fuerza de arrastre aerodinámico
                const dragMag = 0.5 * rho * p.dragCoeff * area * vRel * vRel;
                const dragX = vRel > 0.001 ? -dragMag * (vRelX / vRel) : 0;
                const dragY = vRel > 0.001 ? -dragMag * (vRelY / vRel) : 0;

                // Fuerza de empuje alineada con el ángulo inicial en rampa y luego con velocidad
                let thrustX = 0;
                let thrustY = 0;
                if (isBurning) {
                    const speed = Math.hypot(s.vx, s.vy);
                    if (speed < 15) {
                        thrustX = thrustAvg * Math.cos(rad);
                        thrustY = thrustAvg * Math.sin(rad);
                    } else {
                        thrustX = thrustAvg * (s.vx / speed);
                        thrustY = thrustAvg * (s.vy / speed);
                    }
                }

                const ax = (thrustX + dragX) / mass;
                const ay = (thrustY + dragY) / mass - p.gravity;

                return { dx: s.vx, dy: s.vy, dvx: ax, dvy: ay };
            }

            while (t < maxTime) {
                const k1 = derivatives(t, state);
                const k2 = derivatives(t + dt / 2, {
                    x: state.x + (k1.dx * dt) / 2,
                    y: state.y + (k1.dy * dt) / 2,
                    vx: state.vx + (k1.dvx * dt) / 2,
                    vy: state.vy + (k1.dvy * dt) / 2
                });
                const k3 = derivatives(t + dt / 2, {
                    x: state.x + (k2.dx * dt) / 2,
                    y: state.y + (k2.dy * dt) / 2,
                    vx: state.vx + (k2.dvx * dt) / 2,
                    vy: state.vy + (k2.dvy * dt) / 2
                });
                const k4 = derivatives(t + dt, {
                    x: state.x + k3.dx * dt,
                    y: state.y + k3.dy * dt,
                    vx: state.vx + k3.dvx * dt,
                    vy: state.vy + k3.dvy * dt
                });

                const next = {
                    x: state.x + (dt / 6) * (k1.dx + 2 * k2.dx + 2 * k3.dx + k4.dx),
                    y: state.y + (dt / 6) * (k1.dy + 2 * k2.dy + 2 * k3.dy + k4.dy),
                    vx: state.vx + (dt / 6) * (k1.dvx + 2 * k2.dvx + 2 * k3.dvx + k4.dvx),
                    vy: state.vy + (dt / 6) * (k1.dvy + 2 * k2.dvy + 2 * k3.dvy + k4.dvy)
                };

                t += dt;

                // Interpolación lineal exacta al tocar suelo (y = 0)
                if (next.y < 0 && t > p.burnTimeSec * 0.2) {
                    const ratio = state.y / (state.y - next.y);
                    const groundX = state.x + (next.x - state.x) * ratio;
                    points.push({ t: t - dt + dt * ratio, x: groundX, y: 0, v: Math.hypot(state.vx, state.vy) });
                    break;
                }

                state = next;
                const speed = Math.hypot(state.vx, state.vy);
                if (speed > maxSpeed) maxSpeed = speed;

                if (state.y > apogee) {
                    apogee = state.y;
                    apogeeTime = t;
                    apogeeX = state.x;
                }

                // Almacenamos muestra cada ~0.15s para trazado ligero y preciso
                if (points.length === 0 || t - points[points.length - 1].t >= 0.15) {
                    points.push({ t, x: state.x, y: state.y, v: speed });
                }
            }

            const finalPoint = points[points.length - 1];
            return {
                points,
                apogee: Math.round(apogee),
                apogeeX,
                apogeeTime: apogeeTime.toFixed(1),
                range: Math.round(Math.abs(finalPoint.x)),
                maxMach: (maxSpeed / p.speedOfSound).toFixed(2),
                minX: Math.min(0, ...points.map((pt) => pt.x)),
                maxX: Math.max(100, ...points.map((pt) => pt.x))
            };
        }

        function setupHiDPICanvas() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const rect = canvas.getBoundingClientRect();
            const cssW = rect.width || 760;
            const cssH = Math.round(cssW * 0.51);

            if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
                canvas.width = Math.round(cssW * dpr);
                canvas.height = Math.round(cssH * dpr);
                canvas.style.height = cssH + "px";
            }

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            return { w: cssW, h: cssH };
        }

        function updateInputsAndCompute() {
            const angleDeg = parseFloat(inAngle.value);
            const impulse = parseFloat(inImpulse.value);
            const wind = parseFloat(inWind.value);

            if (outAngle) outAngle.textContent = angleDeg + "°";
            if (outImpulse) outImpulse.textContent = impulse.toLocaleString("es-MX") + " N·s";
            if (outWind) outWind.textContent = wind + " km/h";

            currentSim = runRK4Simulation(angleDeg, impulse, wind);

            if (outApogee) outApogee.textContent = currentSim.apogee.toLocaleString("es-MX") + " m";
            if (outRange) outRange.textContent = currentSim.range.toLocaleString("es-MX") + " m";
            if (outTime) outTime.textContent = currentSim.apogeeTime + " s";
            if (outMach) outMach.textContent = "Mach " + currentSim.maxMach;
        }

        function draw(progress = 1) {
            if (!currentSim) updateInputsAndCompute();

            const { w, h } = setupHiDPICanvas();
            const padL = 68;
            const padR = 28;
            const padT = 28;
            const padB = 44;
            const plotW = w - padL - padR;
            const plotH = h - padT - padB;

            // Escalas dinámicas redondeadas para lectura técnica limpia
            const yMax = Math.max(500, Math.ceil((currentSim.apogee * 1.18) / 500) * 500);
            const xSpan = Math.max(300, Math.ceil(((currentSim.maxX - currentSim.minX) * 1.1) / 200) * 200);
            const xMin = currentSim.minX < 0 ? Math.floor(currentSim.minX / 100) * 100 : 0;

            const mapX = (valX) => padL + ((valX - xMin) / xSpan) * plotW;
            const mapY = (valY) => (h - padB) - (valY / yMax) * plotH;

            // Fondo mate estilo consola NASA
            ctx.fillStyle = "#070B12";
            ctx.fillRect(0, 0, w, h);

            // Retícula 1px
            ctx.strokeStyle = "#192436";
            ctx.lineWidth = 1;
            const yDivs = 5;
            for (let i = 0; i <= yDivs; i++) {
                const y = Math.round(padT + (plotH / yDivs) * i) + 0.5;
                ctx.beginPath();
                ctx.moveTo(padL, y);
                ctx.lineTo(w - padR, y);
                ctx.stroke();

                const altVal = Math.round(yMax * (1 - i / yDivs));
                ctx.fillStyle = "#A3B3C9";
                ctx.font = "11px 'IBM Plex Mono', monospace";
                ctx.textAlign = "right";
                ctx.fillText(altVal.toLocaleString("es-MX") + " m", padL - 10, y + 4);
            }

            const xDivs = 6;
            for (let j = 0; j <= xDivs; j++) {
                const x = Math.round(padL + (plotW / xDivs) * j) + 0.5;
                ctx.beginPath();
                ctx.moveTo(x, padT);
                ctx.lineTo(x, h - padB);
                ctx.stroke();

                const distVal = Math.round(xMin + (xSpan / xDivs) * j);
                ctx.fillStyle = "#7D91AD";
                ctx.font = "10px 'IBM Plex Mono', monospace";
                ctx.textAlign = "center";
                ctx.fillText(distVal + " m", x, h - padB + 16);
            }

            // Ejes principales
            ctx.strokeStyle = "#469AFF";
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(padL, padT);
            ctx.lineTo(padL, h - padB);
            ctx.lineTo(w - padR, h - padB);
            ctx.stroke();

            // Título eje X
            ctx.fillStyle = "#A3B3C9";
            ctx.font = "10px 'IBM Plex Mono', monospace";
            ctx.textAlign = "center";
            ctx.fillText("DESPLAZAMIENTO HORIZONTAL (M) // INTEGRADOR RK4", padL + plotW / 2, h - 8);

            // Puntos visibles según progreso de animación
            const pts = currentSim.points;
            const lastIdx = Math.max(1, Math.floor((pts.length - 1) * progress));

            // Área bajo la curva
            ctx.beginPath();
            ctx.moveTo(mapX(pts[0].x), h - padB);
            for (let i = 0; i <= lastIdx; i++) {
                ctx.lineTo(mapX(pts[i].x), mapY(pts[i].y));
            }
            ctx.lineTo(mapX(pts[lastIdx].x), h - padB);
            ctx.closePath();
            ctx.fillStyle = "rgba(7, 81, 181, 0.18)";
            ctx.fill();

            // Línea de trayectoria
            ctx.beginPath();
            for (let i = 0; i <= lastIdx; i++) {
                const px = mapX(pts[i].x);
                const py = mapY(pts[i].y);
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.strokeStyle = "#469AFF";
            ctx.lineWidth = 2;
            ctx.stroke();

            // Marcador de apogeo si ya fue superado en la animación
            const currentT = pts[lastIdx].t;
            if (currentT >= parseFloat(currentSim.apogeeTime)) {
                const ax = mapX(currentSim.apogeeX);
                const ay = mapY(currentSim.apogee);

                ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
                ctx.setLineDash([3, 3]);
                ctx.beginPath();
                ctx.moveTo(ax, ay);
                ctx.lineTo(ax, h - padB);
                ctx.stroke();
                ctx.setLineDash([]);

                ctx.fillStyle = "#FFFFFF";
                ctx.fillRect(ax - 3.5, ay - 3.5, 7, 7);

                ctx.fillStyle = "#FFFFFF";
                ctx.font = "600 11px 'IBM Plex Mono', monospace";
                ctx.textAlign = ax > w - 210 ? "right" : "left";
                const textOffset = ax > w - 210 ? -10 : 10;
                ctx.fillText(
                    `APOGEO: ${currentSim.apogee.toLocaleString("es-MX")} m (t=${currentSim.apogeeTime}s)`,
                    ax + textOffset,
                    Math.max(ay - 8, padT + 12)
                );
            }

            // Marcador de posición actual / impacto
            const curX = mapX(pts[lastIdx].x);
            const curY = mapY(pts[lastIdx].y);
            ctx.fillStyle = "#469AFF";
            ctx.fillRect(curX - 3, curY - 3, 6, 6);

            // Mira interactiva al pasar el mouse (telemetría puntual)
            if (hoverPoint && progress >= 1) {
                const hx = mapX(hoverPoint.x);
                const hy = mapY(hoverPoint.y);

                ctx.strokeStyle = "rgba(70, 154, 255, 0.45)";
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(hx, padT);
                ctx.lineTo(hx, h - padB);
                ctx.stroke();

                ctx.fillStyle = "#FFFFFF";
                ctx.beginPath();
                ctx.arc(hx, hy, 4, 0, Math.PI * 2);
                ctx.fill();

                const info = `t=${hoverPoint.t.toFixed(1)}s | ALT=${Math.round(hoverPoint.y)}m | X=${Math.round(hoverPoint.x)}m | V=${Math.round(hoverPoint.v)}m/s`;
                ctx.font = "500 10.5px 'IBM Plex Mono', monospace";
                const boxW = ctx.measureText(info).width + 16;
                const boxX = Math.min(Math.max(hx - boxW / 2, padL + 4), w - padR - boxW - 4);
                const boxY = Math.max(hy - 32, padT + 4);

                ctx.fillStyle = "#0D1420";
                ctx.fillRect(boxX, boxY, boxW, 22);
                ctx.strokeStyle = "#469AFF";
                ctx.strokeRect(boxX, boxY, boxW, 22);

                ctx.fillStyle = "#FFFFFF";
                ctx.textAlign = "left";
                ctx.fillText(info, boxX + 8, boxY + 14.5);
            }
        }

        function animateLaunch() {
            if (animFrameId) cancelAnimationFrame(animFrameId);
            hoverPoint = null;
            animProgress = 0;

            function frame() {
                animProgress += 0.022;
                if (animProgress >= 1) {
                    animProgress = 1;
                    draw(1);
                    return;
                }
                draw(animProgress);
                animFrameId = requestAnimationFrame(frame);
            }
            frame();
        }

        // Eventos de controles deslizantes
        [inAngle, inImpulse, inWind].forEach((input) => {
            input.addEventListener("input", () => {
                hoverPoint = null;
                updateInputsAndCompute();
                draw(1);
            });
        });

        if (btnRun) {
            btnRun.addEventListener("click", () => {
                updateInputsAndCompute();
                animateLaunch();
            });
        }

        // Inspección de telemetría con el puntero sobre el Canvas
        canvas.addEventListener("mousemove", (evt) => {
            if (!currentSim || animProgress < 1) return;
            const rect = canvas.getBoundingClientRect();
            const mouseX = evt.clientX - rect.left;
            const padL = 68;
            const padR = 28;
            const plotW = rect.width - padL - padR;

            if (mouseX < padL || mouseX > rect.width - padR) {
                hoverPoint = null;
                draw(1);
                return;
            }

            const ratio = (mouseX - padL) / plotW;
            const idx = Math.min(
                currentSim.points.length - 1,
                Math.max(0, Math.round(ratio * (currentSim.points.length - 1)))
            );
            hoverPoint = currentSim.points[idx];
            draw(1);
        });

        canvas.addEventListener("mouseleave", () => {
            if (hoverPoint) {
                hoverPoint = null;
                draw(1);
            }
        });

        // Redibujado responsivo ante cambio de tamaño de pantalla
        let resizeTimer = null;
        window.addEventListener("resize", () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => draw(animProgress), 100);
        });

        updateInputsAndCompute();
        draw(1);

        return {
            recalculate: () => {
                updateInputsAndCompute();
                draw(1);
            }
        };
    }

    /* ========================================================================
       4. PESTAÑAS ACCESIBLES (CLIC + TECLADO FLECHAS / INICIO / FIN)
       ======================================================================== */
    function initAccessibleTabs() {
        const tabs = Array.from(document.querySelectorAll(".tab-btn"));
        const panels = Array.from(document.querySelectorAll(".tab-content"));
        if (!tabs.length || !panels.length) return;

        function activateTab(selectedTab) {
            tabs.forEach((tab) => {
                const isSelected = tab === selectedTab;
                tab.classList.toggle("active", isSelected);
                tab.setAttribute("aria-selected", String(isSelected));
                tab.setAttribute("tabindex", isSelected ? "0" : "-1");
            });

            panels.forEach((panel) => {
                const isTarget = panel.id === selectedTab.dataset.tab;
                panel.classList.toggle("active", isTarget);
            });
        }

        tabs.forEach((tab, index) => {
            tab.addEventListener("click", () => activateTab(tab));

            tab.addEventListener("keydown", (evt) => {
                let nextIndex = null;
                if (evt.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
                else if (evt.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
                else if (evt.key === "Home") nextIndex = 0;
                else if (evt.key === "End") nextIndex = tabs.length - 1;

                if (nextIndex !== null) {
                    evt.preventDefault();
                    tabs[nextIndex].focus();
                    activateTab(tabs[nextIndex]);
                }
            });
        });
    }

    /* ========================================================================
       5. SCROLLSPY EN NAVEGACIÓN (INDICADOR DE SECCIÓN ACTIVA)
       ======================================================================== */
    function initNavScrollSpy() {
        const navLinks = Array.from(document.querySelectorAll(".main-nav a, .nav-links a"));
        if (!navLinks.length || !("IntersectionObserver" in window)) return;

        const sections = navLinks
            .map((link) => {
                const hash = link.getAttribute("href");
                return hash && hash.startsWith("#") ? document.querySelector(hash) : null;
            })
            .filter(Boolean);

        if (!sections.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = "#" + entry.target.id;
                    navLinks.forEach((link) => {
                        const isActive = link.getAttribute("href") === id;
                        link.classList.toggle("is-active", isActive);
                        if (isActive) {
                            link.style.color = "#FFFFFF";
                            link.style.borderBottomColor = "#469AFF";
                        } else {
                            link.style.color = "";
                            link.style.borderBottomColor = "";
                        }
                    });
                });
            },
            { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
        );

        sections.forEach((sec) => observer.observe(sec));
    }

    /* ========================================================================
       6. TRANSICIÓN LIMPIA DE BARRAS DE TELEMETRÍA AL ENTRAR EN PANTALLA
       ======================================================================== */
    function initTelemetryBars() {
        const fills = Array.from(document.querySelectorAll(".tbar-fill, .progress-fill"));
        if (!fills.length || !("IntersectionObserver" in window)) return;

        fills.forEach((bar) => {
            const targetWidth = bar.style.width || "0%";
            bar.dataset.targetWidth = targetWidth;
            bar.style.width = "0%";
            bar.style.transition = "width 0.8s cubic-bezier(0.22, 1, 0.36, 1)";
        });

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const bar = entry.target;
                    bar.style.width = bar.dataset.targetWidth || "0%";
                    obs.unobserve(bar);
                });
            },
            { threshold: 0.25 }
        );

        fills.forEach((bar) => observer.observe(bar));
    }

    /* ========================================================================
       INICIALIZACIÓN GLOBAL
       ======================================================================== */
    document.addEventListener("DOMContentLoaded", () => {
        initMissionCountdown();
        const simulator = initTrajectorySimulator();
        initAccessibleTabs();
        initNavScrollSpy();
        initTelemetryBars();
        loadTheoreticalModel(() => simulator.recalculate());
    });
})();
