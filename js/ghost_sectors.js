/**
 * APEXDRIVE MOBILE - MODULE 3: TELEMETRY GHOST & SECTORS
 */

export const GhostModule = (() => {
  const ghostData = {
    circuitId: 'TRK-01',
    circuitName: 'Apex Speed-Ring (Bogotá)',
    myLap: '34.215s',
    ghostLap: '33.980s',
    deltaOverall: '+0.235s',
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
  };

  function init() {
    renderSectors();
    renderSpeedGraph();
  }

  function renderSectors() {
    const list = document.getElementById('sectorsListContainer');
    if (!list) return;

    list.innerHTML = ghostData.sectors.map(sec => {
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

  function renderSpeedGraph() {
    const container = document.getElementById('speedGraphBars');
    if (!container) return;

    container.innerHTML = ghostData.speedPoints.map(point => {
      const myHeight = Math.min(100, (point.my / 60) * 100);
      const ghostHeight = Math.min(100, (point.ghost / 60) * 100);

      return `
        <div class="speed-bar-step">
          <div class="dual-bars-wrap">
            <div class="bar-ghost" style="height: ${ghostHeight}%;"></div>
            <div class="bar-pilot" style="height: ${myHeight}%;"></div>
          </div>
          <span class="step-dist-txt">${point.dist}</span>
        </div>
      `;
    }).join('');
  }

  return { init };
})();