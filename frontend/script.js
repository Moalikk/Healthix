const translations = {
  en: {
    navAbout: 'About Us',
    backToQueue: 'Back to Queue View',
    navDirectory: 'Directory',
    directoryFeatured: 'FEATURED',
    tabDoctors: 'Doctors',
    tabHospitals: 'Hospitals',
    ctaBook: 'Book an Appointment',
    heroTitle: 'Clarity across queues.<br />Confidence at every visit.',
    heroSubcopy:
      "Hospital check-ins shouldn't rely on guesswork, crowded lobbies, or last-minute calls. QuickCare turns specialist shifts and bed availability into <strong>one shared view</strong> &mdash; so patients know where they stand, what comes next, and when to arrive.",
    heroTagline: 'See live shifts. Book with certainty. Arrive on time.',
    scrollLine1: 'One live queue.',
    scrollLine2: 'Aligned care teams.',
    scrollLine3: 'Faster visits.',
    card1Title: 'Real-time queue status',
    card1Body: 'Patients and staff see the same queue numbers, wait estimates, and clinic room status.',
    card2Title: 'Flexible clinic schedules',
    card2Body: 'Specialist schedules and shifts can be monitored and adjusted without disrupting care flow.',
    card3Title: 'Check once, book faster',
    card3Body: 'Pick a clinic, doctor, and arrival time from home so your queue ticket is ready at check-in.',
    card4Title: 'From waiting to care',
    card4Body: 'Track inpatient and emergency bed availability early for smoother referrals and admissions.',
    aiSubtitle: "We'll reply right away",
    aiGreeting: 'Hi, I am your QuickCare health companion. You can talk to me about how you feel or ask a medical question, and I can suggest the right doctor.',
    aiPlaceholder: 'Ask me anything...',
    settingsTitle: 'Settings',
    languageLabel: 'Language',
    themeLabel: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    aboutEyebrow: 'Philosophy & Operations',
    aboutTitleHeading: 'About us',
    aboutManifesto:
      'QuickCare is a digital queue, specialist shift, and ward visibility partner built for calmer outpatient check-ins and coordinated hospital care.',
    aboutSubnote: 'One shared clock for patients, front-desk teams, and nursing stations.',
    aboutBlock1:
      'We turn fragmented clinic check-ins into predictable arrivals. From live queue numbers to room handoffs, patients see where they stand before leaving home.',
    aboutBlock2:
      'QuickCare aligns specialist schedules and active shifts in one view so receptionists can adjust delays without crowding waiting lobbies.',
    aboutBlock3:
      'Inpatient, HCU, and emergency bed availability stays visible across partner wards, helping referrals move smoothly instead of relying on last-minute calls.',
    aboutBlock4:
      'Built for everyday outpatient clinics and multi-ward networks, every status update is structured to stay calm, legible, and fast to verify.',
    aboutBlock5:
      'Whether a patient is booking a morning specialist slot or checking ward readiness, our assistant and directory keep the next step clear.',
    directoryTitle: 'Care Directory',
    bookingTitle: 'Book a Visit',
    bookingLead:
      'Our medical team is ready to help you arrive on time without guessing the queue. Pick your specialist and preferred slot.',
    patientNameLabel: 'Patient Name',
    specialistLabel: 'Specialist',
    timeLabel: 'Preferred Time',
    confirmTicket: 'Confirm Queue Ticket',
    activeQueueLabel: 'Active Queue',
    totalLabel: 'Total',
    openLabel: 'Open',
    occupiedLabel: 'Occupied',
    bookingConfirmed: (name, time) => `Ticket reserved for ${name} at ${time}.`,
    aiReply: (q) =>
      `Checked active shifts for "${q}". Morning queues are open in Internal Medicine (A-14) and Pediatrics (B-09).`,
    aiAttachedNote: 'Attached visit note reference: #QC-NOTE-01.',
  },
  id: {
    navAbout: 'Tentang Kami',
    backToQueue: 'Kembali ke Antrean',
    navDirectory: 'Direktori',
    directoryFeatured: 'UNGGULAN',
    tabDoctors: 'Dokter',
    tabHospitals: 'Rumah Sakit',
    ctaBook: 'Booking Jadwal',
    heroTitle: 'Antrean lebih jelas.<br />Kunjungan lebih tenang.',
    heroSubcopy:
      'Check-in rumah sakit tidak perlu lagi mengandalkan tebakan, lobi penuh, atau panggilan mendadak. QuickCare menyatukan jadwal dokter dan ketersediaan bed dalam <strong>satu tampilan bersama</strong> &mdash; agar pasien tahu posisi antrean dan waktu datangnya.',
    heroTagline: 'Pantau shift aktif. Reservasi pasti. Datang tepat waktu.',
    scrollLine1: 'Satu antrean aktif.',
    scrollLine2: 'Tim medis selaras.',
    scrollLine3: 'Kunjungan lebih cepat.',
    card1Title: 'Status antrean real-time',
    card1Body: 'Pasien dan petugas melihat nomor antrean, estimasi tunggu, dan ruang poli yang sama.',
    card2Title: 'Jadwal poli fleksibel',
    card2Body: 'Jadwal dokter spesialis dan shift dapat dipantau serta disesuaikan tanpa mengganggu alur.',
    card3Title: 'Cek sekali, booking cepat',
    card3Body: 'Pilih poli, dokter, dan jam kedatangan dari rumah — tiket antrean siap saat check-in.',
    card4Title: 'Dari tunggu ke perawatan',
    card4Body: 'Pantau ketersediaan bed rawat inap dan IGD sejak awal untuk rujukan yang lebih tertata.',
    aiSubtitle: 'Kami akan membalas segera',
    aiGreeting: 'Halo, saya teman kesehatan QuickCare. Ceritakan apa yang kamu rasakan atau tanyakan hal medis, nanti saya bantu sarankan dokter yang cocok.',
    aiPlaceholder: 'Tanyakan apa saja...',
    settingsTitle: 'Pengaturan',
    languageLabel: 'Bahasa',
    themeLabel: 'Tema',
    themeLight: 'Terang',
    themeDark: 'Gelap',
    aboutEyebrow: 'Filosofi & Operasional',
    aboutTitleHeading: 'Tentang kami',
    aboutManifesto:
      'QuickCare menyatukan antrean digital, shift spesialis, dan visibilitas bangsal agar check-in rawat jalan lebih tenang dan terkoordinasi.',
    aboutSubnote: 'Satu acuan waktu bersama untuk pasien, resepsionis, dan tim perawat.',
    aboutBlock1:
      'Kami mengubah alur check-in yang terpecah menjadi kedatangan yang terukur. Dari nomor antrean aktif hingga serah terima ruang, pasien tahu posisinya sejak dari rumah.',
    aboutBlock2:
      'QuickCare menyelaraskan jadwal dokter dan shift aktif dalam satu tampilan sehingga penyesuaian keterlambatan tidak membuat lobi menumpuk.',
    aboutBlock3:
      'Ketersediaan bed rawat inap, HCU, dan IGD tetap terlihat di bangsal mitra, membuat proses rujukan lebih mulus tanpa telepon berulang.',
    aboutBlock4:
      'Dirancang untuk klinik rawat jalan harian hingga jaringan rumah sakit mitra, setiap pembaruan status dibuat ringkas dan mudah dipastikan.',
    aboutBlock5:
      'Baik saat memesan jadwal pagi maupun mengecek kesiapan ruang, asisten dan direktori membantu langkah berikutnya tetap jelas.',
    directoryTitle: 'Direktori Layanan',
    bookingTitle: 'Booking Kunjungan',
    bookingLead:
      'Tim medis kami siap membantu Anda datang tepat waktu tanpa menebak antrean. Pilih spesialis dan waktu kedatangan yang paling sesuai.',
    patientNameLabel: 'Nama Pasien',
    specialistLabel: 'Dokter Spesialis',
    timeLabel: 'Perkiraan Jam',
    confirmTicket: 'Konfirmasi Tiket Antrean',
    activeQueueLabel: 'Antrean Aktif',
    totalLabel: 'Total',
    openLabel: 'Tersedia',
    occupiedLabel: 'Terisi',
    bookingConfirmed: (name, time) => `Tiket terdaftar untuk ${name} pukul ${time}.`,
    aiReply: (q) =>
      `Shift aktif untuk "${q}" sudah dicek. Antrean berjalan di Penyakit Dalam (A-14) dan Anak (B-09).`,
    aiAttachedNote: 'Lampiran catatan kunjungan ditambahkan: #QC-NOTE-01.',
  },
};

function makeHospitalThumb(code, hueA, hueB) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="104" viewBox="0 0 128 104">
    <defs>
      <linearGradient id="h" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${hueA}"/>
        <stop offset="100%" stop-color="${hueB}"/>
      </linearGradient>
    </defs>
    <rect width="128" height="104" rx="24" fill="url(#h)"/>
    <rect x="24" y="22" width="80" height="62" rx="10" fill="rgba(255,255,255,0.2)"/>
    <rect x="56" y="34" width="16" height="38" rx="4" fill="#ffffff"/>
    <rect x="45" y="45" width="38" height="16" rx="4" fill="#ffffff"/>
    <text x="64" y="96" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="800" fill="#ffffff">${code}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

let doctorsData = [];
let hospitalsData = [];
let directoryStatus = 'idle';
let directoryError = '';

let currentLang = localStorage.getItem('qc_lang') === 'id' ? 'id' : 'en';
let currentTheme = localStorage.getItem('qc_theme') === 'dark' ? 'dark' : 'light';
let currentDirectoryTab = 'doctors';
let directorySwitchOutTimer = null;
let directorySwitchInTimer = null;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const homeView = document.getElementById('homeView');
const aboutView = document.getElementById('aboutView');
const viewCurtain = document.getElementById('viewCurtain');
const aboutRevealEls = Array.from(document.querySelectorAll('[data-about-reveal]'));

let activeView = 'home';
let isTransitioningView = false;
let viewTransitionTimer = null;
let aboutObserver = null;

function setupAboutScrollReveal() {
  if (aboutObserver) aboutObserver.disconnect();
  aboutRevealEls.forEach((el) => el.classList.remove('is-inview'));

  if (reducedMotion || !('IntersectionObserver' in window)) {
    aboutRevealEls.forEach((el) => el.classList.add('is-inview'));
    return;
  }

  aboutObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          aboutObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  aboutRevealEls.forEach((el, idx) => {
    el.style.transitionDelay = `${Math.min(idx * 65, 260)}ms`;
    aboutObserver.observe(el);
  });

  requestAnimationFrame(() => {
    aboutRevealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('is-inview');
      }
    });
  });
}

function transitionToView(nextView) {
  if (nextView === activeView || isTransitioningView) return;
  setDropdownOpen(false);

  const outgoing = activeView === 'home' ? homeView : aboutView;
  const incoming = nextView === 'about' ? aboutView : homeView;

  clearTimeout(viewTransitionTimer);

  if (reducedMotion) {
    outgoing.classList.remove('is-active', 'is-leaving', 'is-entering');
    outgoing.setAttribute('aria-hidden', 'true');
    incoming.classList.add('is-active');
    incoming.setAttribute('aria-hidden', 'false');
    document.body.dataset.view = nextView;
    activeView = nextView;
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (nextView === 'about') setupAboutScrollReveal();
    return;
  }

  isTransitioningView = true;
  const toAbout = nextView === 'about';

  viewCurtain.classList.remove('is-entering', 'is-leaving');
  void viewCurtain.offsetWidth;
  viewCurtain.classList.add(toAbout ? 'is-entering' : 'is-leaving');

  outgoing.classList.remove('is-entering');
  outgoing.classList.add('is-leaving');

  viewTransitionTimer = setTimeout(() => {
    outgoing.classList.remove('is-active', 'is-leaving');
    outgoing.setAttribute('aria-hidden', 'true');

    window.scrollTo({ top: 0, behavior: 'auto' });
    if (nextView === 'home') {
      currentScroll = 0;
      targetScroll = 0;
      cardsWereVisible = false;
      isHidingCards = false;
      cornerCardEls.forEach((card) => {
        card.classList.remove('is-revealed', 'is-hiding');
        card.style.opacity = '0';
      });
      updateScrollTarget();
    }

    incoming.classList.add('is-active', 'is-entering');
    incoming.setAttribute('aria-hidden', 'false');
    document.body.dataset.view = nextView;
    activeView = nextView;

    if (toAbout) {
      setupAboutScrollReveal();
    } else if (aboutObserver) {
      aboutObserver.disconnect();
    }

    setTimeout(() => {
      incoming.classList.remove('is-entering');
      viewCurtain.classList.remove('is-entering', 'is-leaving');
      isTransitioningView = false;
    }, 640);
  }, 340);
}

const directoryDropdown = document.getElementById('directoryDropdown');
const directoryBtn = document.getElementById('directoryBtn');
const directoryModal = document.getElementById('directoryModal');
const directoryPanel = directoryModal.querySelector('.modal-panel');
const directoryBody = document.getElementById('directoryBody');
const bookingModal = document.getElementById('bookingModal');
const settingsModal = document.getElementById('settingsModal');

let dropdownHoverTimer = null;
const modalCloseTimers = new WeakMap();

function setDropdownOpen(open) {
  clearTimeout(dropdownHoverTimer);
  directoryDropdown.classList.toggle('is-open', open);
  directoryBtn.setAttribute('aria-expanded', String(open));
}

function openModal(modal) {
  if (!modal) return;
  const prevTimer = modalCloseTimers.get(modal);
  if (prevTimer) clearTimeout(prevTimer);
  setDropdownOpen(false);
  modal.classList.remove('is-closing');
  void modal.offsetWidth;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  if (modal === directoryModal) {
    directoryBody.classList.remove('is-switching-out', 'is-switching-in');
  }
}

function closeModal(modal) {
  if (!modal) return;
  const prevTimer = modalCloseTimers.get(modal);
  if (prevTimer) clearTimeout(prevTimer);

  const isSheet = modal === bookingModal;
  const isOpen = modal.classList.contains('is-open');

  if (!isSheet || !isOpen || reducedMotion) {
    modal.classList.remove('is-open', 'is-closing');
    modal.setAttribute('aria-hidden', 'true');
    return;
  }

  modal.classList.add('is-closing');
  modal.classList.remove('is-open');

  const timer = setTimeout(() => {
    modal.classList.remove('is-closing');
    modal.setAttribute('aria-hidden', 'true');
  }, 480);

  modalCloseTimers.set(modal, timer);
}

function buildDirectoryMarkup(tab) {
  const tDict = translations[currentLang];

  if (directoryStatus === 'loading') {
    return `<div class="queue-empty-state">Memuat data dari database...</div>`;
  }
  if (directoryStatus === 'error') {
    return `<div class="queue-empty-state">Gagal memuat data dari database: ${directoryError}</div>`;
  }

  if (tab === 'hospitals') {
    if (!hospitalsData.length) {
      return `<div class="queue-empty-state">Belum ada data rumah sakit di database.</div>`;
    }
    return `
      <div class="cards-grid">
        ${hospitalsData
          .map((h) => {
            const hasCapacity = Number.isFinite(h.total) && Number.isFinite(h.available) && Number.isFinite(h.occupied);
            const occPct = hasCapacity ? Math.round((h.occupied / Math.max(h.total, 1)) * 100) : null;
            return `
              <article class="info-card">
                <div class="dir-card-top">
                  <div class="dir-doc-identity">
                    <img
                      src="${h.photo}"
                      alt="${h.name}"
                      class="dir-hospital-thumb"
                      width="64"
                      height="52"
                    />
                    <div>
                      <h3>${h.name}</h3>
                      <p class="dir-dept">${h.ward}</p>
                      <p class="dir-dept">${h.address || h.city || ''}</p>
                    </div>
                  </div>
                  ${hasCapacity ? `<span class="queue-pill">${occPct}%</span>` : ''}
                </div>
                ${hasCapacity ? `<div class="occ-track" aria-hidden="true"><div class="occ-fill" style="width: ${occPct}%"></div></div><div class="metrics-row"><div class="metric-chip"><strong>${tDict.totalLabel}</strong><span>${h.total}</span></div><div class="metric-chip is-open"><strong>${tDict.openLabel}</strong><span>${h.available}</span></div><div class="metric-chip"><strong>${tDict.occupiedLabel}</strong><span>${h.occupied}</span></div></div>` : ''}
              </article>
            `;
          })
          .join('')}
      </div>
    `;
  }

  if (!doctorsData.length) {
    return `<div class="queue-empty-state">Belum ada data dokter di database.</div>`;
  }

  return `
    <div class="cards-grid cards-grid--doctors">
      ${doctorsData
        .map(
          (d, idx) => `
          <article class="doc-portrait-card">
            <div class="doc-portrait-frame">
              <img
                src="${encodeURI(d.photo)}"
                alt="${d.name}"
                class="doc-portrait-img"
                loading="lazy"
              />
              <div class="doc-portrait-overlay">
                <div class="doc-meta-strip">
                  <span>${d.dept || ''}</span>
                  <span>${d.hospital || ''}</span>
                </div>
                <div class="doc-name-row">
                  <h3>${d.name}</h3>
                  <span class="doc-verified" title="Verified">✓</span>
                </div>
                <p class="doc-bio">${d.bio}</p>
                <button type="button" class="doc-cta-btn" data-doc-index="${idx}">
                  ${tDict.ctaBook}
                </button>
              </div>
            </div>
          </article>
        `
        )
        .join('')}
    </div>
  `;
}

function renderDirectoryTab(tab, { animate = true } = {}) {
  const prevTab = currentDirectoryTab;
  currentDirectoryTab = tab;
  directoryPanel.classList.toggle('modal-panel--doctors', tab === 'doctors');

  directoryModal.querySelectorAll('.tab-btn').forEach((btn) => {
    const active = btn.dataset.tab === tab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  clearTimeout(directorySwitchOutTimer);
  clearTimeout(directorySwitchInTimer);

  if (!animate || reducedMotion || !directoryModal.classList.contains('is-open') || prevTab === tab) {
    directoryBody.innerHTML = buildDirectoryMarkup(tab);
    directoryBody.classList.remove('is-switching-out', 'is-switching-in');
    return;
  }

  directoryBody.classList.remove('is-switching-in');
  directoryBody.classList.add('is-switching-out');

  directorySwitchOutTimer = setTimeout(() => {
    directoryBody.innerHTML = buildDirectoryMarkup(tab);
    directoryBody.classList.remove('is-switching-out');
    directoryBody.classList.add('is-switching-in');
    directorySwitchInTimer = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        directoryBody.classList.remove('is-switching-in');
      });
    });
  }, 160);
}

const bookingHospital = document.getElementById('bookingHospital');
const bookingDoctor = document.getElementById('bookingDoctor');

function populateDoctorsByHospital(hospitalId, selectedDoctorId = '') {
  if (!bookingDoctor) return;

  if (!hospitalId) {
    bookingDoctor.innerHTML = '<option value="">Select hospital first</option>';
    bookingDoctor.disabled = true;
    return;
  }

  const filtered = doctorsData.filter((d) => String(d.hospital_id) === String(hospitalId));
  if (!filtered.length) {
    bookingDoctor.innerHTML = '<option value="">Tidak ada dokter di database</option>';
    bookingDoctor.disabled = true;
    return;
  }

  bookingDoctor.disabled = false;
  bookingDoctor.innerHTML = filtered
    .map((d) => `<option value="${d.id}">${d.name} (${d.dept})</option>`)
    .join('');

  if (selectedDoctorId && filtered.some((d) => String(d.id) === String(selectedDoctorId))) {
    bookingDoctor.value = selectedDoctorId;
  }
}

function initBookingSelects(hospitalId = '', doctorId = '') {
  if (!bookingHospital) return;
  bookingHospital.innerHTML =
    '<option value="">Select hospital</option>' +
    hospitalsData.map((h) => `<option value="${h.id}">${h.name}</option>`).join('');

  bookingHospital.value = hospitalId;
  populateDoctorsByHospital(hospitalId, doctorId);
}

initBookingSelects();

bookingHospital?.addEventListener('change', () => {
  populateDoctorsByHospital(bookingHospital.value);
});

directoryBody.addEventListener('click', (e) => {
  const btn = e.target.closest('.doc-cta-btn');
  if (!btn) return;
  const doc = doctorsData[Number(btn.dataset.docIndex)];
  if (!doc) return;
  initBookingSelects(doc.hospital_id, doc.id);
  const statusEl = document.getElementById('bookingStatus');
  if (statusEl) statusEl.textContent = '';
  closeModal(directoryModal);
  openModal(bookingModal);
});

function syncSegmentedControl(selector, isSecond) {
  document.querySelectorAll(selector).forEach((btn) => {
    const group = btn.closest('.segmented-control');
    if (group) {
      const idx = isSecond ? '1' : '0';
      group.dataset.segIndex = idx;
      group.style.setProperty('--seg-index', idx);
    }
  });
}

function applyLanguage(lang) {
  currentLang = lang === 'id' ? 'id' : 'en';
  localStorage.setItem('qc_lang', currentLang);
  document.documentElement.lang = currentLang;

  const dict = translations[currentLang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === currentLang);
  });

  syncSegmentedControl('[data-lang]', currentLang === 'id');
  renderDirectoryTab(currentDirectoryTab, { animate: false });
}

function applyTheme(theme) {
  currentTheme = theme === 'dark' ? 'dark' : 'light';
  localStorage.setItem('qc_theme', currentTheme);
  document.body.dataset.theme = currentTheme;

  document.querySelectorAll('[data-theme]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.theme === currentTheme);
  });

  syncSegmentedControl('[data-theme]', currentTheme === 'dark');
}

let langCanvas = document.getElementById('langTransitionCanvas');
if (!langCanvas) {
  langCanvas = document.createElement('canvas');
  langCanvas.id = 'langTransitionCanvas';
  langCanvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(langCanvas);
}

Object.assign(langCanvas.style, {
  position: 'fixed',
  inset: '0',
  width: '100vw',
  height: '100vh',
  zIndex: '99999',
  pointerEvents: 'none',
  display: 'none',
});

const langCtx = langCanvas.getContext('2d');
let isLangTransitioning = false;

function resizeLangCanvas() {
  if (!langCanvas || !langCtx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  langCanvas.width = Math.floor(window.innerWidth * dpr);
  langCanvas.height = Math.floor(window.innerHeight * dpr);
  langCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener('resize', resizeLangCanvas, { passive: true });
resizeLangCanvas();

function transitionLanguage(nextLang) {
  const normalized = nextLang === 'id' ? 'id' : 'en';
  if (normalized === currentLang || isLangTransitioning) return;

  if (!langCanvas || !langCtx) {
    applyLanguage(normalized);
    return;
  }

  isLangTransitioning = true;
  resizeLangCanvas();
  langCanvas.style.display = 'block';

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const dotSpacing = Math.max(28, Math.min(44, Math.floor(vw / 38)));
  const cols = Math.ceil(vw / dotSpacing) + 1;
  const rows = Math.ceil(vh / dotSpacing) + 1;
  const maxR = dotSpacing * 0.85;

  const accentColor = '#0f9d8a';
  const baseColor = currentTheme === 'dark' ? '#081215' : '#0f2428';

  const duration = 950;
  const start = performance.now();
  let swapped = false;

  function drawHalftoneFrame(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);

    const isClosing = progress < 0.5;
    const localP = isClosing ? progress * 2 : (progress - 0.5) * 2;

    if (!isClosing && !swapped) {
      applyLanguage(normalized);
      swapped = true;
    }

    langCtx.clearRect(0, 0, vw, vh);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * dotSpacing;
        const y = r * dotSpacing;
        const waveOffset = (1 - c / cols) * 0.48 + (r / rows) * 0.16;

        const accentRaw = isClosing ? localP * 1.7 - waveOffset : 1 - (localP * 1.7 - waveOffset);
        const accentScale = Math.max(0, Math.min(1, accentRaw));

        if (accentScale > 0.01) {
          langCtx.beginPath();
          langCtx.arc(x, y, maxR * accentScale, 0, Math.PI * 2);
          langCtx.fillStyle = accentColor;
          langCtx.fill();
        }

        const baseDelay = 0.14;
        const baseRaw = isClosing
          ? localP * 1.7 - waveOffset - baseDelay
          : 1 - (localP * 1.7 - waveOffset - baseDelay);
        const baseScale = Math.max(0, Math.min(1, baseRaw));

        if (baseScale > 0.01) {
          langCtx.beginPath();
          langCtx.arc(x, y, maxR * baseScale, 0, Math.PI * 2);
          langCtx.fillStyle = baseColor;
          langCtx.fill();
        }
      }
    }

    if (progress < 1) {
      requestAnimationFrame(drawHalftoneFrame);
    } else {
      langCtx.clearRect(0, 0, vw, vh);
      langCanvas.style.display = 'none';
      isLangTransitioning = false;
    }
  }

  requestAnimationFrame(drawHalftoneFrame);
}

document.querySelectorAll('[data-lang]').forEach((btn) => {
  btn.addEventListener('click', () => transitionLanguage(btn.dataset.lang));
});

document.querySelectorAll('[data-theme]').forEach((btn) => {
  btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
});

const brandReset = document.getElementById('brandReset');
if (brandReset) {
  brandReset.addEventListener('click', (e) => {
    e.preventDefault();
    if (activeView === 'about') {
      transitionToView('home');
    } else {
      snapToState(false);
    }
  });
}

document.getElementById('aboutNavBtn').addEventListener('click', () => transitionToView('about'));
document.getElementById('aboutBackBtn').addEventListener('click', () => transitionToView('home'));

directoryBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  setDropdownOpen(!directoryDropdown.classList.contains('is-open'));
});

if (finePointer) {
  directoryDropdown.addEventListener('mouseenter', () => {
    clearTimeout(dropdownHoverTimer);
    dropdownHoverTimer = setTimeout(() => setDropdownOpen(true), 90);
  });

  directoryDropdown.addEventListener('mouseleave', () => {
    clearTimeout(dropdownHoverTimer);
    dropdownHoverTimer = setTimeout(() => setDropdownOpen(false), 150);
  });
}

document.querySelectorAll('[data-directory-tab]').forEach((item) => {
  item.addEventListener('click', () => {
    renderDirectoryTab(item.dataset.directoryTab, { animate: false });
    openModal(directoryModal);
  });
});

directoryModal.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => renderDirectoryTab(btn.dataset.tab, { animate: true }));
});

document.getElementById('bookVisitBtn').addEventListener('click', () => openModal(bookingModal));
document.getElementById('aboutOpenBookingBtn').addEventListener('click', () => openModal(bookingModal));
document.getElementById('settingsBtn').addEventListener('click', () => openModal(settingsModal));

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.close);
    if (target) closeModal(target);
  });
});

[directoryModal, bookingModal, settingsModal].forEach((modal) => {
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

document.addEventListener('click', (e) => {
  if (!directoryDropdown.contains(e.target)) setDropdownOpen(false);
});

const bookingDateInput = document.getElementById('bookingDate');
if (bookingDateInput && !bookingDateInput.value) {
  bookingDateInput.valueAsDate = new Date();
}

document.getElementById('bookingForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const statusEl = document.getElementById('bookingStatus');
  const form = e.currentTarget; // simpan dulu: setelah await, e.currentTarget jadi null
  const submitBtn = form.querySelector('[type="submit"]');
  const doctor = doctorsData.find((d) => String(d.id) === String(bookingDoctor?.value));
  const appointmentDate = bookingDateInput?.value;
  const complaint = document.getElementById('bookingComplaint')?.value.trim() || '';

  if (!window.HealthixAPI?.token()) {
    if (statusEl) statusEl.textContent = 'Silakan login sebagai Citizen sebelum membuat appointment.';
    window.HealthixAPI?.showAuth();
    return;
  }
  if (!doctor || !appointmentDate) {
    if (statusEl) statusEl.textContent = 'Pilih rumah sakit, dokter, dan tanggal kunjungan.';
    return;
  }

  try {
    if (submitBtn) submitBtn.disabled = true;
    await window.HealthixAPI.request('/appointments', {
      method: 'POST',
      auth: true,
      body: {
        department_id: doctor.department_id,
        doctor_id: doctor.id,
        appointment_date: appointmentDate,
        complaint,
      },
    });
    if (statusEl) statusEl.textContent = 'Permintaan appointment berhasil dikirim. Status: menunggu konfirmasi.';
    form.reset();
    if (bookingDateInput) bookingDateInput.valueAsDate = new Date();
    await window.HealthixAPI.loadAppointments();
    if (profileDrawer?.classList.contains('is-open')) renderProfileQueues();
  } catch (error) {
    if (statusEl) statusEl.textContent = error.message || 'Gagal mengirim appointment.';
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});

const aiWidgetWrap = document.querySelector('.ai-widget-wrap');
const aiChatPanel = document.getElementById('aiChatPanel');
const aiToggleBtn = document.getElementById('aiToggleBtn');
const aiCloseBtn = document.getElementById('aiCloseBtn');
const aiExpandBtn = document.getElementById('aiExpandBtn');
const aiChatForm = document.getElementById('aiChatForm');
const aiChatInput = document.getElementById('aiChatInput');
const aiMessages = document.getElementById('aiMessages');

function setAiOpen(open) {
  aiWidgetWrap.classList.toggle('is-open', open);
  aiToggleBtn.setAttribute('aria-expanded', String(open));
  aiChatPanel.setAttribute('aria-hidden', String(!open));
  if (open) aiChatInput.focus();
}

function appendAiMessage(text, isUser = false, isThinking = false) {
  const row = document.createElement('div');
  row.className = `ai-msg-row${isUser ? ' is-user' : ''}${isThinking ? ' is-thinking' : ''}`;
  const bubble = document.createElement('div');
  bubble.className = 'ai-bubble';
  bubble.textContent = text;
  row.appendChild(bubble);
  aiMessages.appendChild(row);
  aiMessages.scrollTop = aiMessages.scrollHeight;
  return row;
}

aiToggleBtn.addEventListener('click', () => setAiOpen(!aiWidgetWrap.classList.contains('is-open')));
aiCloseBtn.addEventListener('click', () => setAiOpen(false));
aiExpandBtn.addEventListener('click', () => aiChatPanel.classList.toggle('is-expanded'));

document.getElementById('aiAttachBtn').addEventListener('click', () => {
  appendAiMessage(translations[currentLang].aiAttachedNote, false);
});

const aiHistory = []; // riwayat percakapan yang dikirim ke /api/chat
let aiLastError = null;

function appendAiExtras(data) {
  const wrap = document.createElement('div');
  wrap.className = 'ai-extras';

  (data.options || []).forEach((label) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'ai-chip';
    chip.textContent = label;
    chip.addEventListener('click', () => {
      wrap.remove();
      sendAiMessage(label);
    });
    wrap.appendChild(chip);
  });

  const rec = data.recommendation;
  if (rec && rec.department_id) {
    const card = document.createElement('div');
    card.className = 'ai-rec-card';
    const title = document.createElement('strong');
    title.textContent = rec.doctor_name ? `${rec.doctor_name}` : rec.department_name;
    const sub = document.createElement('span');
    sub.textContent = `${rec.department_name} · ${rec.hospital_name}`;
    const book = document.createElement('button');
    book.type = 'button';
    book.className = 'ai-rec-btn';
    book.textContent = currentLang === 'id' ? 'Buat janji temu' : 'Book appointment';
    book.addEventListener('click', () => {
      initBookingSelects(rec.hospital_id, rec.doctor_id || '');
      const complaintEl = document.getElementById('bookingComplaint');
      const told = aiHistory.filter((m) => m.role === 'user').map((m) => m.content).join('. ');
      if (complaintEl && told) complaintEl.value = told.slice(0, 300);
      try {
        const me = JSON.parse(localStorage.getItem('healthix_citizen_user') || 'null');
        const nameEl = document.getElementById('patientName');
        const emailEl = document.getElementById('bookingEmail');
        if (me && nameEl && !nameEl.value) nameEl.value = me.name || '';
        if (me && emailEl && !emailEl.value) emailEl.value = me.email || '';
      } catch { /* abaikan */ }
      const statusEl = document.getElementById('bookingStatus');
      if (statusEl) statusEl.textContent = '';
      openModal(bookingModal);
    });
    card.append(title, sub, book);
    wrap.appendChild(card);
  }

  if (wrap.children.length) {
    const row = document.createElement('div');
    row.className = 'ai-msg-row ai-extras-row';
    row.appendChild(wrap);
    aiMessages.appendChild(row);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }
}

async function sendAiMessage(text) {
  const q = text.trim();
  if (!q) return;
  document.querySelectorAll('.ai-extras-row').forEach((el) => el.remove());
  appendAiMessage(q, true);

  if (!window.HealthixAPI?.token()) {
    appendAiMessage(
      currentLang === 'id'
        ? 'Silakan login sebagai Citizen dulu supaya saya bisa membantu dan menyarankan dokter.'
        : 'Please log in as a Citizen first so I can help and suggest a doctor.'
    );
    window.HealthixAPI?.showAuth();
    return;
  }

  aiHistory.push({ role: 'user', content: q });
  const thinkingRow = appendAiMessage('...', false, true);
  try {
    const result = await window.HealthixAPI.request('/chat', {
      method: 'POST',
      auth: true,
      body: { messages: aiHistory.slice(-16), lang: currentLang },
    });
    thinkingRow.remove();
    const data = result.data || {};
    appendAiMessage(data.reply || '...');
    if (data.mode === 'basic' && data.ai_error && data.ai_error !== aiLastError) {
      aiLastError = data.ai_error;
      const id = currentLang === 'id';
      let note;
      if (data.ai_error === 'no_key') {
        note = id
          ? 'Catatan: backend belum membaca API key, jadi jawaban ini otomatis (kata kunci). Pastikan GEMINI_API_KEY ada di backend/.env, lalu jalankan "php artisan config:clear" dan restart "php artisan serve".'
          : 'Note: the backend has not read an API key, so this answer is automatic (keywords). Make sure GEMINI_API_KEY is in backend/.env, then run "php artisan config:clear" and restart "php artisan serve".';
      } else if (data.ai_error === 'failed') {
        note = id ? 'Catatan: AI gagal dihubungi, jadi jawaban ini otomatis. Coba lagi sebentar lagi.' : 'Note: the AI could not be reached, so this answer is automatic. Please try again shortly.';
      } else {
        note = (id ? 'Catatan: AI gagal dihubungi. Detail: ' : 'Note: the AI could not be reached. Details: ') + data.ai_error;
      }
      appendAiMessage(note);
    }
    aiHistory.push({ role: 'assistant', content: data.reply || '...' });
    appendAiExtras(data);
  } catch (error) {
    thinkingRow.remove();
    aiHistory.pop();
    appendAiMessage(error.message || 'Maaf, asisten sedang tidak bisa dihubungi.');
  }
}

aiChatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = aiChatInput.value;
  aiChatInput.value = '';
  sendAiMessage(q);
});

const canvas = document.getElementById('orbCanvas');
const ctx = canvas.getContext('2d');
const stage = document.querySelector('.orb-stage');

let width = 0;
let height = 0;
let dpr = 1;
let t = 0;
const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = stage ? stage.clientWidth : window.innerWidth;
  height = stage ? stage.clientHeight : window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener('resize', resize, { passive: true });
window.addEventListener(
  'pointermove',
  (e) => {
    pointer.tx = (e.clientX / Math.max(width, 1) - 0.5) * 2;
    pointer.ty = (e.clientY / Math.max(height, 1) - 0.5) * 2;
  },
  { passive: true }
);

resize();

const membranes = [
  { radius: 0.25, lobes: 3, harmonics: 5, amp: 0.055, speed: 0.55, phase: 0.3, driftX: 0.025, driftY: -0.02, fill: ['rgba(15, 118, 110, 0.24)', 'rgba(13, 148, 136, 0.07)'], stroke: 'rgba(15, 118, 110, 0.48)', lineWidth: 1.5, mode: 'source-over' },
  { radius: 0.225, lobes: 4, harmonics: 6, amp: 0.048, speed: -0.72, phase: 1.7, driftX: -0.03, driftY: 0.02, fill: ['rgba(14, 116, 144, 0.22)', 'rgba(45, 212, 191, 0.06)'], stroke: 'rgba(20, 184, 166, 0.42)', lineWidth: 1.25, mode: 'source-over' },
  { radius: 0.195, lobes: 5, harmonics: 7, amp: 0.04, speed: 0.92, phase: 3.1, driftX: 0.015, driftY: 0.026, fill: ['rgba(132, 204, 22, 0.2)', 'rgba(20, 184, 166, 0.08)'], stroke: 'rgba(132, 204, 22, 0.42)', lineWidth: 1.2, mode: 'source-over' },
  { radius: 0.16, lobes: 3, harmonics: 8, amp: 0.032, speed: -1.05, phase: 4.5, driftX: -0.012, driftY: -0.014, fill: ['rgba(240, 253, 250, 0.22)', 'rgba(153, 246, 228, 0.08)'], stroke: 'rgba(45, 212, 191, 0.42)', lineWidth: 1, mode: 'source-over' },
];

function buildPath(cx, cy, m, minDim) {
  const steps = 180;
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const n1 = Math.sin(a * m.lobes + t * m.speed + m.phase);
    const n2 = Math.cos(a * m.harmonics - t * m.speed * 0.65 + m.phase * 1.3) * 0.55;
    const n3 = Math.sin(a * 2 + t * 0.35 + m.phase) * 0.3;
    const r = minDim * (m.radius + (n1 + n2 + n3) * m.amp);
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawCausticRings(cx, cy, minDim) {
  ctx.save();
  for (let ring = 0; ring < 3; ring++) {
    const phase = t * (0.6 + ring * 0.22) + ring * 1.4;
    const lobes = 4 + ring;
    const baseR = minDim * (0.12 + ring * 0.036);
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const a = (i / 140) * Math.PI * 2;
      const wave =
        Math.sin(a * lobes + phase) * minDim * 0.018 +
        Math.cos(a * (lobes + 2) - phase * 0.8) * minDim * 0.009;
      const r = baseR + wave;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = `rgba(20, 184, 166, ${0.26 - ring * 0.05})`;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  ctx.restore();
}

const scrollTrack = document.querySelector('.scroll-track');
const heroOverlay = document.getElementById('heroOverlay');
const orbitLayer = document.getElementById('orbitLayer');
const scrollCenterCopy = document.getElementById('scrollCenterCopy');
const cornerCardEls = Array.from(document.querySelectorAll('.corner-card'));

let targetScroll = 0;
let currentScroll = 0;
let isSnapping = false;
let snapLockTimer = null;
let cardRevealTimers = [];
let cardsWereVisible = false;
let isHidingCards = false;
let cardHideFinishTimer = null;

function getMaxScroll() {
  if (!scrollTrack) return 1;
  return Math.max(scrollTrack.offsetHeight - window.innerHeight, 1);
}

function updateScrollTarget() {
  if (activeView !== 'home') return;
  const maxScroll = getMaxScroll();
  targetScroll = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
}

function snapToState(showCards) {
  if (activeView !== 'home') return;
  const maxScroll = getMaxScroll();
  const dest = showCards ? maxScroll : 0;
  isSnapping = true;
  window.scrollTo({ top: dest, behavior: 'smooth' });
  clearTimeout(snapLockTimer);
  snapLockTimer = setTimeout(() => {
    isSnapping = false;
  }, showCards ? 1150 : 780);
}

function setCornerCardsSequential(visible) {
  cardRevealTimers.forEach((id) => clearTimeout(id));
  cardRevealTimers = [];
  clearTimeout(cardHideFinishTimer);

  if (reducedMotion) {
    isHidingCards = false;
    cornerCardEls.forEach((card) => {
      card.classList.remove('is-revealed', 'is-hiding');
      card.style.opacity = visible ? '1' : '0';
      card.style.transform = 'none';
    });
    return;
  }

  if (visible) {
    isHidingCards = false;
    cornerCardEls.forEach((card, idx) => {
      const delay = idx * 240;
      const timerId = setTimeout(() => {
        card.classList.remove('is-hiding', 'is-revealed');
        void card.offsetWidth;
        card.style.opacity = '';
        card.style.transform = '';
        card.classList.add('is-revealed');
      }, delay);
      cardRevealTimers.push(timerId);
    });
  } else {
    isHidingCards = true;
    const reversed = [...cornerCardEls].reverse();
    const stepDelay = 85;
    reversed.forEach((card, idx) => {
      const delay = idx * stepDelay;
      const timerId = setTimeout(() => {
        card.classList.remove('is-revealed', 'is-hiding');
        void card.offsetWidth;
        card.style.opacity = '';
        card.style.transform = '';
        card.classList.add('is-hiding');
      }, delay);
      cardRevealTimers.push(timerId);
    });

    const totalHideMs = (reversed.length - 1) * stepDelay + 440;
    cardHideFinishTimer = setTimeout(() => {
      isHidingCards = false;
      cornerCardEls.forEach((card) => {
        card.classList.remove('is-hiding');
        card.style.opacity = '0';
      });
    }, totalHideMs);
  }
}

window.addEventListener(
  'wheel',
  (e) => {
    if (reducedMotion || isSnapping || activeView !== 'home' || isTransitioningView) return;
    if (
      document.querySelector('.modal-backdrop.is-open') ||
      bookingModal?.classList.contains('is-open') ||
      profileDrawer?.classList.contains('is-open')
    ) return;
    if (Math.abs(e.deltaY) < 18) return;

    const maxScroll = getMaxScroll();
    const nearTop = window.scrollY < maxScroll * 0.35;
    const nearBottom = window.scrollY > maxScroll * 0.65;

    if (e.deltaY > 0 && nearTop) {
      e.preventDefault();
      snapToState(true);
    } else if (e.deltaY < 0 && nearBottom) {
      e.preventDefault();
      snapToState(false);
    }
  },
  { passive: false }
);

window.addEventListener('scroll', updateScrollTarget, { passive: true });
updateScrollTarget();

function applyScrollEffects() {
  const scrollingUp = targetScroll < currentScroll;
  const lerpRate = scrollingUp ? 0.16 : 0.055;
  currentScroll += (targetScroll - currentScroll) * lerpRate;
  const p = currentScroll;

  canvas.style.transformOrigin = '50% 50%';
  canvas.style.transform = `scale(${(1 + p * 1.35).toFixed(4)})`;

  const heroGate = isHidingCards ? 0.18 : 0.30;
  const heroProgress = Math.max(0, Math.min(1, (heroGate - p) / 0.22));
  if (heroOverlay) {
    heroOverlay.style.opacity = heroProgress.toFixed(3);
    heroOverlay.style.transform = `translateY(${((1 - heroProgress) * -22).toFixed(2)}px)`;
    heroOverlay.style.visibility = heroProgress <= 0.02 ? 'hidden' : 'visible';
  }

  const reveal = Math.min(Math.max((p - 0.14) / 0.52, 0), 1);
  if (orbitLayer) {
    orbitLayer.style.opacity = reveal.toFixed(3);
    orbitLayer.style.transform = `scale(${(0.94 + reveal * 0.06).toFixed(4)})`;
  }
  if (scrollCenterCopy) {
    scrollCenterCopy.style.opacity = reveal.toFixed(3);
    scrollCenterCopy.style.transform = `translateY(${((1 - reveal) * 16).toFixed(2)}px)`;
  }

  const threshold = scrollingUp ? 0.55 : 0.22;
  const shouldShowCards = p >= threshold;
  if (shouldShowCards !== cardsWereVisible) {
    cardsWereVisible = shouldShowCards;
    setCornerCardsSequential(shouldShowCards);
  }
}

function render() {
  if (activeView === 'home') {
    applyScrollEffects();

    pointer.x += (pointer.tx - pointer.x) * 0.045;
    pointer.y += (pointer.ty - pointer.y) * 0.045;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, width, height);

    const minDim = Math.min(width, height);
    const centerX = width * 0.5 + pointer.x * minDim * 0.012;
    const centerY = height * 0.5 + pointer.y * minDim * 0.012;

    for (const m of membranes) {
      const cx = centerX + Math.cos(t * 0.4 + m.phase) * minDim * m.driftX;
      const cy = centerY + Math.sin(t * 0.35 + m.phase) * minDim * m.driftY;
      const rGrad = minDim * (m.radius + 0.14);

      ctx.save();
      ctx.globalCompositeOperation = m.mode;
      buildPath(cx, cy, m, minDim);

      const grad = ctx.createRadialGradient(
        cx - minDim * 0.06,
        cy - minDim * 0.07,
        minDim * 0.02,
        cx,
        cy,
        rGrad
      );
      grad.addColorStop(0, m.fill[0]);
      grad.addColorStop(1, m.fill[1]);

      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = m.stroke;
      ctx.lineWidth = m.lineWidth;
      ctx.stroke();
      ctx.restore();
    }

    drawCausticRings(centerX, centerY, minDim);
  }

  if (!reducedMotion) {
    t += 0.013;
    requestAnimationFrame(render);
  }
}

const cursorShadow = document.getElementById('cursorShadow');

if (cursorShadow && finePointer && !reducedMotion) {
  let mouseX = window.innerWidth * 0.5;
  let mouseY = window.innerHeight * 0.5;
  let shadowX = mouseX;
  let shadowY = mouseY;

  const hoverSelector = 'a, button, [role="menuitem"], .info-card, .doc-portrait-card, .corner-card, input, select, textarea';

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      document.body.classList.add('is-cursor-active');
      document.body.classList.toggle('is-cursor-hover', Boolean(e.target.closest(hoverSelector)));
    },
    { passive: true }
  );

  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') document.body.classList.add('is-cursor-down');
  });

  window.addEventListener('pointerup', () => {
    document.body.classList.remove('is-cursor-down');
  });

  document.addEventListener('mouseleave', () => {
    document.body.classList.remove('is-cursor-active', 'is-cursor-hover', 'is-cursor-down');
  });

  function animateCursorShadow() {
    shadowX += (mouseX - shadowX) * 0.14;
    shadowY += (mouseY - shadowY) * 0.14;
    cursorShadow.style.transform = `translate3d(${shadowX.toFixed(1)}px, ${shadowY.toFixed(1)}px, 0)`;
    requestAnimationFrame(animateCursorShadow);
  }

  animateCursorShadow();
}

const PROFILE_META_KEY = 'healthix_citizen_profile';
const profileDrawer = document.getElementById('profileDrawer');
const closeProfileDrawerBtn = document.getElementById('closeProfileDrawerBtn');
const profileLoginBtn = document.getElementById('profileLoginBtn');
const profileLogoutBtn = document.getElementById('profileLogoutBtn');
const profileTabsEl = document.getElementById('profileTabs');
const activeQueueBanner = document.getElementById('activeQueueBanner');
const bannerQueueText = document.getElementById('bannerQueueText');
const activeQueueList = document.getElementById('activeQueueList');
const queueHistoryList = document.getElementById('queueHistoryList');
const editProfileBtn = document.getElementById('editProfileBtn');
const cancelEditProfileBtn = document.getElementById('cancelEditProfileBtn');
const profileDetailsView = document.getElementById('profileDetailsView');
const profileEditForm = document.getElementById('profileEditForm');
const profileEditStatus = document.getElementById('profileEditStatus');

const profileTabOrder = ['profile', 'queue', 'history'];

function getStoredProfileMeta() {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_META_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

function setProfileEditing(editing) {
  if (!profileDetailsView || !profileEditForm) return;
  profileDetailsView.hidden = editing;
  profileEditForm.hidden = !editing;
  if (editProfileBtn) editProfileBtn.hidden = editing;
  if (profileEditStatus) profileEditStatus.textContent = '';

  if (editing) {
    const user = JSON.parse(localStorage.getItem('healthix_citizen_user') || 'null') || {};
    const meta = getStoredProfileMeta();
    document.getElementById('editName').value = user.name || '';
    document.getElementById('editEmail').value = user.email || '';
    document.getElementById('editDob').value = user.dob || meta.dob || '';
    document.getElementById('editGender').value = user.gender || meta.gender || '';
    document.getElementById('editNationality').value = user.nationality || meta.nationality || '';
    document.getElementById('editAddress').value = user.address || meta.address || '';
    document.getElementById('editPhone').value = user.phone || meta.phone || '';
  }
}

function setProfileTab(tabName) {
  const idx = Math.max(0, profileTabOrder.indexOf(tabName));
  if (profileTabsEl) {
    profileTabsEl.dataset.segIndex = String(idx);
    profileTabsEl.style.setProperty('--seg-index', String(idx));
    profileTabsEl.querySelectorAll('[data-profile-tab]').forEach((btn) => {
      const active = btn.dataset.profileTab === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  profileDrawer?.querySelectorAll('[data-profile-panel]').forEach((panel) => {
    const active = panel.dataset.profilePanel === tabName;
    if (active) {
      panel.hidden = false;
      requestAnimationFrame(() => panel.classList.add('is-active'));
    } else {
      panel.classList.remove('is-active');
      panel.hidden = true;
    }
  });
}

profileTabsEl?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-profile-tab]');
  if (!btn) return;
  setProfileTab(btn.dataset.profileTab);
});

activeQueueBanner?.addEventListener('click', () => setProfileTab('queue'));

function getInitials(name) {
  return (name || 'QC')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

let renderProfileDetails = function () {
  const user = JSON.parse(localStorage.getItem('healthix_citizen_user') || 'null');
  const meta = getStoredProfileMeta();
  const name = user?.name || 'Guest Citizen';
  const email = user?.email || 'Belum login';
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value || '-';
  };
  setText('profileAvatarInitials', getInitials(name));
  setText('profileDisplayName', name);
  setText('profileDisplayEmail', email);
  setText('detailFullName', name);
  setText('detailEmail', email);
  setText('detailDob', user?.dob || meta.dob);
  setText('detailGender', user?.gender || meta.gender);
  setText('detailNationality', user?.nationality || meta.nationality);
  setText('detailAddress', user?.address || meta.address);
  setText('detailPhone', user?.phone || meta.phone);
  if (profileLogoutBtn) profileLogoutBtn.hidden = !user;
};

let renderProfileQueues = function () {
  if (window.HealthixAPI?.token()) {
    window.HealthixAPI.renderCitizenAppointments();
  } else {
    const msg = '<div class="queue-empty-state">Login sebagai Citizen untuk melihat appointment.</div>';
    if (activeQueueList) activeQueueList.innerHTML = msg;
    if (queueHistoryList) queueHistoryList.innerHTML = msg;
    if (activeQueueBanner) activeQueueBanner.hidden = true;
  }
};

let profileCloseTimer = null;

function openProfileDrawer() {
  if (!window.HealthixAPI?.token()) {
    setDropdownOpen(false);
    window.HealthixAPI?.showAuth();
    return;
  }

  if (!profileDrawer) return;
  clearTimeout(profileCloseTimer);
  setDropdownOpen(false);
  setProfileEditing(false);
  renderProfileDetails();
  renderProfileQueues();
  setProfileTab('profile');
  profileDrawer.classList.remove('is-closing');
  void profileDrawer.offsetWidth;
  profileDrawer.classList.add('is-open');
  profileDrawer.setAttribute('aria-hidden', 'false');
}

function closeProfileDrawer() {
  if (!profileDrawer) return;
  clearTimeout(profileCloseTimer);
  setProfileEditing(false);
  if (!profileDrawer.classList.contains('is-open') || reducedMotion) {
    profileDrawer.classList.remove('is-open', 'is-closing');
    profileDrawer.setAttribute('aria-hidden', 'true');
    return;
  }
  profileDrawer.classList.add('is-closing');
  profileDrawer.classList.remove('is-open');
  profileCloseTimer = setTimeout(() => {
    profileDrawer.classList.remove('is-closing');
    profileDrawer.setAttribute('aria-hidden', 'true');
  }, 440);
}

profileLoginBtn?.addEventListener('click', openProfileDrawer);
closeProfileDrawerBtn?.addEventListener('click', closeProfileDrawer);
profileDrawer?.querySelector('[data-close-profile]')?.addEventListener('click', closeProfileDrawer);

editProfileBtn?.addEventListener('click', () => {
  if (!window.HealthixAPI?.token()) {
    window.HealthixAPI?.showAuth();
    return;
  }
  setProfileEditing(true);
});

cancelEditProfileBtn?.addEventListener('click', () => setProfileEditing(false));

profileEditForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    name: document.getElementById('editName').value.trim(),
    email: document.getElementById('editEmail').value.trim(),
    dob: document.getElementById('editDob').value || null,
    gender: document.getElementById('editGender').value || null,
    nationality: document.getElementById('editNationality').value.trim() || null,
    address: document.getElementById('editAddress').value.trim() || null,
    phone: document.getElementById('editPhone').value.trim() || null,
  };

  const submitBtn = document.getElementById('saveProfileBtn');
  if (submitBtn) submitBtn.disabled = true;
  if (profileEditStatus) profileEditStatus.textContent = 'Menyimpan...';

  try {
    await window.HealthixAPI.updateCitizenProfile(payload);
    setProfileEditing(false);
    renderProfileDetails();
  } catch (err) {
    if (profileEditStatus) profileEditStatus.textContent = err.message || 'Gagal menyimpan profil.';
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});

profileLogoutBtn?.addEventListener('click', async () => {
  await window.HealthixAPI?.logout();
  setProfileEditing(false);
  closeProfileDrawer();
});

activeQueueList?.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-cancel-appointment]');
  if (!btn) return;
  const id = btn.dataset.cancelAppointment;
  btn.disabled = true;
  try {
    await window.HealthixAPI.cancelAppointment(id);
    renderProfileQueues();
  } catch (err) {
    btn.disabled = false;
    alert(err.message || 'Gagal membatalkan appointment.');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setDropdownOpen(false);
    [directoryModal, bookingModal, settingsModal].forEach(closeModal);
    closeProfileDrawer();
    setAiOpen(false);
  }
});

applyTheme(currentTheme);
applyLanguage(currentLang);
renderProfileQueues();
render();

/* ==========================================================
   HEALTHIX CITIZEN API INTEGRATION
   Staff UI and /api/staff endpoints are intentionally untouched.
   ========================================================== */
window.HealthixAPI = (() => {
  const API_BASE = window.HEALTHIX_API_BASE || localStorage.getItem('healthix_api_base') || 'http://127.0.0.1:8000/api';
  const TOKEN_KEY = 'healthix_citizen_token';
  const USER_KEY = 'healthix_citizen_user';
  let currentUser = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
  let appointments = [];

  async function request(path, options = {}) {
    const headers = { Accept: 'application/json', 'Content-Type': 'application/json' };
    if (options.auth && token()) headers.Authorization = `Bearer ${token()}`;
    const response = await fetch(`${API_BASE}${path}`, {
      method: options.method || 'GET',
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const validation = payload.errors ? Object.values(payload.errors).flat().join(' ') : '';
      throw new Error(validation || payload.message || `HTTP ${response.status}`);
    }
    return payload;
  }

  function token() { return localStorage.getItem(TOKEN_KEY); }
  function setSession(data) {
    const savedToken = data.token || data.access_token || data.data?.token;
    if (savedToken) {
      localStorage.setItem(TOKEN_KEY, savedToken);
    }
    currentUser = data.user || data.data?.user || null;
    if (currentUser) {
      localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
    }
    updateProfileUI();
  }
  function clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    currentUser = null;
    appointments = [];
    updateProfileUI();
    renderProfileQueues();
  }

  function updateProfileUI() {
    const user = currentUser;
    const meta = getStoredProfileMeta();
    const name = user?.name || 'Guest Citizen';
    const email = user?.email || 'Belum login';
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value || '-';
    };
    setText('profileAvatarInitials', getInitials(name));
    setText('profileDisplayName', name);
    setText('profileDisplayEmail', email);
    setText('detailFullName', name);
    setText('detailEmail', email);
    setText('detailDob', user?.dob || meta.dob);
    setText('detailGender', user?.gender || meta.gender);
    setText('detailNationality', user?.nationality || meta.nationality);
    setText('detailAddress', user?.address || meta.address);
    setText('detailPhone', user?.phone || meta.phone);
    const loginBtn = document.getElementById('profileLoginBtn');
    if (loginBtn) {
      loginBtn.title = user ? 'Citizen Profile' : 'Login Citizen';
      loginBtn.classList.toggle('is-signed-in', Boolean(user));
    }
    if (profileLogoutBtn) profileLogoutBtn.hidden = !user;
  }

async function updateCitizenProfile(payload) {
    const meta = {
      dob: payload.dob || '',
      gender: payload.gender || '',
      nationality: payload.nationality || '',
      address: payload.address || '',
      phone: payload.phone || '',
    };
    localStorage.setItem(PROFILE_META_KEY, JSON.stringify(meta));

    let updatedUser = { ...(currentUser || {}), ...payload };
    try {
      const res = await request('/profile', { method: 'PUT', auth: true, body: payload });
      if (res?.user) updatedUser = { ...updatedUser, ...res.user };
    } catch (err) {
      if (!/404|405/.test(String(err.message))) throw err;
    }

    currentUser = updatedUser;
    localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
    updateProfileUI();
    return currentUser;
  }

  async function cancelAppointment(id) {
    try {
      await request(`/appointments/${id}/cancel`, { method: 'PATCH', auth: true });
    } catch (err) {
      if (!/404|405/.test(String(err.message))) throw err;
      await request(`/appointments/${id}`, { method: 'DELETE', auth: true });
    }
    await loadAppointments();
  }

async function logout() {
    if (token()) {
      try {
        await request('/logout', { method: 'POST', auth: true });
      } catch {
        // Tetap bersihkan sesi lokal walau token sudah expired/tidak ada route
      }
    }
    localStorage.removeItem(PROFILE_META_KEY);
    clearSession();
  }

  function showAuth() {
    if (document.getElementById('healthixAuthOverlay')) {
      document.getElementById('healthixAuthOverlay').classList.add('is-visible');
      return;
    }
    const overlay = document.createElement('div');
    overlay.id = 'healthixAuthOverlay';
    overlay.innerHTML = `
      <div class="healthix-auth-card" role="dialog" aria-modal="true" aria-labelledby="healthixAuthTitle">
        <button type="button" class="healthix-auth-close" aria-label="Close">×</button>
        <h2 id="healthixAuthTitle">Citizen Account</h2>
        <p id="healthixAuthHint">Login untuk mengakses appointment dan profil Citizen.</p>
        <form id="healthixAuthForm">
          <label>Nama (khusus register)<input id="healthixAuthName" type="text" placeholder="Nama lengkap"></label>
          <label>Email<input id="healthixAuthEmail" type="email" required placeholder="email@example.com"></label>
          <label>Password<input id="healthixAuthPassword" type="password" required minlength="8" placeholder="Minimal 8 karakter"></label>
          <p id="healthixAuthError" role="alert"></p>
          <button type="submit" id="healthixAuthSubmit">Login</button>
        </form>
        <button type="button" id="healthixAuthToggle">Belum punya akun? Register</button>
      </div>`;
    const style = document.createElement('style');
    style.textContent = `
      #healthixAuthOverlay{display:none;position:fixed;inset:0;z-index:100000;background:#071b1bcc;align-items:center;justify-content:center;padding:20px}
      #healthixAuthOverlay.is-visible{display:flex}
      .healthix-auth-card{position:relative;width:min(420px,100%);background:#fff;color:#172b2b;border-radius:20px;padding:30px;box-shadow:0 25px 80px #0004;font-family:inherit}
      .healthix-auth-card h2{margin:0 0 8px}.healthix-auth-card p{color:#607575}
      .healthix-auth-card label{display:block;margin:14px 0;font-size:13px;font-weight:700}
      .healthix-auth-card input{display:block;width:100%;box-sizing:border-box;padding:12px;border:1px solid #ccd8d6;border-radius:9px;margin-top:6px;font:inherit}
      .healthix-auth-card form>button{width:100%;padding:13px;border:0;border-radius:9px;background:#0f9d8a;color:white;font-weight:700;cursor:pointer}
      #healthixAuthToggle{border:0;background:none;color:#087e70;margin-top:15px;cursor:pointer}
      #healthixAuthError{color:#b42318;min-height:20px;font-size:13px}
      .healthix-auth-close{position:absolute;right:16px;top:12px;border:0;background:none;font-size:25px;cursor:pointer}
    `;
    document.head.appendChild(style);
    document.body.appendChild(overlay);
    let mode = 'login';
    const form = overlay.querySelector('#healthixAuthForm');
    const toggle = overlay.querySelector('#healthixAuthToggle');
    const nameInput = overlay.querySelector('#healthixAuthName');
    const submit = overlay.querySelector('#healthixAuthSubmit');
    const title = overlay.querySelector('#healthixAuthTitle');
    const hint = overlay.querySelector('#healthixAuthHint');
    const error = overlay.querySelector('#healthixAuthError');
    const setMode = () => {
      const registering = mode === 'register';
      nameInput.parentElement.style.display = registering ? 'block' : 'none';
      nameInput.required = registering;
      submit.textContent = registering ? 'Register Citizen' : 'Login';
      title.textContent = registering ? 'Create Citizen Account' : 'Citizen Login';
      hint.textContent = registering ? 'Buat akun Citizen baru untuk menggunakan layanan.' : 'Login untuk mengakses appointment dan profil Citizen.';
      toggle.textContent = registering ? 'Sudah punya akun? Login' : 'Belum punya akun? Register';
      error.textContent = '';
    };
    toggle.addEventListener('click', () => { mode = mode === 'login' ? 'register' : 'login'; setMode(); });
    overlay.querySelector('.healthix-auth-close').addEventListener('click', () => overlay.classList.remove('is-visible'));
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      error.textContent = '';
      submit.disabled = true;
      try {
      const data = await request(mode === 'register' ? '/register' : '/login', {
          method: 'POST',
          body: mode === 'register'
            ? { name: nameInput.value.trim(), email: overlay.querySelector('#healthixAuthEmail').value.trim(), password: overlay.querySelector('#healthixAuthPassword').value }
            : { email: overlay.querySelector('#healthixAuthEmail').value.trim(), password: overlay.querySelector('#healthixAuthPassword').value },
        });
        console.log('RESPONS LOGIN LARAVEL:', data);
        if (data.user?.role !== 'citizen') throw new Error('Akun ini bukan akun Citizen.');
        setSession(data);
        if (!token()) throw new Error('Token tidak ditemukan di respons server. Cek Console.');
        overlay.classList.remove('is-visible');
        await loadAppointments();
        renderProfileQueues();
      } catch (err) {
        error.textContent = err.message;
      } finally { submit.disabled = false; }
    });
    setMode();
    overlay.classList.add('is-visible');
  }

  async function loadDirectory() {
    directoryStatus = 'loading';
    directoryError = '';
    hospitalsData = [];
    doctorsData = [];
    renderDirectoryTab(currentDirectoryTab, { animate: false });
    initBookingSelects();

    try {
      const [hRes, dRes] = await Promise.all([request('/hospitals'), request('/doctors')]);
      hospitalsData = Array.isArray(hRes?.data)
        ? hRes.data.map((h) => ({
            id: h.id,
            name: h.name,
            address: h.address,
            city: h.city,
            ward: h.type || 'Hospital',
            total: null,
            available: null,
            occupied: null,
            rating: 0,
            reviews: 0,
            photo: h.image_url || makeHospitalThumb('H', '#0f9d8a', '#0b6b63'),
          }))
        : [];

      doctorsData = Array.isArray(dRes?.data)
        ? dRes.data.map((d) => ({
            id: d.id,
            department_id: d.department_id,
            hospital_id: d.hospital_id,
            name: d.name,
            dept: d.department_name,
            hospital: d.hospital_name,
            bio: d.specialization || d.department_name || 'Medical specialist',
            patients: '',
            experience: '',
            shift: '',
            room: '',
            queue: '',
            rating: 0,
            photo: d.photo_url || './asset/img/Dokter 1.jpg',
            is_available: d.is_available,
          }))
        : [];

      directoryStatus = 'loaded';
    } catch (err) {
      directoryStatus = 'error';
      directoryError = err.message || 'Gagal mengambil data.';
      hospitalsData = [];
      doctorsData = [];
    }

    renderDirectoryTab(currentDirectoryTab, { animate: false });
    initBookingSelects();
  }

  async function loadAppointments() {
    if (!token()) { appointments = []; return; }
    const result = await request('/appointments', { auth: true });
    appointments = result.data || [];
  }

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function renderCitizenAppointments() {
    const activeStatuses = ['pending', 'confirmed', 'called'];
    const active = appointments.filter((a) => activeStatuses.includes(String(a.status).toLowerCase()));
    const history = appointments.filter((a) => !activeStatuses.includes(String(a.status).toLowerCase()));
    const mapItem = (a) => ({
      id: a.id, code: a.queue_number ? `Q-${a.queue_number}` : `#${a.id}`,
      doctor: a.doctor_name || 'Dokter belum ditentukan',
      dept: a.department_name, hospital: a.hospital_name,
      room: '', date: a.appointment_date, time: '',
      complaint: a.complaint, status: a.status,
    });
    const renderList = (items, target, empty, isActiveList = false) => {
      if (!target) return;
      target.innerHTML = items.length ? items.map((q) => `
        <article class="queue-item-card">
          <div class="queue-item-top"><div><span class="queue-code">${esc(q.code)}</span>
          <h4>${esc(q.doctor)}</h4><p class="queue-item-sub">${esc(q.dept)} · ${esc(q.hospital)}</p>
          ${q.complaint ? `<p class="queue-item-sub">${esc(q.complaint)}</p>` : ''}</div>
          <span class="queue-status-pill is-active">${esc(q.status)}</span></div>
          <div class="queue-item-meta"><span>${esc(q.date)}</span></div>
        </article>`).join('') : `<div class="queue-empty-state">${empty}</div>`;
    };
    if (activeQueueBanner && bannerQueueText) {
      activeQueueBanner.hidden = !active.length;
      if (active.length) bannerQueueText.textContent = `${active[0].department_name} · ${active[0].status}`;
    }
    renderList(active.map(mapItem), activeQueueList, 'Belum ada appointment aktif.', true);
    renderList(history.map(mapItem), queueHistoryList, 'Belum ada riwayat appointment.', false);
  }

  async function init() {
    updateProfileUI();
    try {
      const health = await request('/health');
      if (health.status !== 'ok') throw new Error('Database backend belum siap.');
      await loadDirectory();
    } catch (error) {
      directoryStatus = 'error';
      directoryError = error.message || 'Backend belum terhubung.';
      hospitalsData = [];
      doctorsData = [];
      renderDirectoryTab(currentDirectoryTab, { animate: false });
      initBookingSelects();
      console.error('Healthix API:', error);
      const status = document.getElementById('bookingStatus');
      if (status) status.textContent = `Backend belum terhubung: ${error.message}`;
    }

if (token()) {
      try {
        const me = await request('/me', { auth: true });
        if (me.user?.role !== 'citizen') {
          clearSession();
          return;
        }
        currentUser = me.user;
        localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
        await loadAppointments();
        updateProfileUI();
        renderCitizenAppointments();
      } catch (error) {
        console.warn('Gagal verifikasi sesi Citizen:', error.message);
        if (/401|unauthenticated|invalid token/i.test(String(error.message))) {
          clearSession();
        }
      }
    }
  }

  return {
    request,
    token,
    showAuth,
    loadAppointments,
    loadDirectory,
    renderCitizenAppointments,
    updateCitizenProfile,
    cancelAppointment,
    logout,
    clearSession,
    init,
  };
})();

window.HealthixAPI.init();