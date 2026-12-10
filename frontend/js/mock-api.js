// MODE DEMO: pengganti backend untuk sementara.
// Dipakai kalau USE_MOCK = true di js/api.js. Semua data disimpan di browser (localStorage),
// jadi website bisa dibuka tanpa PHP, MySQL, atau "php artisan serve".
// Bentuk jawabannya sama dengan API asli (lihat docs/API.md), jadi halaman tidak perlu diubah.
(function () {
  const KEY = "quickcare_mock_db";
  const pad = (n) => String(n).padStart(2, "0");
  const dateStr = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const now = () => { const d = new Date(); return dateStr(d) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds()); };
  const plusDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dateStr(d); };
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const label = (a) => { const d = new Date(a.appointment_date + "T12:00:00"); return DB.departments.find((x) => x.id === a.department_id).name + " · " + d.getDate() + " " + MON[d.getMonth()] + " " + d.getFullYear(); };

  const KEYWORDS = {
    1: "fever,cough,cold,flu,headache,tired,fatigue,stomach,nausea,check-up,demam,batuk,pilek,pusing,mual",
    2: "skin,rash,itch,itchy,acne,eczema,allergy,fungus,hair loss,gatal,ruam,jerawat,kulit",
    3: "tooth,teeth,gum,toothache,cavity,dental,mouth,gigi,sakit gigi,gusi",
    4: "eye,vision,blurry,red eye,glasses,sight,mata,buram,perih,kacamata",
    5: "pregnant,pregnancy,baby,child,infant,immunization,vaccine,hamil,bayi,anak,imunisasi",
  };
  const EMERGENCY = ["chest pain", "cannot breathe", "can't breathe", "shortness of breath", "unconscious", "fainted", "seizure", "stroke",
    "heavy bleeding", "severe bleeding", "poison", "overdose", "suicide", "nyeri dada", "sesak napas", "sesak nafas", "pingsan", "tidak sadar",
    "kejang", "pendarahan hebat", "perdarahan hebat", "keracunan", "bunuh diri"];

  function seed() {
    return {
      next: { user: 4, appointment: 3, notification: 1, token: 1 },
      users: [
        { id: 1, name: "Hospital Staff", email: "staff@quickcare.test", password: "password123", role: "staff" },
        { id: 2, name: "Demo Citizen", email: "citizen@quickcare.test", password: "password123", role: "citizen" },
        { id: 3, name: "Budi Santoso", email: "budi@quickcare.test", password: "password123", role: "citizen" },
      ],
      hospitals: [
        { id: 1, name: "Sample General Hospital", type: "general_hospital", address: "Jl. Contoh No. 1", city: "Yogyakarta", image_url: null },
        { id: 2, name: "Sample Dental Hospital", type: "dental_hospital", address: "Jl. Contoh No. 2", city: "Sleman", image_url: null },
        { id: 3, name: "Sample Eye Hospital", type: "eye_hospital", address: "Jl. Contoh No. 3", city: "Bantul", image_url: null },
        { id: 4, name: "Sample Mother & Child Hospital", type: "maternal_child_hospital", address: "Jl. Contoh No. 4", city: "Yogyakarta", image_url: null },
      ],
      departments: [
        { id: 1, hospital_id: 1, name: "General Medicine", description: "General check-ups and first consultation for common health complaints.", common_conditions: "Fever, cough, cold, headache, fatigue, stomach ache, general check-up" },
        { id: 2, hospital_id: 1, name: "Dermatology", description: "Skin, hair and nail problems.", common_conditions: "Rash, itching, acne, eczema, skin allergy, fungal infection, hair loss" },
        { id: 3, hospital_id: 2, name: "Dental Clinic", description: "Teeth and gum care.", common_conditions: "Toothache, cavities, swollen gums, tooth extraction, dental cleaning" },
        { id: 4, hospital_id: 3, name: "Eye Clinic", description: "Eye examination and treatment.", common_conditions: "Blurred vision, red eye, eye pain, dry eyes, glasses check" },
        { id: 5, hospital_id: 4, name: "Maternal & Child Health", description: "Care for pregnant women, mothers and young children.", common_conditions: "Pregnancy check-up, child immunization, child growth, child fever" },
      ],
      doctors: [
        { id: 1, department_id: 1, name: "dr. Rina Wulandari", specialization: "General Practitioner" },
        { id: 2, department_id: 2, name: "dr. Bayu Pratama", specialization: "Dermatologist" },
        { id: 3, department_id: 3, name: "drg. Maya Lestari", specialization: "Dentist" },
        { id: 4, department_id: 4, name: "dr. Hendra Kusuma", specialization: "Ophthalmologist" },
        { id: 5, department_id: 5, name: "dr. Siti Aminah", specialization: "Obstetrician" },
      ],
      leaves: [
        { doctor_id: 2, leave_date: plusDays(1), reason: "Medical conference" },
        { doctor_id: 5, leave_date: plusDays(1), reason: "Annual leave" },
      ],
      appointments: [
        { id: 1, user_id: 3, department_id: 1, doctor_id: null, appointment_date: plusDays(0), complaint: "Fever and headache for two days", priority: "routine", status: "pending", staff_note: null, queue_number: null, created_at: now(), updated_at: now() },
        { id: 2, user_id: 3, department_id: 3, doctor_id: null, appointment_date: plusDays(0), complaint: "Toothache", priority: "routine", status: "pending", staff_note: null, queue_number: null, created_at: now(), updated_at: now() },
      ],
      notifications: [],
      tokens: {},
    };
  }

  let DB;
  function load() {
    try { DB = JSON.parse(localStorage.getItem(KEY)); } catch { DB = null; }
    if (!DB) { DB = seed(); save(); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch {} }

  const ok = (result, status = 200) => ({ status, result });
  const fail = (message, status = 422) => ({ status, result: { message } });
  const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role });

  function notify(userId, appointmentId, title, message) {
    DB.notifications.push({ id: DB.next.notification++, user_id: userId, appointment_id: appointmentId, title, message, read_at: null, created_at: now() });
  }

  function isOnLeave(doctorId, date) { return DB.leaves.find((l) => l.doctor_id === doctorId && l.leave_date === date); }

  function citizenRow(a) {
    const dep = DB.departments.find((d) => d.id === a.department_id);
    const doc = DB.doctors.find((d) => d.id === a.doctor_id);
    return {
      id: a.id, department_id: a.department_id, appointment_date: a.appointment_date, complaint: a.complaint, priority: a.priority,
      status: a.status, staff_note: a.staff_note, queue_number: a.queue_number, created_at: a.created_at,
      department_name: dep.name, hospital_name: DB.hospitals.find((h) => h.id === dep.hospital_id).name, doctor_name: doc ? doc.name : null,
    };
  }

  function staffRow(a) {
    const dep = DB.departments.find((d) => d.id === a.department_id);
    const doc = DB.doctors.find((d) => d.id === a.doctor_id);
    return {
      id: a.id, patient_name: DB.users.find((u) => u.id === a.user_id).name, department_id: a.department_id, department_name: dep.name,
      appointment_date: a.appointment_date, complaint: a.complaint, priority: a.priority, status: a.status, queue_number: a.queue_number,
      doctor_id: a.doctor_id, doctor_name: doc ? doc.name : null, staff_note: a.staff_note, created_at: a.created_at, updated_at: a.updated_at,
    };
  }

  function suggest(message) {
    const text = String(message || "").toLowerCase();
    const has = (k) => new RegExp("(^|[^\\p{L}\\p{N}])" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "($|[^\\p{L}\\p{N}])", "u").test(text);
    if (EMERGENCY.some(has)) {
      return { emergency: true, department_id: null, department_name: null, hospital_name: null, matched: [], confidence: null,
        reason: "This may be an emergency. Please call 112 or go to the nearest hospital emergency room (IGD) now. Do not wait for an appointment." };
    }
    let best = null, bestMatched = [], bestScore = 0;
    DB.departments.forEach((d) => {
      const matched = KEYWORDS[d.id].split(",").filter(has);
      const score = matched.length * (d.name === "General Medicine" ? 0.5 : 1);
      if (score > bestScore) { best = d; bestMatched = matched; bestScore = score; }
    });
    const dep = best || DB.departments[0];
    const hosp = DB.hospitals.find((h) => h.id === dep.hospital_id).name;
    return {
      emergency: false, department_id: dep.id, department_name: dep.name, hospital_name: hosp, matched: bestMatched,
      confidence: !best ? "low" : bestScore >= 2 ? "high" : "medium",
      reason: best ? "Matched: " + bestMatched.join(", ") : "No clear match. General Medicine is a safe place to start.",
    };
  }

  function mockRequest(path, { method = "GET", body = null, auth = true } = {}) {
    load();
    const [route, queryString] = path.split("?");
    const query = new URLSearchParams(queryString || "");
    body = body || {};

    // ---- tanpa login ----
    if (route === "/login" && method === "POST") {
      const u = DB.users.find((x) => x.email.toLowerCase() === String(body.email || "").toLowerCase() && x.password === body.password);
      if (!u) return fail("Invalid email or password", 401);
      const token = "mock-" + DB.next.token++;
      DB.tokens[token] = u.id; save();
      return ok({ token, user: publicUser(u) });
    }
    if (route === "/register" && method === "POST") {
      if (!body.name || !body.email || !body.password) return fail("Name, email and password are required.");
      if (String(body.password).length < 8) return fail("The password field must be at least 8 characters.");
      if (DB.users.some((x) => x.email.toLowerCase() === String(body.email).toLowerCase())) return fail("The email has already been taken.");
      const u = { id: DB.next.user++, name: body.name, email: body.email, password: body.password, role: "citizen" };
      DB.users.push(u);
      const token = "mock-" + DB.next.token++;
      DB.tokens[token] = u.id; save();
      return ok({ token, user: publicUser(u) }, 201);
    }
    if (route === "/hospitals") return ok({ data: DB.hospitals });
    if (route === "/departments") {
      return ok({ data: DB.departments.map((d) => ({ ...d, hospital_name: DB.hospitals.find((h) => h.id === d.hospital_id).name })) });
    }
    if (route === "/doctors") {
      const date = query.get("date"), dep = query.get("department_id");
      const list = DB.doctors.filter((d) => !dep || String(d.department_id) === dep).map((d) => {
        const leave = date ? isOnLeave(d.id, date) : null;
        return { id: d.id, name: d.name, specialization: d.specialization, photo_url: null, department_name: DB.departments.find((x) => x.id === d.department_id).name,
          is_available: !leave, leave_reason: leave ? leave.reason : null };
      });
      return ok({ data: list });
    }

    // ---- perlu login ----
    const userId = DB.tokens[(function () { try { return localStorage.getItem("quickcare_token"); } catch { return null; } })()];
    const me = DB.users.find((u) => u.id === userId);
    if (!me) return { status: 401, result: { message: "Unauthenticated." } };

    if (route === "/logout") { return ok({ message: "Logged out" }); }
    if (route === "/suggest-department" && method === "POST") {
      const m = String(body.message || "").trim();
      if (m.length < 3) return fail("The message field must be at least 3 characters.");
      return ok({ data: suggest(m) });
    }

    // citizen
    if (route === "/appointments" && method === "GET") {
      return ok({ data: DB.appointments.filter((a) => a.user_id === me.id).sort((x, y) => y.id - x.id).map(citizenRow) });
    }
    if (route === "/appointments" && method === "POST") {
      const dep = DB.departments.find((d) => d.id === Number(body.department_id));
      if (!dep) return fail("The selected department is invalid.");
      if (!body.appointment_date) return fail("The appointment date field is required.");
      if (body.appointment_date < plusDays(0)) return fail("The appointment date field must be a date after or equal to today.");
      const dup = DB.appointments.some((a) => a.user_id === me.id && a.department_id === dep.id && a.appointment_date === body.appointment_date && ["pending", "confirmed", "called"].includes(a.status));
      if (dup) return fail("You already have an active request for this department on this date.");
      const row = { id: DB.next.appointment++, user_id: me.id, department_id: dep.id, doctor_id: null, appointment_date: body.appointment_date,
        complaint: body.complaint || null, priority: "routine", status: "pending", staff_note: null, queue_number: null, created_at: now(), updated_at: now() };
      DB.appointments.push(row); save();
      return ok({ data: citizenRow(row) }, 201);
    }
    if (route === "/notifications" && method === "GET") {
      const mine = DB.notifications.filter((n) => n.user_id === me.id).sort((a, b) => b.id - a.id);
      return ok({ data: mine.slice(0, 30).map(({ user_id, ...n }) => n), unread_count: mine.filter((n) => !n.read_at).length });
    }
    if (route === "/notifications/read-all" && method === "PATCH") {
      DB.notifications.forEach((n) => { if (n.user_id === me.id && !n.read_at) n.read_at = now(); }); save();
      return ok({ message: "All marked as read" });
    }
    let m = route.match(/^\/notifications\/(\d+)\/read$/);
    if (m && method === "PATCH") {
      const n = DB.notifications.find((x) => x.id === Number(m[1]) && x.user_id === me.id);
      if (!n) return fail("Notification not found", 404);
      n.read_at = now(); save();
      return ok({ message: "Marked as read" });
    }

    // staff
    if (route.startsWith("/staff/")) {
      if (me.role !== "staff") return fail("Forbidden", 403);
      if (route === "/staff/appointments" && method === "GET") {
        const rows = DB.appointments.slice().sort((a, b) => (b.priority === "urgent") - (a.priority === "urgent") || b.id - a.id);
        return ok({ data: rows.map(staffRow) });
      }
      m = route.match(/^\/staff\/appointments\/(\d+)\/(confirm|decline|call|complete)$/);
      if (m && method === "PATCH") {
        const a = DB.appointments.find((x) => x.id === Number(m[1]));
        if (!a) return fail("Request not found", 404);
        const action = m[2];
        const from = { confirm: "pending", decline: "pending", call: "confirmed", complete: "called" }[action];
        if (a.status !== from) return fail("This request is " + a.status + ", so it cannot be changed this way.");

        if (action === "confirm") {
          const doc = DB.doctors.find((d) => d.id === Number(body.doctor_id));
          if (!doc) return fail("The selected doctor is invalid.");
          if (doc.department_id !== a.department_id) return fail("Doctor is not in this department");
          const leave = isOnLeave(doc.id, a.appointment_date);
          if (leave) return fail("This doctor is on leave on " + a.appointment_date + (leave.reason ? " (" + leave.reason + ")" : "") + ". Choose another doctor or decline the request.");
          const last = Math.max(0, ...DB.appointments.filter((x) => x.appointment_date === a.appointment_date && x.department_id === a.department_id && x.queue_number).map((x) => x.queue_number));
          Object.assign(a, { doctor_id: doc.id, priority: body.priority || a.priority, staff_note: body.staff_note || null, queue_number: last + 1, status: "confirmed", updated_at: now() });
          notify(a.user_id, a.id, "Request confirmed", label(a) + " · Queue #" + a.queue_number + " · " + doc.name);
        } else if (action === "decline") {
          if (!body.staff_note) return fail("The staff note field is required.");
          Object.assign(a, { status: "declined", staff_note: body.staff_note, updated_at: now() });
          notify(a.user_id, a.id, "Request declined", label(a) + ". Reason: " + a.staff_note);
        } else if (action === "call") {
          Object.assign(a, { status: "called", updated_at: now() });
          notify(a.user_id, a.id, "It's your turn", label(a) + " · Queue #" + a.queue_number + ". Please come within 10 minutes.");
        } else {
          Object.assign(a, { status: "completed", updated_at: now() });
          notify(a.user_id, a.id, "Visit completed", label(a) + ". Thank you for visiting.");
        }
        save();
        return ok({ data: staffRow(a) });
      }
    }
    return fail("Not found", 404);
  }

  window.mockRequest = mockRequest;

  // Penanda kecil: supaya jelas halaman sedang memakai data demo
  document.addEventListener("DOMContentLoaded", () => {
    const tag = document.createElement("button");
    tag.type = "button";
    tag.textContent = "DEMO MODE · data saved in this browser · click to reset";
    tag.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:9999;background:#17324d;color:#fff;border:0;border-radius:10px;padding:7px 11px;font:700 11px system-ui,sans-serif;opacity:.85;cursor:pointer";
    tag.addEventListener("click", () => {
      if (!confirm("Reset all demo data in this browser and sign out?")) return;
      try { localStorage.removeItem(KEY); localStorage.removeItem("quickcare_token"); localStorage.removeItem("quickcare_user"); } catch {}
      location.reload();
    });
    document.body.appendChild(tag);
  });
})();
