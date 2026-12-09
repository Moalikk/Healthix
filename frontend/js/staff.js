// Halaman staff: terhubung ke backend lewat js/api.js
(function () {
  const user = requireRole("staff");
  if (!user) return;

  const $ = (id) => document.getElementById(id);
  let requests = [];
  let departments = [];

  const toastEl = $("toast");
  function toast(message) {
    toastEl.textContent = message;
    toastEl.style.display = "block";
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => (toastEl.style.display = "none"), 3600);
  }

  // ---------- Header ----------
  $("profileName").textContent = user.name;
  $("profileAvatar").textContent = initials(user.name);
  $("welcomeTitle").textContent = "Good day, " + (String(user.name).split(" ")[0] || "Team");
  $("todayDate").textContent = formatDate(todayISO());
  $("doctorsDate").textContent = formatDate(todayISO());
  $("logoutBtn").addEventListener("click", signOut);

  // ---------- Tampilan satu permohonan ----------
  function actionsFor(r) {
    if (r.status === "pending") {
      return '<button class="btn btn-primary" data-act="confirm" data-id="' + r.id + '">Confirm</button> ' +
             '<button class="btn btn-danger" data-act="decline" data-id="' + r.id + '">Decline</button>';
    }
    if (r.status === "confirmed") return '<button class="btn btn-primary" data-act="call" data-id="' + r.id + '">Call patient</button>';
    if (r.status === "called") return '<button class="btn btn-primary" data-act="complete" data-id="' + r.id + '">Mark completed</button>';
    return "";
  }

  function rowHTML(r) {
    const urgent = r.priority === "urgent";
    const queue = r.queue_number ? " · Queue #" + r.queue_number : "";
    const doctor = r.doctor_name ? " · " + esc(r.doctor_name) : "";
    return '<article class="queue-row' + (urgent ? " priority" : "") + '">' +
      '<span class="' + (urgent ? "priority-icon" : "avatar") + '">' + (urgent ? "⚑" : esc(initials(r.patient_name))) + "</span>" +
      '<div class="queue-copy"><strong>#' + r.id + " · " + esc(r.department_name) +
      ' <span class="st st-' + esc(r.status) + '">' + esc(STATUS_LABEL[r.status] || r.status) + "</span>" +
      (urgent ? ' <span class="st st-urgent">Urgent</span>' : "") + "</strong>" +
      "<p>Citizen: " + esc(r.patient_name) + " · Date: " + esc(formatDate(r.appointment_date)) + queue + doctor + "<br>" +
      "Complaint: " + esc(r.complaint || "-") + (r.staff_note ? "<br>Note: " + esc(r.staff_note) : "") + "</p>" +
      '<div class="actions">' + actionsFor(r) + "</div></div></article>";
  }

  // ---------- Gambar ulang halaman ----------
  const isActive = (r) => !["completed", "declined", "missed"].includes(r.status);

  function renderStaff() {
    const urgentList = requests.filter((r) => r.priority === "urgent" && isActive(r));
    $("reviewCount").textContent = urgentList.length;
    $("pendingCount").textContent = requests.filter((r) => r.status === "pending").length;
    $("activeCount").textContent = requests.filter((r) => ["confirmed", "called"].includes(r.status)).length;
    $("deptCount").textContent = departments.length;

    $("priorityList").innerHTML = urgentList.length ? urgentList.map(rowHTML).join("") : '<div class="empty">No urgent patients right now.</div>';

    const search = $("searchRequests").value.trim().toLowerCase();
    const filter = $("statusFilter").value;
    const filtered = requests.filter((r) =>
      (!search || (r.id + " " + r.department_name + " " + r.patient_name).toLowerCase().includes(search)) &&
      (filter === "all" || r.status === filter));
    $("requestList").innerHTML = filtered.length ? filtered.map(rowHTML).join("") : '<div class="empty">No requests found.</div>';

    // Beban per departemen (permohonan aktif)
    const load = {};
    requests.filter(isActive).forEach((r) => (load[r.department_name] = (load[r.department_name] || 0) + 1));
    const loadRows = Object.entries(load).sort((a, b) => b[1] - a[1]);
    $("deptLoad").innerHTML = loadRows.length
      ? loadRows.map(([d, n]) => '<div class="metric-row"><span>' + esc(d) + "</span><strong>" + n + "</strong></div>").join("")
      : '<div class="metric-row"><span>No active requests</span><strong>0</strong></div>';

    renderReport();
  }

  function renderReport() {
    const completed = requests.filter((r) => r.status === "completed");
    $("reportTotal").textContent = requests.length;
    $("reportCompleted").textContent = completed.length;
    $("reportCancelled").textContent = requests.filter((r) => ["declined", "missed"].includes(r.status)).length;

    const minutes = completed.map((r) => {
      const a = parseDate(r.created_at), b = parseDate(r.updated_at);
      return a && b ? (b - a) / 60000 : null;
    }).filter((m) => m !== null && m >= 0);
    if (minutes.length) {
      const avg = minutes.reduce((s, m) => s + m, 0) / minutes.length;
      $("reportWait").textContent = avg >= 90 ? (avg / 60).toFixed(1) + " h" : Math.round(avg) + " min";
    } else {
      $("reportWait").textContent = "—";
    }

    const counts = {};
    requests.forEach((r) => (counts[r.department_name] = (counts[r.department_name] || 0) + 1));
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    $("reportDepartments").innerHTML = top.length
      ? top.map(([d, n]) => '<div class="metric-row"><span>' + esc(d) + "</span><strong>" + n + "</strong></div>").join("")
      : '<div class="empty">No data yet.</div>';
  }

  async function reload(showMessage) {
    try {
      requests = (await getStaffAppointments()).data;
      renderStaff();
      if (showMessage) toast("List refreshed.");
    } catch (err) { toast(err.message); }
  }

  // ---------- Dokter bertugas hari ini ----------
  async function loadDoctors() {
    const host = $("doctorList");
    try {
      const lists = await Promise.all(departments.map((d) => getDoctors(d.id, todayISO()).then((res) => res.data.map((doc) => ({ ...doc, dept: d.name })))));
      const all = lists.flat();
      host.innerHTML = all.length
        ? all.map((d) => '<div class="metric-row"><span><strong>' + esc(d.name) + "</strong> · " + esc(d.dept) + (d.specialization ? " · " + esc(d.specialization) : "") + "</span>" +
            (d.is_available ? '<span class="pill pill-green">AVAILABLE</span>' : '<span class="pill pill-red">ON LEAVE' + (d.leave_reason ? " · " + esc(d.leave_reason) : "") + "</span>") + "</div>").join("")
        : '<div class="empty">No doctors registered.</div>';
    } catch (err) { host.innerHTML = '<div class="empty">' + esc(err.message) + "</div>"; }
  }

  // ---------- Dialog konfirmasi / penolakan ----------
  const dialog = document.createElement("dialog");
  dialog.className = "qc-dialog";
  dialog.innerHTML =
    '<form method="dialog" id="actForm"><h3 id="dlgTitle"></h3><p class="qd-sub" id="dlgSub"></p>' +
    '<div id="dlgDoctorBox" style="display:grid;gap:14px"><label>Assign doctor<select id="dlgDoctor"></select></label>' +
    '<label class="qd-check"><input type="checkbox" id="dlgUrgent"> Mark as urgent (staff decision)</label></div>' +
    '<div class="qd-warn" id="dlgWarning"></div>' +
    '<label><span id="dlgNoteLabel"></span><textarea id="dlgNote" rows="3"></textarea></label>' +
    '<div class="qd-actions"><button type="button" class="btn btn-light" id="dlgCancel">Cancel</button>' +
    '<button type="submit" class="btn btn-primary" id="dlgOk">OK</button></div></form>';
  document.body.append(dialog);
  $("dlgCancel").addEventListener("click", () => dialog.close());

  let pending = null;

  async function openDialog(mode, id) {
    const r = requests.find((x) => x.id === id);
    if (!r) return;
    pending = { mode, id };
    const isConfirm = mode === "confirm";
    $("dlgNote").value = "";
    $("dlgUrgent").checked = r.priority === "urgent";
    $("dlgTitle").textContent = (isConfirm ? "Confirm request #" : "Decline request #") + id;
    $("dlgSub").textContent = r.patient_name + " · " + r.department_name + " · " + formatDate(r.appointment_date);
    $("dlgDoctorBox").style.display = isConfirm ? "grid" : "none";
    $("dlgNoteLabel").textContent = isConfirm ? "Note for the citizen (optional)" : "Reason (required)";
    $("dlgNote").required = !isConfirm;
    $("dlgOk").textContent = isConfirm ? "Confirm" : "Decline";
    $("dlgWarning").style.display = "none";
    $("dlgOk").disabled = false;

    if (isConfirm) {
      try {
        const doctors = (await getDoctors(r.department_id, r.appointment_date)).data;
        const available = doctors.filter((d) => d.is_available);
        $("dlgDoctor").innerHTML = doctors.map((d) =>
          '<option value="' + d.id + '"' + (d.is_available ? "" : " disabled") + ">" + esc(d.name) + (d.specialization ? " · " + esc(d.specialization) : "") +
          (d.is_available ? "" : " — on leave (" + esc(d.leave_reason || "leave") + ")") + "</option>").join("");
        if (doctors.length === 0) {
          $("dlgWarning").textContent = "This department has no active doctor. You cannot confirm this request. Please decline it with a reason.";
        } else if (available.length === 0) {
          $("dlgWarning").textContent = "No doctor is available on " + formatDate(r.appointment_date) + ". You cannot confirm this request. Please decline it and ask the citizen to choose another date.";
        } else {
          $("dlgDoctor").value = available[0].id;
        }
        if (available.length === 0) {
          $("dlgWarning").style.display = "block";
          $("dlgOk").disabled = true;
        }
      } catch (err) { toast(err.message); return; }
    }
    dialog.showModal();
  }

  $("actForm").addEventListener("submit", async () => {
    const { mode, id } = pending;
    const note = $("dlgNote").value.trim();
    try {
      if (mode === "confirm") {
        await staffConfirm(id, {
          doctor_id: Number($("dlgDoctor").value),
          priority: $("dlgUrgent").checked ? "urgent" : "routine",
          staff_note: note || null,
        });
        toast("Request confirmed. Queue number assigned.");
      } else {
        await staffDecline(id, note);
        toast("Request declined.");
      }
    } catch (err) { toast(err.message); }
    reload();
  });

  // ---------- Tombol di daftar ----------
  document.addEventListener("click", async (event) => {
    const btn = event.target.closest("[data-act]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const act = btn.dataset.act;
    if (act === "confirm" || act === "decline") return openDialog(act, id);
    btn.disabled = true;
    try {
      if (act === "call") { await staffCall(id); toast("Patient called. They have 10 minutes."); }
      if (act === "complete") { await staffComplete(id); toast("Marked as completed."); }
    } catch (err) { toast(err.message); }
    reload();
  });

  $("searchRequests").addEventListener("input", renderStaff);
  $("statusFilter").addEventListener("change", renderStaff);
  $("refreshButton").addEventListener("click", () => reload(true));

  // ---------- Menu HP dan penanda menu (bawaan desain) ----------
  const staffSidebar=document.getElementById('staffSidebar');const staffOverlay=document.getElementById('staffNavOverlay');const staffMenu=document.getElementById('staffMobileMenu');function staffSetNav(open){staffSidebar?.classList.toggle('is-open',open);staffOverlay?.classList.toggle('is-visible',open);staffMenu?.setAttribute('aria-expanded',String(open));document.body.classList.toggle('nav-locked',open)}staffMenu?.addEventListener('click',()=>staffSetNav(!staffSidebar?.classList.contains('is-open')));staffOverlay?.addEventListener('click',()=>staffSetNav(false));staffSidebar?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>staffSetNav(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape')staffSetNav(false)});
  
  const navLinks=[...document.querySelectorAll('#staffSidebar .nav a')],navSecs=navLinks.map(a=>a.hash&&document.querySelector(a.hash)).filter(Boolean);
  let lock=0;const setNav=id=>navLinks.forEach(a=>a.classList.toggle('active',a.hash===`#${id}`));

  // ---------- Mulai ----------
  (async function init() {
    try { departments = (await getDepartments()).data; } catch (err) { toast(err.message); }
    await reload();
    loadDoctors();
  })();

  // Segarkan otomatis tiap 10 detik (saat tab terlihat dan dialog tertutup)
  setInterval(() => { if (!document.hidden && !dialog.open) reload(); }, 10000);
})();
