export const TournamentsModule = (() => {
  const tournamentsData = [
    {
      id: 'TRN-2026-01',
      title: 'ApexDrive Grand Prix Bogotá 2026',
      date: '10 Oct 2026',
      time: '18:00 HRS',
      circuit: 'TRK-01 Speed-Ring (LAN Centro)',
      status: 'LIVE',
      registered: 16,
      max: 16,
      prize: '$2,500 USD + Trofeo',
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
      prize: '$1,000 USD + Set Neumáticos',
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
    },
    {
      id: 'TRN-2026-04',
      title: 'Rookie Apex Cup #4 (LAN Bogotá)',
      date: '07 Nov 2026',
      time: '16:00 HRS',
      circuit: 'TRK-04 The Grid 90°',
      status: 'UPCOMING',
      registered: 3,
      max: 16,
      prize: '$600 USD + Membresía Pro',
      desc: 'Iniciación para pilotos ELO < 1000. Chasis Zero-1 provisto por la organización.',
      isRegistered: false
    }
  ];

  let selectedTrn = null;

  function init() {
    renderTournaments();
    bindEvents();
  }

  function renderTournaments() {
    const list = document.getElementById('tournamentsListStack');
    if (!list) return;

    list.innerHTML = tournamentsData.map(trn => {
      let badgeClass = 'status-open';
      let badgeText = 'INSCRIPCIONES ABIERTAS';
      if (trn.status === 'LIVE') {
        badgeClass = 'status-live';
        badgeText = 'EN VIVO';
      } else if (trn.status === 'UPCOMING') {
        badgeClass = 'status-upcoming';
        badgeText = 'PRÓXIMAMENTE';
      }

      const isFull = trn.registered >= trn.max;

      let actionHtml = '';
      if (trn.isRegistered) {
        actionHtml = `<div class="registered-indicator"><i class="fa-solid fa-circle-check"></i> INSCRITO // TICKET ACTIVO</div>`;
      } else if (isFull) {
        actionHtml = `<div class="btn-full-room">SALA LLENA (16/16)</div>`;
      } else {
        actionHtml = `<button class="btn-register-trn" data-id="${trn.id}">INSCRIBIRSE AL TORNEO</button>`;
      }

      return `
        <div class="trn-card-item ${trn.status === 'LIVE' ? 'is-live' : ''}">
          <div class="trn-card-header">
            <span class="trn-status-badge ${badgeClass}">${badgeText}</span>
            <span class="trn-slots-count"><i class="fa-solid fa-users"></i> ${trn.registered}/${trn.max} Pilotos</span>
          </div>

          <h3 class="trn-title-text">${trn.title}</h3>

          <div class="trn-location-row">
            <i class="fa-solid fa-location-dot"></i>
            <span>${trn.circuit}</span>
          </div>

          <div class="trn-meta-strip">
            <div class="meta-chip"><i class="fa-regular fa-calendar"></i> ${trn.date}</div>
            <div class="meta-chip"><i class="fa-regular fa-clock"></i> ${trn.time}</div>
            <div class="meta-chip prize-chip"><i class="fa-solid fa-trophy"></i> ${trn.prize}</div>
          </div>

          <p class="trn-desc-text">${trn.desc}</p>

          ${actionHtml}
        </div>
      `;
    }).join('');

    // Asignar listeners a los botones de inscripción
    document.querySelectorAll('.btn-register-trn').forEach(btn => {
      btn.addEventListener('click', () => {
        const trnId = btn.getAttribute('data-id');
        openRegisterModal(trnId);
      });
    });
  }

  function bindEvents() {
    const regModal = document.getElementById('modalRegistration');
    const ticketModal = document.getElementById('modalTicketSuccess');
    const closeRegBtn = document.getElementById('btnCloseRegModal');
    const dismissTicketBtn = document.getElementById('btnDismissTicket');
    const formReg = document.getElementById('formTournamentReg');

    if (closeRegBtn && regModal) {
      closeRegBtn.addEventListener('click', () => regModal.classList.remove('active'));
    }

    if (dismissTicketBtn && ticketModal) {
      dismissTicketBtn.addEventListener('click', () => ticketModal.classList.remove('active'));
    }

    // Enviar formulario de inscripción con chasis único
    if (formReg) {
      formReg.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!selectedTrn) return;

        selectedTrn.registered = Math.min(selectedTrn.max, selectedTrn.registered + 1);
        selectedTrn.isRegistered = true;

        if (regModal) regModal.classList.remove('active');

        // Generar código de ticket digital QR
        const passCode = `APEX-LAN-${Math.floor(1000 + Math.random() * 9000)}`;
        const codeEl = document.getElementById('ticketPassCode');
        if (codeEl) codeEl.textContent = `PASS: ${passCode}`;

        if (ticketModal) ticketModal.classList.add('active');

        renderTournaments();
      });
    }
  }

  function openRegisterModal(trnId) {
    selectedTrn = tournamentsData.find(t => t.id === trnId);
    if (!selectedTrn) return;

    const modal = document.getElementById('modalRegistration');
    const titleEl = document.getElementById('modalTrnTitle');
    const trackEl = document.getElementById('modalTrnTrack');

    if (titleEl) titleEl.textContent = selectedTrn.title;
    if (trackEl) trackEl.textContent = selectedTrn.circuit;

    if (modal) modal.classList.add('active');
  }

  return { init };
})();