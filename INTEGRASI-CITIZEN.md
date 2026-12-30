# Integrasi Frontend Citizen - Healthix

## Ruang lingkup
- Frontend Citizen: `frontend/`
- Backend API: `backend/`
- Staff sengaja tidak diubah dan endpoint `/api/staff/*` tetap terpisah.

## Endpoint Citizen yang digunakan
| Fitur | Endpoint |
|---|---|
| Status backend | `GET /api/health` |
| Register | `POST /api/register` |
| Login | `POST /api/login` |
| Profil login | `GET /api/me` |
| Logout | `POST /api/logout` |
| Rumah sakit | `GET /api/hospitals` |
| Dokter | `GET /api/doctors` |
| Departemen | `GET /api/departments` |
| Buat appointment | `POST /api/appointments` |
| Riwayat appointment | `GET /api/appointments` |
| Rekomendasi departemen | `POST /api/suggest-department` |
| Notifikasi | `GET /api/notifications` |

## Cara menjalankan

### 1. Jalankan backend Laravel
Buka terminal di folder `Healthix/backend`:

```bash
composer install
copy .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve --host=127.0.0.1 --port=8000
```

Jika menggunakan PowerShell, perintah `copy` dapat digunakan. Pastikan ekstensi PHP SQLite aktif dan file database tersedia.

### 2. Jalankan frontend
Buka folder `Healthix/frontend` menggunakan VS Code, lalu jalankan `index.html` dengan Live Server.

Default API URL diatur pada `frontend/config.js`:

```js
window.HEALTHIX_API_BASE = 'http://127.0.0.1:8000/api';
```

Jika backend berjalan di alamat lain, ubah URL tersebut.

### 3. Buat akun Citizen
Klik ikon profil -> Register. Gunakan email yang belum terdaftar dan password minimal 8 karakter. Login akan menyimpan token Sanctum pada localStorage browser.

Akun demo dari seeder:
- Email: `citizen@quickcare.test`
- Password: `password123`

### 4. Uji fitur
1. Buka direktori rumah sakit dan dokter. Data berasal dari database.
2. Login Citizen.
3. Pilih rumah sakit, dokter, tanggal, isi keluhan, lalu submit booking.
4. Buka profil -> Queue / History untuk memeriksa appointment dari API.
5. Gunakan widget rekomendasi departemen setelah login.

## Catatan batasan backend saat ini
- Database belum menyimpan tanggal lahir, gender, alamat, dan nomor telepon Citizen. Field tersebut ditampilkan sebagai `-`, bukan data dummy.
- Database belum menyediakan data kapasitas bed, rating rumah sakit, pengalaman dokter, shift, dan ruang praktik. Informasi tersebut tidak ditampilkan sebagai data nyata.
- Backend hanya menerima tanggal appointment, departemen, dokter, dan keluhan. Jam yang dipilih pada UI belum disimpan karena skema database belum memiliki kolom waktu.
- Notifikasi sudah tersedia di API, tetapi frontend saat ini belum memiliki panel notifikasi.
- Pembatalan appointment Citizen belum tersedia di backend sehingga tombol pembatalan dummy tidak digunakan.
- Saran departemen menggunakan layanan pencocokan keyword yang sudah ada di backend, bukan chatbot AI generatif.
- Endpoint Staff tetap ada tetapi tidak disentuh dalam integrasi ini.

## Perubahan backend untuk integrasi
- `DoctorController` mengembalikan `department_id`, `hospital_id`, dan `hospital_name` agar pilihan dokter terhubung ke departemen dan rumah sakit.
- `AppointmentController` menerima `doctor_id` dan memvalidasi bahwa dokter tersebut memang berada pada departemen yang dipilih.
- `config/cors.php` ditambahkan agar frontend Live Server dapat memanggil API lokal. Untuk deployment, batasi `allowed_origins` ke domain frontend yang digunakan.
