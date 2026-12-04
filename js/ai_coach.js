/**
 * APEXDRIVE MOBILE - APEX AI TELEMETRY COACH
 */

import { CockpitModule } from './cockpit.js';

export const AiCoachModule = (() => {
  function init() {
    bindEvents();
  }

  function bindEvents() {
    const aiDrawer = document.getElementById('aiCoachDrawer');
    const openBtn = document.getElementById('btnOpenAiCoach');
    const openBtnGhost = document.getElementById('btnOpenAiFromGhost');
    const closeBtn = document.getElementById('btnCloseAiSheet');
    const applyBtn = document.getElementById('btnApplyAiSim');

    const openDrawer = () => {
      if (aiDrawer) aiDrawer.classList.add('active');
    };

    const closeDrawer = () => {
      if (aiDrawer) aiDrawer.classList.remove('active');
    };

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (openBtnGhost) openBtnGhost.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        applyBtn.classList.add('applied');
        applyBtn.innerHTML = '<i class="fa-solid fa-check"></i> ¡CORRECCIÓN APLICADA (-0.22s)!';

        // Aplica bonificación en telemetría real al Cockpit
        CockpitModule.applyDeltaBonus(0.22);

        setTimeout(() => {
          applyBtn.classList.remove('applied');
          applyBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> SIMULAR MEJORA EN TELEMETRÍA (-0.22s)';
          closeDrawer();
        }, 1200);
      });
    }
  }

  return { init };
})();