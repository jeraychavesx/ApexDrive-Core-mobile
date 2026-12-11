/**
 * APEXDRIVE MOBILE APP - MASTER JAVASCRIPT CONTROLLER (BETA 2.5)
 * 100% Autónomo, compatible con cualquier navegador y sincronización LAN vía WebSockets/REST.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. ESTADO GLOBAL DE LA APLICACIÓN
  // ==========================================================================
  const appState = {
    // Sesión de Piloto Autenticado (con persistencia en localStorage)
    session: {
      isLoggedIn: true,
      pilot: {
        callsign: 'CyberRacer_X',
        realName: 'Alex Silva R.',
        number: '07',
        category: 'APEX S-CLASS PRO LICENSED',
        fiaId: 'APX-2026-COL-0084',
        team: 'Redline Dynamics FPV',
        bloodType: 'O POSITIVO (O+)',
        elo: 1250,
        races: 34,
        wins: 14,
        podiums: 26,
        chassis: 'ApexDrive Zero-1 (PETG Carbon)',
        motor: 'Brushless 3500KV Spec A',
        weight: '482g',
        rfChannel: 'CH-R1 (5658 MHz)'
      }
    },

    // Estado de Conexión LAN con el Servidor
    network: {
      isWsConnected: false,
      serverUrl: window.location.protocol === 'file:' ? 'http://localhost:3000' : '',
      wsUrl: window.location.protocol === 'file:' ? 'ws://localhost:3000/ws/telemetry' : `ws://${window.location.host}/ws/telemetry`,
      latencyMs: 11
    },

    // Telemetría en Vivo (Cockpit)
    telemetry: {
      speed: 5.0,
      rpm: 1550,
      maxRpm: 9200,
      gear: 1,
      throttle: 9,
      delta: -0.28,
      position: 2,
      totalDrivers: 16,
      currentLap: 4,
      totalLaps: 10,
      batteryVoltage: 8.12,
      batteryPct: 88,
      escTemp: 42.5,
      isBoosting: false,
      cameraIdx: 0,
      cameras: ['CAM 1 - ON-BOARD FPV', 'CAM 2 - CHICANE', 'CAM 3 - OVERVIEW']
    },

    // Módulo En Vivo & Transmisión
    liveStream: {
      activeSource: 'cam1',
      isAudioOn: true,
      viewers: 142,
      youtubeChannel: 'ApexDriveOfficial'
    },

    // Archivo Histórico de Grabaciones (Replays / VODs por Fecha)
    replays: {
      activeDateFilter: 'all',
      list: [
        {
          id: 'REP-2026-10-28',
          title: 'Gran Final Cyberpunk Sprint Nocturno',
          date: '28 OCT 2026',
          dateGroup: '2026-10',
          circuit: 'TRK-03 SnakeBite Zone',
          duration: '18:42 MIN',
          winner: 'CyberRacer_X',
          thumbImg: 'assets/img/car.png',
          spec: 'Zero-1 Spec A • 12 Vueltas'
        },
        {
          id: 'REP-2026-10-14',
          title: 'Copa Zero-1 LAN Masters Bogotá',
          date: '14 OCT 2026',
          dateGroup: '2026-10',
          circuit: 'TRK-01 Speed-Ring LAN',
          duration: '22:15 MIN',
          winner: 'KAIZEN-01',
          thumbImg: 'assets/img/car.png',
          spec: 'Zero-1 Spec A • 15 Vueltas'
        },
        {
          id: 'REP-2026-09-20',
          title: 'Clasificatoria Time Attack Primavera',
          date: '20 SEP 2026',
          dateGroup: '2026-09',
          circuit: 'TRK-02 Kyalami FPV RC',
          duration: '14:30 MIN',
          winner: 'VALKYRIE-09',
          thumbImg: 'assets/img/car.png',
          spec: 'Zero-1 Spec A • 8 Vueltas'
        },
        {
          id: 'REP-2026-08-15',
          title: 'Torneo Apertura LiPo Cup #2',
          date: '15 AGO 2026',
          dateGroup: '2026-08',
          circuit: 'TRK-04 The Grid 90°',
          duration: '25:10 MIN',
          winner: 'CyberRacer_X',
          thumbImg: 'assets/img/car.png',
          spec: 'Zero-1 Spec A • 20 Vueltas'
        }
      ]
    },

    // Datos del Módulo Ghost / Sectores
    ghost: {
      sectors: [
        { id: 'S1', name: 'Recta Principal & Curva 1', current: 11.24, pb: 11.18, record: 11.10, status: 'purple' },
        { id: 'S2', name: 'Chicana Técnica en S', current: 12.82, pb: 12.60, record: 12.45, status: 'yellow' },
        { id: 'S3', name: 'Horquilla y Aceleración', current: 10.15, pb: 10.15, record: 10.43, status: 'green' }
      ],
      speedPoints: [
        { dist: '0m', my: 42, ghost: 43 },
        { dist: '20m', my: 52, ghost: 54 },
        { dist: '40m', my: 38, ghost: 41 },
        { dist: '60m', my: 32, ghost: 30 },
        { dist: '80m', my: 49, ghost: 50 },
        { dist: '100m', my: 53, ghost: 55 }
      ]
    },

    // Torneos y Salas LAN
    tournaments: [
      {
        id: 'TRN-2026-01',
        title: 'ApexDrive Grand Prix Bogotá 2026',
        date: '10 Oct 2026',
        time: '18:00 HRS',
        circuit: 'TRK-01 Speed-Ring (LAN Centro)',
        status: 'LIVE',
        registered: 16,
        max: 16,
        prize: '$2,500 USD + Trofeo Físico',
        desc: 'Manga estelar con teleoperación FPV en pista real. Chasis estandarizado Zero-1.',
        isRegistered: true
      },
      {
        id: 'TRN-2026-02',
        title: 'Sprint Cup Edición Neón',
        date: '17 Oct 2026',
        time: '19:30 HRS',
        circuit: 'TRK-03 SnakeBite Drift Zone',
        status: 'OPEN',
        registered: 11,
        max: 16,
        prize: '$1,000 USD + Set Neumáticos Pro',
        desc: 'Clasificatoria 1v1 Time Attack en circuito técnico de alta exigencia.',
        isRegistered: false
      },
      {
        id: 'TRN-2026-03',
        title: 'Torneo Nocturno Endurance LiPo',
        date: '24 Oct 2026',
        time: '20:00 HRS',
        circuit: 'TRK-05 Infinity Loop (Paso Elevado)',
        status: 'OPEN',
        registered: 6,
        max: 16,
        prize: '$1,800 USD + Baterías 2S Spec',
        desc: 'Carrera de 25 vueltas con parada táctica en pits y gestión de batería.',
        isRegistered: false
      }
    ],

    // Clasificación Leaderboard
    leaderboard: {
      activeFilter: 'elo',
      data: {
        elo: [
          { pos: '01', nick: 'CyberRacer_X', team: 'Redline Dynamics', val: '1,250 PTS', isMe: true },
          { pos: '02', nick: 'KAIZEN-01', team: 'Apex Factory', val: '1,180 PTS', isMe: false },
          { pos: '03', nick: 'VALKYRIE-09', team: 'Ghost Racing', val: '1,090 PTS', isMe: false },
          { pos: '04', nick: 'Vortex_JP', team: 'Neón Drivers', val: '980 PTS', isMe: false },
          { pos: '05', nick: 'DriftKing99', team: 'Independent', val: '920 PTS', isMe: false }
        ],
        tiempos: [
          { pos: '01', nick: 'CyberRacer_X', team: 'Redline Dynamics', val: '33.980s', isMe: true },
          { pos: '02', nick: 'KAIZEN-01', team: 'Apex Factory', val: '34.110s', isMe: false },
          { pos: '03', nick: 'VALKYRIE-09', team: 'Ghost Racing', val: '34.890s', isMe: false },
          { pos: '04', nick: 'Vortex_JP', team: 'Neón Drivers', val: '35.105s', isMe: false },
          { pos: '05', nick: 'DriftKing99', team: 'Independent', val: '35.400s', isMe: false }
        ],
        victorias: [
          { pos: '01', nick: 'CyberRacer_X', team: 'Redline Dynamics', val: '14 WINS', isMe: true },
          { pos: '02', nick: 'KAIZEN-01', team: 'Apex Factory', val: '12 WINS', isMe: false },
          { pos: '03', nick: 'VALKYRIE-09', team: 'Ghost Racing', val: '9 WINS', isMe: false },
          { pos: '04', nick: 'Vortex_JP', team: 'Neón Drivers', val: '7 WINS', isMe: false },
          { pos: '05', nick: 'DriftKing99', team: 'Independent', val: '5 WINS', isMe: false }
        ]
      }
    }
  };

  // Cargar sesión guardada de localStorage si existe
  try {
    const savedSession = localStorage.getItem('apexdrive_pilot_session');
    if (savedSession) {
      const parsed = JSON.parse(savedSession);
      Object.assign(appState.session.pilot, parsed);
    }
  } catch (e) {}

  // ==========================================================================
  // 2. CONEXIÓN WEBSOCKET LAN CON APEXDRIVE SERVER (Auto-Sync)
  // ==========================================================================
  let telemetrySocket = null;

  function initWebSocketConnection() {
    try {
      telemetrySocket = new WebSocket(appState.network.wsUrl);

      telemetrySocket.onopen = () => {
        appState.network.isWsConnected = true;
        console.log('📡 [ApexDrive WS] Conectado al Servidor Central LAN:', appState.network.wsUrl);
      };

      telemetrySocket.onmessage = (event) => {
        try {
          const packet = JSON.parse(event.data);
          if (packet.type === 'TELEMETRY_FRAME' && packet.data) {
            const frame = packet.data;
            const t = appState.telemetry;
            t.speed = frame.telemetry.speedKmH;
            t.rpm = frame.telemetry.rpm;
            t.gear = frame.telemetry.gear;
            t.throttle = frame.telemetry.throttlePct;
            t.delta = frame.timing.deltas.total;
            t.currentLap = frame.timing.lapNumber;
            t.batteryVoltage = frame.telemetry.batteryVoltage;
            t.batteryPct = frame.telemetry.batteryPct;
            t.escTemp = frame.telemetry.escTempC;
            t.isBoosting = frame.telemetry.boostActive;
          }
        } catch (e) {}
      };

      telemetrySocket.onerror = () => { appState.network.isWsConnected = false; };
      telemetrySocket.onclose = () => {
        appState.network.isWsConnected = false;
        setTimeout(initWebSocketConnection, 5000);
      };
    } catch (err) {}
  }

  initWebSocketConnection();

  // ==========================================================================
  // 3. NAVEGACIÓN ENTRE LAS 5 PESTAÑAS
  // ==========================================================================
  const navTabs = document.querySelectorAll('.nav-tab-btn');
  const views = document.querySelectorAll('.tab-view');
  const hexNav = document.getElementById('hexNav');
  const hexToggle = document.getElementById('hexNavToggle');
  const hexOptions = document.getElementById('hexNavOptions');
  const hexBackdrop = document.getElementById('hexNavBackdrop');
  const appHeader = document.querySelector('.app-header-hud');
  const appMain = document.querySelector('.app-view-container');

  function setMenuOpen(open) {
    hexOptions.hidden = !open;
    hexBackdrop.hidden = !open;
    hexNav.classList.toggle('is-open', open);
    hexToggle.setAttribute('aria-expanded', String(open));
    hexToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    // El contenido detrás del menú no debe recibir foco ni interacciones.
    appHeader.inert = open;
    appMain.inert = open;
    if (!open) hexToggle.focus();
  }
  hexToggle.addEventListener('click', () => setMenuOpen(hexToggle.getAttribute('aria-expanded') !== 'true'));
  hexBackdrop.addEventListener('click', () => setMenuOpen(false));
  hexNav.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || hexOptions.hidden) return;
    const controls = [hexToggle, ...navTabs];
    const index = controls.indexOf(document.activeElement);
    event.preventDefault();
    const next = event.shiftKey ? (index <= 0 ? controls.length - 1 : index - 1) : (index + 1) % controls.length;
    controls[next].focus();
  });

  function switchTab(targetTabId) {
    navTabs.forEach(btn => {
      const active = btn.getAttribute('data-tab') === targetTabId;
      btn.classList.toggle('active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    views.forEach(v => {
      v.classList.toggle('active', v.id === targetTabId);
    });

    if (targetTabId === 'viewLive') renderReplaysArchive();
    if (targetTabId === 'viewGhost') renderGhostModule();
    if (targetTabId === 'viewTournaments') renderTournamentsModule();
    if (targetTabId === 'viewPassport') renderPassportModule();
  }

  navTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      if (tabId) { switchTab(tabId); setMenuOpen(false); appMain.scrollTop = 0; }
    });
  });

  // ==========================================================================
  // 4. MÓDULO 1: COCKPIT FPV HUD & CONTROLES
  // ==========================================================================
  const btnCycleCam = document.getElementById('btnCycleCam');
  const fpvCamLabel = document.getElementById('fpvCamLabel');

  if (btnCycleCam && fpvCamLabel) {
    btnCycleCam.addEventListener('click', () => {
      appState.telemetry.cameraIdx = (appState.telemetry.cameraIdx + 1) % appState.telemetry.cameras.length;
      fpvCamLabel.textContent = appState.telemetry.cameras[appState.telemetry.cameraIdx];
    });
  }

  // Botón Nitro / Boost
  const boostBtn = document.getElementById('btnBoostAction');
  if (boostBtn) {
    const startBoost = (e) => {
      if (e) e.preventDefault();
      appState.telemetry.isBoosting = true;
      boostBtn.classList.add('boosting');
      boostBtn.innerHTML = '<i class="fa-solid fa-fire-flame-curved"></i> ¡NITRO / BOOST ACTIVO!';

      if (telemetrySocket && telemetrySocket.readyState === WebSocket.OPEN) {
        telemetrySocket.send(JSON.stringify({ type: 'BOOST' }));
      }
    };

    const stopBoost = (e) => {
      if (e) e.preventDefault();
      appState.telemetry.isBoosting = false;
      boostBtn.classList.remove('boosting');
      boostBtn.innerHTML = '<i class="fa-solid fa-bolt"></i> MANTÉN PRESIONADO PARA ACELERAR';
    };

    boostBtn.addEventListener('mousedown', startBoost);
    boostBtn.addEventListener('mouseup', stopBoost);
    boostBtn.addEventListener('mouseleave', stopBoost);
    boostBtn.addEventListener('touchstart', startBoost, { passive: false });
    boostBtn.addEventListener('touchend', stopBoost);
    boostBtn.addEventListener('touchcancel', stopBoost);
  }

  // Bucle de Renderizado de Telemetría Dinámica (120ms)
  setInterval(() => {
    const t = appState.telemetry;

    if (!appState.network.isWsConnected) {
      if (t.isBoosting) {
        t.throttle = Math.min(100, t.throttle + 4);
        t.speed = Math.min(58.5, t.speed + 0.9);
        t.rpm = Math.min(9200, t.rpm + 260);
      } else {
        // En modo demo se desacelera de forma gradual hacia una velocidad baja.
        const jitter = (Math.random() - 0.5) * 0.16;
        t.speed = Math.max(3, Math.min(58.5, t.speed + (5 - t.speed) * 0.012 + jitter));
        t.throttle = Math.max(5, Math.min(100, Math.round((t.speed / 58) * 100)));
      }
      t.rpm = Math.max(850, Math.min(9200, Math.round(850 + t.speed * 140)));
      t.gear = t.rpm > 7200 ? 3 : t.rpm > 4500 ? 2 : 1;
      t.delta = parseFloat((t.delta + (Math.random() - 0.52) * 0.02).toFixed(2));
    }

    const rpmVal = document.getElementById('cockpitRpmVal');
    if (rpmVal) rpmVal.textContent = t.rpm.toString().padStart(4, '0');

    const gearEl = document.getElementById('cockpitGear');
    if (gearEl) gearEl.textContent = `GEAR ${t.gear}`;

    const throttleEl = document.getElementById('cockpitThrottlePwm');
    if (throttleEl) throttleEl.textContent = `PWM: ${t.throttle}%`;

    const speedVal = document.getElementById('cockpitSpeedVal');
    if (speedVal) speedVal.textContent = t.speed.toFixed(1);

    const speedFill = document.getElementById('cockpitSpeedFill');
    if (speedFill) speedFill.style.width = `${Math.min(100, (t.speed / 60) * 100)}%`;

    const batteryEl = document.getElementById('cockpitBatteryVal');
    if (batteryEl) batteryEl.textContent = `${t.batteryVoltage.toFixed(2)}V (${t.batteryPct}%)`;

    const escTempEl = document.getElementById('cockpitEscTempVal');
    if (escTempEl) escTempEl.textContent = `${t.escTemp.toFixed(1)}°C`;

    const leds = document.querySelectorAll('.shift-led');
    const activeCount = Math.floor((t.rpm / t.maxRpm) * leds.length);
    leds.forEach((led, idx) => {
      led.classList.toggle('active', idx < activeCount);
    });

    const deltaBadge = document.getElementById('cockpitDeltaBadge');
    if (deltaBadge) {
      const isNeg = t.delta <= 0;
      deltaBadge.className = `delta-badge ${isNeg ? 'delta-neg' : 'delta-pos'}`;
      deltaBadge.textContent = `DELTA: ${t.delta > 0 ? '+' : ''}${t.delta.toFixed(2)}s`;
    }
  }, 120);

  // ==========================================================================
  // 5. NUEVO MÓDULO: COMPETENCIAS EN VIVO & ARCHIVO DE GRABACIONES
  // ==========================================================================
  const sourcePills = document.querySelectorAll('.btn-source-pill');
  const liveFpvFeed = document.getElementById('liveFpvFeed');
  const liveYoutubeFeed = document.getElementById('liveYoutubeFeed');
  const liveFeedSourceTitle = document.getElementById('liveFeedSourceTitle');

  sourcePills.forEach(pill => {
    pill.addEventListener('click', () => {
      sourcePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const src = pill.getAttribute('data-source');
      appState.liveStream.activeSource = src;

      if (src === 'youtube') {
        liveFpvFeed?.classList.remove('active');
        liveYoutubeFeed?.classList.add('active');
      } else {
        liveYoutubeFeed?.classList.remove('active');
        liveFpvFeed?.classList.add('active');

        if (liveFeedSourceTitle) {
          if (src === 'cam1') liveFeedSourceTitle.textContent = 'FPV CÁMARA 1 - ON-BOARD ZERO-1';
          if (src === 'cam2') liveFeedSourceTitle.textContent = 'FPV CÁMARA 2 - CHICANA EN S';
          if (src === 'cam3') liveFeedSourceTitle.textContent = 'CÁMARA 3 - PADDOCK & PIT LANE';
        }
      }
    });
  });

  const btnToggleLiveAudio = document.getElementById('btnToggleLiveAudio');
  if (btnToggleLiveAudio) {
    btnToggleLiveAudio.addEventListener('click', () => {
      appState.liveStream.isAudioOn = !appState.liveStream.isAudioOn;
      btnToggleLiveAudio.innerHTML = appState.liveStream.isAudioOn
        ? '<i class="fa-solid fa-volume-high"></i> AUDIO ON'
        : '<i class="fa-solid fa-volume-xmark"></i> MUTE';
    });
  }

  function renderReplaysArchive() {
    const listContainer = document.getElementById('replaysGridList');
    if (!listContainer) return;

    const filter = appState.replays.activeDateFilter;
    const items = filter === 'all'
      ? appState.replays.list
      : appState.replays.list.filter(r => r.dateGroup === filter);

    listContainer.innerHTML = items.map(r => `
      <div class="replay-card">
        <div class="replay-thumb-wrap">
          <img src="${r.thumbImg}" alt="${r.title}" class="replay-thumb-img">
          <span class="replay-duration-badge">${r.duration}</span>
        </div>
        <div class="replay-info-col">
          <div class="replay-date-row">
            <span class="replay-date-txt"><i class="fa-regular fa-calendar"></i> ${r.date}</span>
            <span class="replay-circuit-badge">${r.circuit}</span>
          </div>
          <div class="replay-title-txt">${r.title}</div>
          <div class="replay-winner-row">
            <span class="replay-winner-txt"><i class="fa-solid fa-trophy"></i> Ganador: ${r.winner}</span>
            <button class="btn-play-replay" data-replay-id="${r.id}">
              <i class="fa-solid fa-play"></i> REPLAY
            </button>
          </div>
        </div>
      </div>
    `).join('');

    listContainer.querySelectorAll('.btn-play-replay').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const repId = e.currentTarget.getAttribute('data-replay-id');
        const replay = appState.replays.list.find(r => r.id === repId);
        if (replay && liveFeedSourceTitle) {
          liveFeedSourceTitle.textContent = `REPLAY: ${replay.title.toUpperCase()}`;
          document.querySelector('.app-view-container')?.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  }

  const replayFilterChips = document.querySelectorAll('.replay-filter-chip');
  replayFilterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      replayFilterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      appState.replays.activeDateFilter = chip.getAttribute('data-date-filter') || 'all';
      renderReplaysArchive();
    });
  });

  // ==========================================================================
  // 6. MÓDULO 3: SECTORES F1 & GHOST
  // ==========================================================================
  function renderGhostModule() {
    const list = document.getElementById('sectorsListContainer');
    if (list) {
      list.innerHTML = appState.ghost.sectors.map(sec => {
        let statusLabel = 'SIN MEJORA';
        if (sec.status === 'purple') statusLabel = 'RÉCORD SESIÓN';
        if (sec.status === 'green') statusLabel = 'MEJOR PERSONAL';

        return `
          <div class="sector-tile-card status-${sec.status}">
            <div class="sector-tile-header">
              <div class="sector-id-wrap">
                <span class="sector-num-badge">${sec.id}</span>
                <span class="sector-name-txt">${sec.name}</span>
              </div>
              <span class="sector-status-pill">${statusLabel}</span>
            </div>
            <div class="sector-times-row">
              <div class="sector-time-col">
                <span class="col-label">ACTUAL</span>
                <span class="col-value active-val">${sec.current.toFixed(2)}s</span>
              </div>
              <div class="sector-time-col">
                <span class="col-label">MEJOR PERS.</span>
                <span class="col-value">${sec.pb.toFixed(2)}s</span>
              </div>
              <div class="sector-time-col">
                <span class="col-label">RÉCORD PISTA</span>
                <span class="col-value" style="color: var(--accent-purple);">${sec.record.toFixed(2)}s</span>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    const graph = document.getElementById('speedGraphBars');
    if (graph) {
      graph.innerHTML = appState.ghost.speedPoints.map(p => {
        const myHeight = Math.min(100, (p.my / 60) * 100);
        const ghostHeight = Math.min(100, (p.ghost / 60) * 100);

        return `
          <div class="speed-bar-step">
            <div class="dual-bars-wrap">
              <div class="bar-ghost" style="height: ${ghostHeight}%;"></div>
              <div class="bar-pilot" style="height: ${myHeight}%;"></div>
            </div>
            <span class="step-dist-txt">${p.dist}</span>
          </div>
        `;
      }).join('');
    }
  }

  // ==========================================================================
  // 7. MÓDULO 4: TORNEOS LAN & EVENTOS
  // ==========================================================================
  function renderTournamentsModule() {
    const grid = document.getElementById('tournamentsGridContainer');
    if (!grid) return;

    grid.innerHTML = appState.tournaments.map(t => {
      const isFull = t.registered >= t.max;
      return `
        <div class="tournament-card ${t.isRegistered ? 'card-registered' : ''}">
          <div class="trn-header">
            <div>
              <div class="trn-title">${t.title}</div>
              <div class="trn-date"><i class="fa-regular fa-calendar"></i> ${t.date} • ${t.time}</div>
            </div>
            <span class="trn-status-badge badge-${t.status.toLowerCase()}">${t.status}</span>
          </div>
          <div class="trn-body">
            <div class="trn-circuit"><i class="fa-solid fa-road"></i> ${t.circuit}</div>
            <div class="trn-desc">${t.desc}</div>
            <div class="trn-meta-row">
              <span class="trn-prize"><i class="fa-solid fa-trophy"></i> ${t.prize}</span>
              <span class="trn-capacity"><i class="fa-solid fa-users"></i> ${t.registered}/${t.max} PILOTOS</span>
            </div>
          </div>
          <div class="trn-actions">
            ${t.isRegistered
              ? `<button class="btn-action-viewpass" data-trn-id="${t.id}"><i class="fa-solid fa-qrcode"></i> VER PASE DE BOXES</button>`
              : `<button class="btn-action-register" data-trn-id="${t.id}" ${isFull ? 'disabled' : ''}>
                  ${isFull ? 'CUPOS AGOTADOS' : '<i class="fa-solid fa-flag-checkered"></i> INSCRIBIRSE AHORA'}
                 </button>`
            }
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.btn-action-register').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const trnId = e.currentTarget.getAttribute('data-trn-id');
        openRegistrationModal(trnId);
      });
    });

    grid.querySelectorAll('.btn-action-viewpass').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const trnId = e.currentTarget.getAttribute('data-trn-id');
        openQrPassModal(trnId);
      });
    });
  }

  const regModal = document.getElementById('modalRegistration');
  const qrModal = document.getElementById('modalTicketSuccess');
  let selectedTrnId = null;

  function openRegistrationModal(trnId) {
    selectedTrnId = trnId;
    const trn = appState.tournaments.find(t => t.id === trnId);
    if (!trn) return;

    const titleEl = document.getElementById('modalTrnTitle');
    const trackEl = document.getElementById('modalTrnTrack');
    const nickInput = document.getElementById('inputPilotNick');
    const teamInput = document.getElementById('inputPilotTeam');

    if (titleEl) titleEl.textContent = trn.title;
    if (trackEl) trackEl.textContent = `${trn.circuit} (${trn.date})`;
    if (nickInput) nickInput.value = appState.session.pilot.callsign;
    if (teamInput) teamInput.value = appState.session.pilot.team;

    regModal?.classList.add('active');
  }

  function openQrPassModal(trnId) {
    const trn = appState.tournaments.find(t => t.id === trnId);
    if (!trn) return;

    const codeEl = document.getElementById('ticketPassCode');
    if (codeEl) codeEl.textContent = `PASS: APX-${trn.id.split('-')[1] || 'LAN'}-${appState.session.pilot.number}`;

    qrModal?.classList.add('active');
  }

  document.getElementById('btnCloseRegModal')?.addEventListener('click', () => { regModal?.classList.remove('active'); });
  document.getElementById('btnDismissTicket')?.addEventListener('click', () => { qrModal?.classList.remove('active'); });

  document.getElementById('formTournamentReg')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const trn = appState.tournaments.find(t => t.id === selectedTrnId);
    if (trn) {
      trn.isRegistered = true;
      trn.registered = Math.min(trn.max, trn.registered + 1);
    }
    regModal?.classList.remove('active');
    renderTournamentsModule();
    openQrPassModal(selectedTrnId);
  });

  // ==========================================================================
  // 8. MÓDULO 5: PASAPORTE DE PILOTO, FICHA DESPLEGABLE & LEADERBOARD
  // ==========================================================================
  function renderPassportModule() {
    const p = appState.session.pilot;

    const nickEl = document.getElementById('passPilotNick');
    if (nickEl) nickEl.textContent = p.callsign;

    const numEl = document.getElementById('passPilotNum');
    if (numEl) numEl.textContent = `#${p.number}`;

    const realNameEl = document.getElementById('passRealName');
    if (realNameEl) realNameEl.textContent = `${p.realName} • Bogotá, COL`;

    const tierEl = document.getElementById('passLicenseTier');
    if (tierEl) tierEl.textContent = p.category;

    const eloEl = document.getElementById('passEloScore');
    if (eloEl) eloEl.textContent = p.elo.toLocaleString();

    const goldEl = document.getElementById('passGoldTrophies');
    if (goldEl) goldEl.textContent = p.wins;

    const podiumsEl = document.getElementById('passPodiumsCount');
    if (podiumsEl) podiumsEl.textContent = p.podiums;

    const racesEl = document.getElementById('passRacesCount');
    if (racesEl) racesEl.textContent = p.races;

    const fiaIdEl = document.getElementById('expFiaId');
    if (fiaIdEl) fiaIdEl.textContent = p.fiaId;

    const teamEl = document.getElementById('expTeamName');
    if (teamEl) teamEl.textContent = p.team;

    renderLeaderboardList();
  }

  const btnTogglePassport = document.getElementById('btnTogglePassportDetails');
  const passportDrawer = document.getElementById('passportExpandedDrawer');
  const toggleBtnText = document.getElementById('togglePassportBtnText');

  if (btnTogglePassport && passportDrawer) {
    btnTogglePassport.addEventListener('click', () => {
      const isOpen = passportDrawer.classList.toggle('active');
      btnTogglePassport.classList.toggle('active', isOpen);

      if (toggleBtnText) {
        toggleBtnText.innerHTML = isOpen
          ? '<i class="fa-solid fa-chevron-up"></i> OCULTAR FICHA TÉCNICA'
          : '<i class="fa-solid fa-id-card-clip"></i> VER PASAPORTE COMPLETO & FICHA TÉCNICA';
      }
    });
  }

  function renderLeaderboardList() {
    const panel = document.getElementById('leaderboardTablePanel');
    if (!panel) return;

    const filter = appState.leaderboard.activeFilter;
    const items = appState.leaderboard.data[filter] || [];

    panel.innerHTML = items.map(item => `
      <div class="leader-item-row ${item.nick === appState.session.pilot.callsign ? 'item-is-me' : ''}">
        <span class="leader-pos-num">${item.pos}</span>
        <div class="leader-pilot-col">
          <div class="leader-nick">
            ${item.nick} ${item.nick === appState.session.pilot.callsign ? '<span class="you-pill">TÚ</span>' : ''}
          </div>
          <div class="leader-team">${item.team}</div>
        </div>
        <span class="leader-score-val">${item.val}</span>
      </div>
    `).join('');
  }

  const filterBtns = document.querySelectorAll('.btn-filter-tab');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      appState.leaderboard.activeFilter = btn.getAttribute('data-filter') || 'elo';
      renderLeaderboardList();
    });
  });

  // ==========================================================================
  // 9. SISTEMA DE AUTENTICACIÓN / LOG IN DE PILOTO
  // ==========================================================================
  const modalLogin = document.getElementById('modalLogin');
  const btnOpenLoginModal = document.getElementById('btnOpenLoginModal');
  const btnCloseLoginModal = document.getElementById('btnCloseLoginModal');
  const formPilotLogin = document.getElementById('formPilotLogin');
  const headerSession = document.getElementById('btnOpenLoginModal');
  function updateHeaderSession() {
    if (headerSession) headerSession.setAttribute('aria-label', `Abrir cuenta de ${appState.session.pilot.callsign} (demo)`);
  }

  function openLogin() { modalLogin?.classList.add('active'); }
  function closeLogin() { modalLogin?.classList.remove('active'); }

  if (btnOpenLoginModal) btnOpenLoginModal.addEventListener('click', openLogin);
  if (btnCloseLoginModal) btnCloseLoginModal.addEventListener('click', closeLogin);

  document.querySelectorAll('.btn-quick-pilot').forEach(btn => {
    btn.addEventListener('click', () => {
      const callsign = btn.getAttribute('data-callsign');
      const input = document.getElementById('inputLoginCallsign');
      if (input && callsign) input.value = callsign;
    });
  });

  if (formPilotLogin) {
    formPilotLogin.addEventListener('submit', (e) => {
      e.preventDefault();
      const callsignInput = document.getElementById('inputLoginCallsign');
      const callsign = callsignInput ? callsignInput.value.trim() : 'CyberRacer_X';

      // Los perfiles son únicamente datos de demostración, no autenticación.
      const demoProfiles = {
        'CyberRacer_X': { realName: 'Alex Silva R.', number: '07', elo: 1250, team: 'Redline Dynamics FPV', wins: 14, podiums: 26, races: 34, fiaId: 'APX-2026-COL-0084' },
        'KAIZEN-01': { realName: 'Alejandro Silva', number: '01', elo: 1180, team: 'Apex Factory', wins: 12, podiums: 0, races: 0, fiaId: 'DEMO' },
        'VALKYRIE-09': { realName: 'Elena Rostova', number: '09', elo: 1090, team: 'Ghost Racing', wins: 9, podiums: 0, races: 0, fiaId: 'DEMO' }
      };
      const demoProfile = demoProfiles[callsign] || { realName: 'Piloto demo', number: '--', elo: 0, team: 'Sin escudería', wins: 0, podiums: 0, races: 0, fiaId: 'DEMO' };
      Object.assign(appState.session.pilot, demoProfile, { callsign });

      updateHeaderSession();

      try {
        localStorage.setItem('apexdrive_pilot_session', JSON.stringify(appState.session.pilot));
      } catch (err) {}

      closeLogin();
      renderPassportModule();
    });
  }

  // ==========================================================================
  // 10. APEX AI TELEMETRY COACH (DRAWER ASESOR)
  // ==========================================================================
  const aiCoachDrawer = document.getElementById('aiCoachDrawer');
  const btnOpenAiCoach = document.getElementById('btnOpenAiCoach');
  const btnCloseAiSheet = document.getElementById('btnCloseAiSheet');
  const coachForm = document.getElementById('coachForm');
  const coachInput = document.getElementById('coachInput');
  const coachMessages = document.getElementById('coachMessages');
  const coachMic = document.getElementById('coachMic');
  const coachVoiceStatus = document.getElementById('coachVoiceStatus');
  let recognition = null;

  function openAiCoach() { aiCoachDrawer?.classList.add('active'); }
  function closeAiCoach() {
    aiCoachDrawer?.classList.remove('active');
    if (recognition) recognition.stop();
  }
  if (btnOpenAiCoach) btnOpenAiCoach.addEventListener('click', openAiCoach);
  if (btnCloseAiSheet) btnCloseAiSheet.addEventListener('click', closeAiCoach);

  function addCoachMessage(text, author) {
    const message = document.createElement('p');
    message.className = `coach-message coach-message-${author}`;
    message.textContent = text;
    coachMessages.appendChild(message);
    coachMessages.scrollTop = coachMessages.scrollHeight;
  }

  function coachReply(question) {
    const q = question.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const t = appState.telemetry;
    const source = appState.network.isWsConnected ? 'Último dato recibido por WebSocket' : 'Dato simulado, sin conexión al servidor';
    if (/bateria|lipo|voltaje/.test(q)) return `${source}: batería ${t.batteryVoltage.toFixed(2)} V (${t.batteryPct}%). Revisa la batería y sigue los límites seguros del fabricante antes de correr.`;
    if (/temperatura|calor|esc/.test(q)) return `${source}: temperatura del ESC ${t.escTemp.toFixed(1)} °C. Si sube demasiado, detén el vehículo y verifica los límites del fabricante.`;
    if (/velocidad|rpm|motor|marcha/.test(q)) return `${source}: ${t.speed.toFixed(1)} km/h, ${t.rpm} RPM y marcha ${t.gear}. Compara estos valores con tus vueltas anteriores para identificar tendencias.`;
    if (/delta|vuelta|tiempo/.test(q)) return `${source}: delta ${t.delta > 0 ? '+' : ''}${t.delta.toFixed(2)} s. Un delta negativo indica ventaja frente a la referencia mostrada.`;
    if (/sector|curva|fren|chicana|trazad/.test(q)) return 'Revisa la pestaña Telemetría para comparar sectores y ghost. Como punto de partida, busca frenadas progresivas y una salida limpia; este consejo no sustituye un análisis de datos real.';
    if (/torneo|registro|inscri|evento/.test(q)) return 'En Torneos puedes explorar los eventos y probar el registro. Por ahora las inscripciones y el pase de esta app son demostrativos.';
    if (/ayuda|hola|que puedes/.test(q)) return 'Puedo orientarte sobre batería, temperatura, velocidad, delta, sectores y torneos con reglas locales. Para un análisis conversacional real será necesaria una integración de IA.';
    return 'No tengo una respuesta para esa pregunta en modo demo. Prueba con batería, temperatura, velocidad, delta, sectores o torneos.';
  }

  coachForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const question = coachInput.value.trim();
    if (!question) return;
    addCoachMessage(question, 'user');
    addCoachMessage(coachReply(question), 'bot');
    coachInput.value = '';
  });

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (coachMic && SpeechRecognition && window.isSecureContext) {
    recognition = new SpeechRecognition();
    recognition.lang = 'es-CO';
    recognition.interimResults = false;
    recognition.onstart = () => { coachVoiceStatus.textContent = 'Escuchando…'; coachMic.setAttribute('aria-pressed', 'true'); };
    recognition.onresult = (event) => { coachInput.value = event.results[0][0].transcript; coachVoiceStatus.textContent = 'Texto listo para revisar y enviar.'; coachInput.focus(); };
    recognition.onerror = () => { coachVoiceStatus.textContent = 'No se pudo usar el micrófono. Revisa los permisos o escribe tu pregunta.'; };
    recognition.onend = () => { coachMic.setAttribute('aria-pressed', 'false'); };
    coachMic.addEventListener('click', () => {
      try { recognition.start(); } catch (error) { coachVoiceStatus.textContent = 'El micrófono ya está activo o no está disponible.'; }
    });
  } else if (coachMic) {
    coachMic.disabled = true;
    coachVoiceStatus.textContent = 'Dictado no disponible: usa un navegador compatible en una conexión segura y escribe tu pregunta.';
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!hexOptions.hidden) { setMenuOpen(false); return; }
      modalLogin?.classList.remove('active');
      regModal?.classList.remove('active');
      qrModal?.classList.remove('active');
      closeAiCoach();
    }
  });

  updateHeaderSession();
  renderReplaysArchive();
  renderGhostModule();
  renderTournamentsModule();
  renderPassportModule();
});
