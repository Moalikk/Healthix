// Penghubung ke backend Laravel. Dipakai oleh login.html, citizen/index.html dan staff/index.html.
// Alamat API mengikuti host yang dipakai membuka halaman (port 8000), jadi tidak perlu diubah
// saat dibuka dari laptop lain atau dari VM.
// true  = MODE DEMO: tanpa backend, data palsu disimpan di browser (js/mock-api.js).
//         Semua orang bisa membuka website tanpa PHP / MySQL / "php artisan serve".
// false = memakai backend Laravel asli (jalankan "php artisan serve" dulu).
const USE_MOCK = true;

const API_BASE = "http://" + (window.location.hostname || "127.0.0.1") + ":8000/api";

// Folder frontend (dihitung dari lokasi file ini: frontend/js/api.js -> frontend/)
const FRONTEND_ROOT = new URL("../", document.currentScript.src).href;

// Nama halaman. Kalau file diganti nama, ubah di sini saja.
const PAGES = {
  login: "login.html",
  citizen: "citizen/index.html",
  staff: "staff/index.html",
};

const TOKEN_KEY = "quickcare_token";
const USER_KEY = "quickcare_user";

function getToken() {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
}

function getUser() {
  try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; }
}

function saveSession(result) {
  try {
    localStorage.setItem(TOKEN_KEY, result.token);
    localStorage.setItem(USER_KEY, JSON.stringify(result.user));
  } catch {}
}

function clearSession() {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  } catch {}
}

function goTo(page) {
  window.location.href = FRONTEND_ROOT + page;
}

// Pastikan user sudah login dengan peran yang benar; kalau tidak, kembali ke login.
function requireRole(role) {
  const user = getUser();
  if (!getToken() || !user) { goTo(PAGES.login); return null; }
  if (user.role !== role) { goTo(PAGES[user.role] || PAGES.login); return null; }
  return user;
}

// Fungsi dasar: semua request lewat sini.
async function apiRequest(path, { method = "GET", body = null, auth = true } = {}) {
  const headers = { "Accept": "application/json" };
  if (body) headers["Content-Type"] = "application/json";
  if (auth && getToken()) headers["Authorization"] = "Bearer " + getToken();

  let status, result;
  if (USE_MOCK) {
    ({ status, result } = mockRequest(path, { method, body, auth }));
  } else {
    let response;
    try {
      response = await fetch(API_BASE + path, {
        method,
        headers,
        body: body ? JSON.stringify(body) : null,
      });
    } catch {
      throw new Error("Cannot reach the server. Please check that the backend is running.");
    }
    status = response.status;
    result = await response.json().catch(() => ({}));
  }

  if (status === 401 && auth) {
    // Token tidak berlaku lagi -> login ulang
    clearSession();
    goTo(PAGES.login);
    throw new Error("Please sign in again.");
  }

  if (status < 200 || status >= 300) {
    // Laravel mengirim detail validasi di result.errors
    const firstError = result.errors ? Object.values(result.errors)[0][0] : null;
    throw new Error(firstError || result.message || "Request failed");
  }

  return result;
}

// ---- Auth ----
const register = (data) => apiRequest("/register", { method: "POST", body: data, auth: false });
const login = (data) => apiRequest("/login", { method: "POST", body: data, auth: false });
const logout = () => apiRequest("/logout", { method: "POST" });

async function signOut() {
  try { await logout(); } catch {}
  clearSession();
  goTo(PAGES.login);
}

// ---- Data ----
const getHospitals = () => apiRequest("/hospitals", { auth: false });
const getDepartments = () => apiRequest("/departments", { auth: false });
const getMyAppointments = () => apiRequest("/appointments");
const createAppointment = (data) => apiRequest("/appointments", { method: "POST", body: data });

// date (opsional, YYYY-MM-DD): tandai dokter yang cuti pada tanggal itu
const getDoctors = (departmentId, date) =>
  apiRequest("/doctors?" + (departmentId ? "department_id=" + departmentId + "&" : "") + (date ? "date=" + date : ""), { auth: false });

// ---- Staff ----
const getStaffAppointments = () => apiRequest("/staff/appointments");
const staffConfirm = (id, data) => apiRequest("/staff/appointments/" + id + "/confirm", { method: "PATCH", body: data });
const staffDecline = (id, note) => apiRequest("/staff/appointments/" + id + "/decline", { method: "PATCH", body: { staff_note: note } });
const staffCall = (id) => apiRequest("/staff/appointments/" + id + "/call", { method: "PATCH" });
const staffComplete = (id) => apiRequest("/staff/appointments/" + id + "/complete", { method: "PATCH" });

// ---- Saran departemen (chat) ----
const suggestDepartment = (message) => apiRequest("/suggest-department", { method: "POST", body: { message } });

// ---- Notifikasi ----
const getNotifications = () => apiRequest("/notifications");
const markNotificationRead = (id) => apiRequest("/notifications/" + id + "/read", { method: "PATCH" });
const markAllNotificationsRead = () => apiRequest("/notifications/read-all", { method: "PATCH" });

// ---- Pembantu tampilan ----
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function initials(name) {
  return String(name || "?").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "?";
}

function parseDate(value) {
  // "2026-12-10" atau "2026-12-10 08:30:00" atau ISO
  const d = new Date(String(value).length === 10 ? value + "T12:00:00" : String(value).replace(" ", "T"));
  return isNaN(d) ? null : d;
}

function formatDate(value) {
  const d = parseDate(value);
  return d ? d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
}

function todayISO() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

const STATUS_LABEL = {
  pending: "Pending",
  confirmed: "Confirmed",
  called: "Called",
  completed: "Completed",
  declined: "Declined",
  missed: "Missed",
};
