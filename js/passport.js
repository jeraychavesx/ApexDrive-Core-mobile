/**
 * APEXDRIVE MOBILE - MODULE 5: PILOT PASSPORT & LEADERBOARD
 */

export const PassportModule = (() => {
  const leaderboardData = {
    elo: [
      { pos: '01', nick: 'CyberRacer_X', team: 'Redline Dynamics', val: '1,250 PTS', isMe: true },
      { pos: '02', nick: 'ApexKitten', team: 'Ghost Racing', val: '1,180 PTS', isMe: false },
      { pos: '03', nick: 'Vortex_JP', team: 'Neón Drivers', val: '1,090 PTS', isMe: false },
      { pos: '04', nick: 'DriftKing99', team: 'Apex Factory', val: '980 PTS', isMe: false },
      { pos: '05', nick: 'TelemetryPro', team: 'Independent', val: '920 PTS', isMe: false }
    ],
    tiempos: [
      { pos: '01', nick: 'CyberRacer_X', team: 'Redline Dynamics', val: '33.980s', isMe: true },
      { pos: '02', nick: 'Vortex_JP', team: 'Neón Drivers', val: '34.110s', isMe: false },
      { pos: '03', nick: 'ApexKitten', team: 'Ghost Racing', val: '34.890s', isMe: false },
      { pos: '04', nick: 'TelemetryPro', team: 'Independent', val: '35.105s', isMe: false },
      { pos: '05', nick: 'DriftKing99', team: 'Apex Factory', val: '35.400s', isMe: false }
    ],
    victorias: [
      { pos: '01', nick: 'CyberRacer_X', team: 'Redline Dynamics', val: '18 WINS', isMe: true },
      { pos: '02', nick: 'ApexKitten', team: 'Ghost Racing', val: '14 WINS', isMe: false },
      { pos: '03', nick: 'Vortex_JP', team: 'Neón Drivers', val: '11 WINS', isMe: false },
      { pos: '04', nick: 'DriftKing99', team: 'Apex Factory', val: '8 WINS', isMe: false },
      { pos: '05', nick: 'TelemetryPro', team: 'Independent', val: '6 WINS', isMe: false }
    ]
  };

  let activeFilter = 'elo';

  function init() {
    renderLeaderboard();
    bindEvents();
  }

  function bindEvents() {
    const filterBtns = document.querySelectorAll('.btn-filter-tab');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.getAttribute('data-filter');
        renderLeaderboard();
      });
    });
  }

  function renderLeaderboard() {
    const tablePanel = document.getElementById('leaderboardTablePanel');
    if (!tablePanel) return;

    const data = leaderboardData[activeFilter] || leaderboardData.elo;

    tablePanel.innerHTML = data.map(row => {
      let posClass = '';
      if (row.pos === '01') posClass = 'top-gold';
      if (row.pos === '02') posClass = 'top-silver';
      if (row.pos === '03') posClass = 'top-bronze';

      return `
        <div class="ranking-driver-row ${row.isMe ? 'my-row' : ''}">
          <span class="rank-pos-col ${posClass}">#${row.pos}</span>
          <div class="rank-info-col">
            <div class="rank-pilot-nick">${row.nick} ${row.isMe ? '<span style="color:var(--neon-red); font-size:0.6rem;">(TÚ)</span>' : ''}</div>
            <div class="rank-pilot-team">${row.team}</div>
          </div>
          <span class="rank-metric-col">${row.val}</span>
        </div>
      `;
    }).join('');
  }

  return { init };
})();