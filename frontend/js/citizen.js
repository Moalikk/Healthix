// Halaman citizen: terhubung ke backend lewat js/api.js
(function () {
  const user = requireRole("citizen");
  if (!user) return;

  const $ = (id) => document.getElementById(id);
  const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

  // ---------- Toast ----------
  const toastEl = $("toast");
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.style.display = "block";
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => (toastEl.style.display = "none"), 3600);
  }

  // ---------- Header ----------
  const firstName = String(user.name || "").split(" ")[0] || "there";
  $("todayDate").textContent = "📅 " + new Intl.DateTimeFormat("en", { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date());
  $("welcomeTitle").textContent = "Good day, " + firstName;
  $("profileName").textContent = user.name;
  $("profileAvatar").textContent = initials(user.name);
  $("logoutBtn").addEventListener("click", signOut);

  // Tombol/tautan dengan data-toast dan data-scroll
  document.querySelectorAll("[data-toast]").forEach((el) => el.addEventListener("click", (event) => {
    event.preventDefault();
    showToast(el.getAttribute("data-toast"));
  }));
  document.querySelectorAll("[data-scroll]").forEach((el) => el.addEventListener("click", () => {
    const target = $(el.getAttribute("data-scroll"));
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }));

  // ---------- Data bersama ----------
  let hospitals = [];
  let departments = [];
  let appointments = [];

  // ---------- Daftar janji ----------
  function renderAppointments() {
    $("appointmentCount").textContent = appointments.length;
    $("pendingCount").textContent = appointments.filter((a) => a.status === "pending").length;

    const host = $("appointmentList");
    if (appointments.length === 0) {
      host.innerHTML = '<div class="empty-note">You have no requests yet. Use "Request an Appointment" to send your first one.</div>';
      return;
    }
    host.innerHTML = appointments.slice(0, 8).map((a) => {
      const d = parseDate(a.appointment_date);
      const detail = [a.hospital_name, a.queue_number ? "Queue #" + a.queue_number : null, a.doctor_name].filter(Boolean).map(esc).join(" · ");
      return '<article class="appointment">' +
        '<div class="datebox"><strong>' + (d ? d.getDate() : "?") + "</strong><span>" + (d ? MONTHS[d.getMonth()] : "") + "</span></div>" +
        '<div class="appt-main"><strong>' + esc(a.department_name) + "</strong><span>" + detail + "</span></div>" +
        '<span class="st st-' + esc(a.status) + '">' + esc(STATUS_LABEL[a.status] || a.status) + "</span></article>";
    }).join("");
  }

  // ---------- Status antrian ----------
  const STAGES = {
    pending: { pct: 25, text: "Waiting for staff to review your request." },
    confirmed: { pct: 60, text: "Confirmed. Please wait to be called." },
    called: { pct: 90, text: "It is your turn. Please go to the clinic." },
  };

  function renderQueue() {
    const active =
      appointments.find((a) => a.status === "called") ||
      appointments.filter((a) => a.status === "confirmed").sort((x, y) => String(x.appointment_date).localeCompare(String(y.appointment_date)))[0] ||
      appointments.find((a) => a.status === "pending");

    if (!active) {
      $("queueNumber").textContent = "—";
      $("queueService").textContent = "No active queue";
      $("queueBar").style.width = "0%";
      $("queueStage").textContent = "Send a request to get a queue number.";
      $("queueDoctor").textContent = "—";
      $("queueDate").textContent = "—";
      $("queueStat").textContent = "—";
      $("queueStatFoot").textContent = "No active queue";
      return;
    }

    const stage = STAGES[active.status];
    const number = active.queue_number ? "#" + active.queue_number : "Not yet";
    $("queueNumber").textContent = number;
    $("queueService").textContent = active.department_name + " · " + active.hospital_name;
    $("queueBar").style.width = stage.pct + "%";
    $("queueStage").textContent = stage.text;
    $("queueDoctor").textContent = active.doctor_name || "To be assigned";
    $("queueDate").textContent = formatDate(active.appointment_date);
    $("queueStat").textContent = active.queue_number ? "#" + active.queue_number : "—";
    $("queueStatFoot").textContent = STATUS_LABEL[active.status];
  }

  async function loadAppointments() {
    try {
      appointments = (await getMyAppointments()).data;
      renderAppointments();
      renderQueue();
    } catch (err) {
      if (!appointments.length) $("appointmentList").innerHTML = '<div class="empty-note">' + esc(err.message) + "</div>";
    }
  }

  // ---------- Panduan kunjungan (dari data departemen) ----------
  function renderGuide() {
    const host = $("guideGrid");
    host.innerHTML = departments.length
      ? departments.map((d) => '<div class="guide-item"><strong>' + esc(d.name) + "</strong><p>" + esc(d.description || "") +
          '<br><small style="color:#64748b">' + esc(d.hospital_name) + "</small></p></div>").join("")
      : '<div class="empty-note">No departments available.</div>';
  }

  // ---------- Form permohonan ----------
  const modal = $("bookingModal");
  const hospitalSelect = $("demoHospital");
  const departmentSelect = $("demoDepartment");

  $("demoDate").min = todayISO();

  function fillHospitals() {
    hospitalSelect.innerHTML = '<option value="">Select a hospital</option>' +
      hospitals.map((h) => '<option value="' + h.id + '">' + esc(h.name) + "</option>").join("");
  }

  function fillDepartments() {
    const list = departments.filter((d) => String(d.hospital_id) === hospitalSelect.value);
    if (!hospitalSelect.value) {
      departmentSelect.innerHTML = '<option value="">Choose a hospital first</option>';
      $("hospitalInfo").textContent = "Choose a hospital, then a department.";
      return;
    }
    departmentSelect.innerHTML = '<option value="">Choose a department</option>' +
      list.map((d) => '<option value="' + d.id + '">' + esc(d.name) + "</option>").join("");
    const h = hospitals.find((x) => String(x.id) === hospitalSelect.value);
    $("hospitalInfo").textContent = list.length + " department" + (list.length === 1 ? "" : "s") + " at this hospital" + (h && h.address ? " · " + h.address : "") + ".";
  }

  hospitalSelect.addEventListener("change", fillDepartments);

  function openBooking(departmentId) {
    $("formResult").style.display = "none";
    if (departmentId) {
      const d = departments.find((x) => String(x.id) === String(departmentId));
      if (d) {
        hospitalSelect.value = String(d.hospital_id);
        fillDepartments();
        departmentSelect.value = String(d.id);
      }
    }
    modal.style.display = "flex";
    (departmentId ? $("demoDate") : hospitalSelect).focus();
  }
  function closeBooking() { modal.style.display = "none"; }

  document.querySelectorAll('[data-action="book"]').forEach((el) => el.addEventListener("click", (event) => {
    event.preventDefault();
    openBooking();
  }));
  $("closeModal").addEventListener("click", closeBooking);
  modal.addEventListener("click", (event) => { if (event.target === modal) closeBooking(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeBooking(); });

  $("bookingForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const box = $("formResult");
    const btn = $("bookingSubmit");
    btn.disabled = true;
    box.style.display = "none";
    try {
      const complaint = $("demoNote").value.trim();
      await createAppointment({
        department_id: Number(departmentSelect.value),
        appointment_date: $("demoDate").value,
        complaint: complaint || null,
      });
      event.target.reset();
      fillDepartments();
      closeBooking();
      showToast("Request sent. Staff will review it and you will be notified.");
      await Promise.all([loadAppointments(), loadNotifications()]);
      $("appointments").scrollIntoView({ behavior: "smooth" });
    } catch (err) {
      box.textContent = err.message;
      box.style.cssText = "display:block;background:#fce8e6;color:#b42318;padding:12px;border-radius:10px;margin-top:12px";
    } finally {
      btn.disabled = false;
    }
  });

  // ---------- Asisten: saran departemen ----------
  const chatMessages = $("chatMessages");
  const chatQuestion = $("chatQuestion");
  const chatLanguage = $("chatLanguage");

  function addChatBubble(text, kind) {
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble " + kind;
    bubble.textContent = text;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return bubble;
  }

  function addSuggestionBubble(data) {
    const bubble = addChatBubble(data.reason, "bot");
    if (data.department_id) {
      const info = document.createElement("div");
      info.style.cssText = "margin-top:8px;font-weight:700";
      info.textContent = "Suggested: " + data.department_name + " · " + data.hospital_name;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn btn-primary";
      button.style.cssText = "margin-top:8px;padding:8px 14px;font-size:12px";
      button.textContent = "Book " + data.department_name + " →";
      button.addEventListener("click", () => openBooking(data.department_id));
      const note = document.createElement("div");
      note.style.cssText = "margin-top:8px;font-size:11px;opacity:.75";
      note.textContent = "This is a suggestion only, not a medical diagnosis.";
      bubble.append(info, button, note);
    }
  }

  async function sendChat() {
    const question = chatQuestion.value.trim();
    if (!question) { showToast("Type a question first."); chatQuestion.focus(); return; }
    addChatBubble(question, "user");
    chatQuestion.value = "";
    $("sendChat").disabled = true;
    try {
      const { data } = await suggestDepartment(question);
      if (data.emergency) {
        const lang = chatLanguage.value;
        addChatBubble(lang === "en" ? data.reason : demoHealthReply("chest pain", lang) + " (112)", "bot");
      } else {
        addSuggestionBubble(data);
      }
    } catch (err) {
      addChatBubble("Sorry, I could not process that: " + err.message, "bot");
    } finally {
      $("sendChat").disabled = false;
    }
  }
  $("sendChat").addEventListener("click", sendChat);
  chatQuestion.addEventListener("keydown", (event) => {
    if (event.key === "Enter") { event.preventDefault(); sendChat(); }
  });

  // Balasan darurat dalam beberapa bahasa (dipakai kalau pertanyaan terdeteksi darurat)
  function demoHealthReply(question,lang){
 const q=question.toLowerCase();
 const urgent=/can't breathe|cannot breathe|chest pain|severe bleeding|unconscious|difficulty breathing|susah bernapas|sesak napas|nyeri dada|dada sakit/.test(q);
 if(lang==='id') return urgent?'Keluhan yang Anda tulis mungkin memerlukan bantuan segera. Hubungi layanan darurat setempat atau pergi ke IGD terdekat. Saya tidak dapat mendiagnosis.':'Saya bisa membantu dengan informasi umum, tetapi tidak dapat menentukan penyakit atau memberi diagnosis. Untuk keluhan yang berlanjut, memburuk, atau membuat Anda khawatir, hubungi tenaga kesehatan. Saya juga dapat membantu menjelaskan istilah rumah sakit atau persiapan janji temu.';
 if(lang==='ur') return urgent?'آپ کی بات فوری مدد کی ضرورت ظاہر کر سکتی ہے۔ مقامی ایمرجنسی سروس سے رابطہ کریں یا قریبی ایمرجنسی شعبے میں جائیں۔ میں تشخیص نہیں کر سکتا۔':'میں عام معلومات آسان الفاظ میں سمجھا سکتا ہوں، لیکن بیماری کی تشخیص نہیں کر سکتا۔ اگر علامات برقرار رہیں، بڑھیں یا پریشان کریں تو کسی مستند طبی ماہر سے رابطہ کریں۔';
 if(lang==='ms') return urgent?'Gejala yang anda nyatakan mungkin memerlukan bantuan segera. Hubungi perkhidmatan kecemasan tempatan atau pergi ke jabatan kecemasan terdekat. Saya tidak boleh membuat diagnosis.':'Saya boleh menerangkan maklumat kesihatan umum, tetapi tidak boleh mendiagnosis penyakit. Jika gejala berterusan, bertambah teruk atau membimbangkan, hubungi petugas kesihatan.';
 if(lang==='ar') return urgent?'قد تحتاج الأعراض التي ذكرتها إلى مساعدة عاجلة. اتصل بخدمات الطوارئ المحلية أو اذهب إلى أقرب قسم طوارئ. لا أستطيع التشخيص.':'يمكنني شرح معلومات صحية عامة، لكن لا أستطيع تشخيص المرض. إذا استمرت الأعراض أو ازدادت سوءًا أو أقلقتك، فتواصل مع مختص صحي.';
 return urgent?'The symptoms you mentioned may need urgent help. Contact local emergency services or go to the nearest emergency department. I cannot diagnose you.':'I can explain general health information, but I cannot identify a disease or provide a diagnosis. If symptoms persist, worsen, or worry you, contact a qualified healthcare professional. I can also help explain hospital terms or appointment preparation.';
}


  // ---------- Notifikasi ----------
  const NOTICE_ICONS = {
    "Request confirmed": "✓",
    "Request declined": "✕",
    "It's your turn": "!",
    "Moved to the end of the queue": "↻",
    "Request marked as missed": "✕",
    "Visit completed": "✓",
  };

  const bell = $("notificationButton");
  bell.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
  const badge = document.createElement("span");
  badge.className = "bell-badge";
  bell.append(badge);

  const dropdown = document.createElement("div");
  dropdown.className = "notif-dropdown";
  document.body.append(dropdown);

  let latest = { data: [], unread_count: 0 };
  let lastUnread = null;

  function buildItem(n) {
    const item = document.createElement("article");
    item.className = "notification-item" + (n.read_at ? "" : " unread");
    item.innerHTML = '<span class="notice-icon"></span><div><strong></strong><p></p><small></small></div>';
    item.querySelector(".notice-icon").textContent = NOTICE_ICONS[n.title] || "ⓘ";
    item.querySelector("strong").textContent = n.title;
    item.querySelector("p").textContent = n.message;
    const d = parseDate(n.created_at);
    item.querySelector("small").textContent = d ? d.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "";
    if (!n.read_at) {
      item.addEventListener("click", async () => {
        try { await markNotificationRead(n.id); } catch {}
        loadNotifications();
      });
    }
    return item;
  }

  function renderNotifications() {
    badge.textContent = latest.unread_count > 99 ? "99+" : latest.unread_count;
    badge.style.display = latest.unread_count > 0 ? "flex" : "none";
    $("unreadStat").textContent = latest.unread_count;

    const panel = $("notificationList");
    panel.innerHTML = "";
    if (latest.data.length === 0) panel.innerHTML = '<div class="empty-note">No notifications yet.</div>';
    else latest.data.forEach((n) => panel.appendChild(buildItem(n)));

    dropdown.innerHTML = "";
    const head = document.createElement("div");
    head.className = "nd-head";
    head.innerHTML = '<strong style="font-size:13px">Notifications</strong>';
    const markAll = document.createElement("button");
    markAll.type = "button";
    markAll.className = "nd-link";
    markAll.textContent = "Mark all as read";
    markAll.addEventListener("click", async () => {
      try { await markAllNotificationsRead(); } catch {}
      loadNotifications();
    });
    head.append(markAll);
    dropdown.append(head);

    const list = document.createElement("div");
    list.className = "nd-list";
    if (latest.data.length === 0) list.innerHTML = '<div class="empty-note">No notifications yet. You will see updates here when staff review your requests.</div>';
    else latest.data.slice(0, 8).forEach((n) => list.appendChild(buildItem(n)));
    dropdown.append(list);

    const viewAll = document.createElement("button");
    viewAll.type = "button";
    viewAll.className = "nd-link";
    viewAll.style.cssText = "margin-top:10px;width:100%";
    viewAll.textContent = "View all";
    viewAll.addEventListener("click", () => { closeDropdown(); $("notifications").scrollIntoView({ behavior: "smooth" }); });
    dropdown.append(viewAll);
  }

  async function loadNotifications() {
    try {
      latest = await getNotifications();
      if (lastUnread !== null && latest.unread_count > lastUnread) {
        const newest = latest.data.find((n) => !n.read_at);
        if (newest) showToast("New notification: " + newest.title);
        loadAppointments(); // status baru -> segarkan daftar dan antrian
      }
      lastUnread = latest.unread_count;
      renderNotifications();
    } catch {}
  }

  function openDropdown() {
    const rect = bell.getBoundingClientRect();
    dropdown.style.top = rect.bottom + 8 + "px";
    dropdown.style.right = Math.max(8, window.innerWidth - rect.right) + "px";
    dropdown.style.display = "block";
  }
  function closeDropdown() { dropdown.style.display = "none"; }

  document.addEventListener("click", (event) => {
    if (event.target.closest("#notificationButton")) {
      dropdown.style.display === "block" ? closeDropdown() : openDropdown();
      return;
    }
    if (!dropdown.contains(event.target)) closeDropdown();
  });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeDropdown(); });

  // ---------- Bagian halaman bawaan desain (menu HP, mode sederhana, checklist, kamus istilah) ----------
  const qcSidebar=document.getElementById('citizenSidebar');const qcOverlay=document.getElementById('navOverlay');const qcMenu=document.getElementById('mobileMenu');function qcSetNav(open){qcSidebar?.classList.toggle('is-open',open);qcOverlay?.classList.toggle('is-visible',open);qcMenu?.setAttribute('aria-expanded',String(open));document.body.classList.toggle('nav-locked',open)}qcMenu?.addEventListener('click',()=>qcSetNav(!qcSidebar?.classList.contains('is-open')));qcOverlay?.addEventListener('click',()=>qcSetNav(false));qcSidebar?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>qcSetNav(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape')qcSetNav(false)});
  document.getElementById('simpleModeButton').addEventListener('click',()=>{
 document.body.classList.toggle('simple-mode');
 const on=document.body.classList.contains('simple-mode');
 document.getElementById('simpleModeButton').textContent=on?'A+':'Aa';
 showToast(on?'Simple mode on: larger text and clearer cards.':'Simple mode off.');
});

  function updateReadiness(){
 const boxes=[...document.querySelectorAll('#readinessChecklist input[type="checkbox"]')];
 const done=boxes.filter(x=>x.checked).length;
 document.getElementById('readinessProgress').textContent=done+' of '+boxes.length+' complete';
 document.getElementById('readinessStatus').textContent=done===boxes.length?'Ready to review':'In progress';
}
document.querySelectorAll('#readinessChecklist input').forEach(box=>box.addEventListener('change',updateReadiness));
  const medicalDictionary={
 hypertension:{en:'High blood pressure. It means the force of blood pushing against blood-vessel walls is often higher than recommended.',id:'Tekanan darah tinggi. Artinya tekanan darah pada dinding pembuluh darah sering lebih tinggi dari yang dianjurkan.',ur:'بلڈ پریشر کا اکثر معمول سے زیادہ ہونا۔',ms:'Tekanan darah tinggi, iaitu tekanan darah yang kerap melebihi paras yang disyorkan.',ar:'ارتفاع ضغط الدم؛ أي أن ضغط الدم يكون أعلى من المستوى الموصى به.'},
 outpatient:{en:'A person who receives care at a clinic or hospital without staying overnight.',id:'Pasien yang mendapat layanan di klinik atau rumah sakit tanpa perlu menginap.',ur:'ایسا مریض جو ہسپتال میں رات گزارے بغیر علاج یا معائنہ کرواتا ہے۔',ms:'Pesakit yang menerima rawatan tanpa perlu bermalam di hospital.',ar:'شخص يتلقى الرعاية في العيادة أو المستشفى دون المبيت فيه.'},
 fasting:{en:'Not eating or drinking certain things for a period. Follow the exact instructions from your clinic; rules differ by test or procedure.',id:'Tidak makan atau minum hal tertentu selama waktu tertentu. Ikuti instruksi klinik karena aturannya berbeda untuk tiap pemeriksaan.',ur:'ایک مقررہ وقت تک کچھ نہ کھانا یا نہ پینا۔ اپنے کلینک کی مخصوص ہدایات پر عمل کریں۔',ms:'Tidak makan atau minum perkara tertentu untuk tempoh yang ditetapkan. Ikut arahan klinik kerana syarat berbeza mengikut ujian.',ar:'الامتناع عن بعض الأطعمة أو المشروبات لفترة محددة. اتبع تعليمات العيادة لأن المتطلبات تختلف.'},
 referral:{en:'A recommendation or document that directs you to another doctor, clinic, or service for further care.',id:'Rujukan atau dokumen yang mengarahkan Anda ke dokter, klinik, atau layanan lain untuk perawatan lanjutan.',ur:'مزید معائنے یا علاج کے لیے کسی دوسرے ڈاکٹر یا کلینک کو بھیجنے کی ہدایت یا دستاویز۔',ms:'Surat atau arahan untuk mendapatkan rawatan lanjut daripada doktor atau klinik lain.',ar:'توصية أو وثيقة توجهك إلى طبيب أو عيادة أخرى للحصول على رعاية إضافية.'}
};
function explainMedicalTerm(term){const key=term.trim().toLowerCase();const entry=medicalDictionary[key];const lang=document.getElementById('chatLanguage').value;const output=document.getElementById('translationOutput');output.textContent=entry?(entry[lang]||entry.en):'This demo dictionary does not include that phrase yet. Ask a healthcare professional to explain it in your preferred language. A real translation feature needs a reviewed medical-language service.'}
document.getElementById('explainTerm').addEventListener('click',()=>{const term=document.getElementById('medicalTerm').value;if(!term.trim()){showToast('Enter a medical word or choose an example.');return}explainMedicalTerm(term)});
document.querySelectorAll('[data-term]').forEach(button=>button.addEventListener('click',()=>{document.getElementById('medicalTerm').value=button.dataset.term;explainMedicalTerm(button.dataset.term)}));
  const qcNavLinks=['#dashboard','#appointments','#quick-actions','#my-health-records'].map(id=>document.querySelector(`.nav a[href="${id}"]`)).filter(Boolean);let qcLockScroll=false,qcLockTimer;function qcSetNavActive(activeLink){document.querySelectorAll('.nav a').forEach(item=>{item.classList.remove('active');item.removeAttribute('aria-current')});if(activeLink){activeLink.classList.add('active');activeLink.setAttribute('aria-current','page')}}qcNavLinks.forEach(link=>link.addEventListener('click',()=>{qcSetNavActive(link);qcLockScroll=true;clearTimeout(qcLockTimer);qcLockTimer=setTimeout(()=>qcLockScroll=false,700)}));function qcSyncScrollHighlight(){if(qcLockScroll)return;const offset=140;let current=qcNavLinks[0]||null;for(const link of qcNavLinks){const target=document.querySelector(link.getAttribute('href'));if(target&&target.getBoundingClientRect().top<=offset)current=link}if(window.innerHeight+window.scrollY>=document.body.offsetHeight-20)current=qcNavLinks[qcNavLinks.length-1];qcSetNavActive(current)}window.addEventListener('scroll',qcSyncScrollHighlight,{passive:true});qcSyncScrollHighlight();

  // ---------- Mulai ----------
  async function init() {
    try {
      const [h, d] = await Promise.all([getHospitals(), getDepartments()]);
      hospitals = h.data;
      departments = d.data;
      fillHospitals();
      fillDepartments();
      renderGuide();
    } catch (err) {
      showToast(err.message);
    }
    await Promise.all([loadAppointments(), loadNotifications()]);

    // Buka form dengan departemen terpilih lewat link: citizen/index.html?department=2
    const id = new URLSearchParams(location.search).get("department");
    if (id) openBooking(id);
  }
  init();

  // Segarkan otomatis tiap 10 detik (hanya saat tab terlihat)
  setInterval(() => {
    if (document.hidden) return;
    loadAppointments();
    loadNotifications();
  }, 10000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) { loadAppointments(); loadNotifications(); }
  });
})();
