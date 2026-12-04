/**
 * APEXDRIVE MOBILE - MODULE 1: COCKPIT & DYNAMIC HUD
 */

export const CockpitModule = (() => {
  // Estado local de la telemetría
  const state = {
    speed: 44.8,
    rpm: 5400,
    maxRpm: 9200,
    gear: 2,
    throttle: 78,
    delta: -0.28,
    position: 2,
    totalDrivers: 16,
    currentLap: 4,
    totalLaps: 10,
    bestLap: '34.215s',
    flag: 'GREEN',
    isBoosting: false,
    cameraIdx: 0,
    cameras: ['CAM 1 - ON-BOARD', 'CAM 2 - CHICANE', 'CAM 3 - OVERVIEW']
  };

  let loopInterval = null;

  function init() {
    bindEvents();
    startTelemetryLoop();
    updateUI();
  }

  function bindEvents() {
    // 1. Conmutador de Cámaras FPV
    const cycleCamBtn = document.getElementById('btnCycleCam');
    if (cycleCamBtn) {
      cycleCamBtn.addEventListener('click', () => {
        state.cameraIdx = (state.cameraIdx + 1) % state.cameras.length;
        const camLabel = document.getElementById('fpvCamLabel');
        if (camLabel) camLabel.textContent = state.cameras[state.cameraIdx];
      });
    }

    // 2. Botones de Banderas de Comisaría
    const flagBtns = document.querySelectorAll('.btn-flag-option');
    flagBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        flagBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const flag = btn.getAttribute('data-flag');
        setRaceFlag(flag);
      });
    });

    // 3. Botón de Aceleración Overdrive (Mouse y Pantallas Táctiles)
    const boostBtn = document.getElementById('btnBoostOverdrive');
    if (boostBtn) {
      const startBoost = (e) => {
        e.preventDefault();
        state.isBoosting = true;
        boostBtn.classList.add('boosting');
        boostBtn.innerHTML = '<i class="fa-solid fa-fire"></i> ¡OVERDRIVE ACTIVADO (9200 RPM)!';
        if (navigator.vibrate) navigator.vibrate([30, 50, 30]);
      };

      const stopBoost = () => {
        state.isBoosting = false;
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
  }

  function setRaceFlag(flag) {
    state.flag = flag;
    const flagIndicator = document.getElementById('headerFlagIndicator');
    const flagLabel = document.getElementById('headerFlagLabel');

    let color = '#10b981';
    if (flag === 'YELLOW') color = '#f59e0b';
    if (flag === 'CHECKERED') color = '#ffffff';

    if (flagIndicator) flagIndicator.style.backgroundColor = color;
    if (flagLabel) {
      flagLabel.textContent = `FLAG: ${flag}`;
      flagLabel.style.color = color;
    }
  }

  function startTelemetryLoop() {
    if (loopInterval) clearInterval(loopInterval);

    loopInterval = setInterval(() => {
      if (state.isBoosting) {
        state.throttle = Math.min(100, state.throttle + 4);
        state.speed = Math.min(58.5, state.speed + 0.9);
        state.rpm = Math.min(9200, state.rpm + 250);
      } else {
        const speedJitter = (Math.random() - 0.48) * 0.8;
        state.speed = Math.max(36.0, Math.min(54.5, state.speed + speedJitter));
        state.rpm = Math.max(3800, Math.min(8800, Math.round(state.speed * 155 + (Math.random() * 200 - 100))));
        state.throttle = Math.max(45, Math.min(95, Math.round((state.speed / 58) * 100)));
      }

      state.gear = state.rpm > 7200 ? 3 : state.rpm > 4500 ? 2 : 1;
      state.delta = parseFloat((state.delta + (Math.random() - 0.52) * 0.02).toFixed(2));

      updateUI();
    }, 120);
  }

  function updateUI() {
    // RPM
    const rpmVal = document.getElementById('cockpitRpmVal');
    if (rpmVal) rpmVal.textContent = state.rpm.toString().padStart(4, '0');

    // Marcha
    const gearIndicator = document.getElementById('cockpitGear');
    if (gearIndicator) gearIndicator.textContent = `GEAR ${state.gear}`;

    // PWM Acelerador
    const throttleEl = document.getElementById('cockpitThrottlePwm');
    if (throttleEl) throttleEl.textContent = `PWM: ${state.throttle}%`;

    // Velocidad
    const speedEl = document.getElementById('cockpitSpeedVal');
    if (speedEl) speedEl.textContent = state.speed.toFixed(1);

    const speedBar = document.getElementById('cockpitSpeedFill');
    if (speedBar) speedBar.style.width = `${Math.min(100, (state.speed / 60) * 100)}%`;

    // Shift Lights (8 LEDs)
    const leds = document.querySelectorAll('.shift-led');
    const totalLeds = leds.length;
    const activeCount = Math.floor((state.rpm / state.maxRpm) * totalLeds);

    leds.forEach((led, idx) => {
      if (idx < activeCount) {
        led.classList.add('active');
      } else {
        led.classList.remove('active');
      }
    });

    // Delta badge
    const deltaBadge = document.getElementById('cockpitDeltaBadge');
    if (deltaBadge) {
      const isNeg = state.delta <= 0;
      deltaBadge.className = `delta-badge ${isNeg ? 'delta-neg' : 'delta-pos'}`;
      deltaBadge.textContent = `DELTA: ${state.delta > 0 ? '+' : ''}${state.delta.toFixed(2)}s`;
    }

    // Ping LAN en el header
    const lanMs = document.getElementById('lanLatencyMs');
    if (lanMs && Math.random() > 0.8) {
      lanMs.textContent = `${Math.floor(9 + Math.random() * 5)}ms`;
    }
  }

  return {
    init,
    getState: () => state,
    applyDeltaBonus: (bonus) => {
      state.delta = parseFloat((state.delta - bonus).toFixed(2));
      state.speed = parseFloat((state.speed + 2.5).toFixed(1));
      updateUI();
    }
  };
})();