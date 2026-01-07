# 🏥 PoliSmart — Frontend Prototype

PoliSmart adalah **prototype frontend berbasis HTML, Bootstrap, dan JavaScript** untuk sistem layanan puskesmas/klinik yang mendukung **tiga role utama**: **Patient**, **Doctor**, dan **Admin**.  
Project ini dibuat sebagai **simulasi UI/UX dan alur sistem**, tanpa backend, menggunakan **dummy data dan localStorage**.

---

## 🎯 Tujuan Project

- Mensimulasikan alur pelayanan pasien di puskesmas
- Menyediakan tampilan terpisah berdasarkan role
- Menjadi dasar sebelum integrasi backend
- Digunakan untuk prototype, demo, atau tugas akhir frontend

---

## 👤 Role & Fitur

### Patient

- Login dummy
- Dashboard pasien
- Riwayat pengobatan
- Resep obat (detail via modal)
- Jadwal kontrol
- Chat dengan dokter
- Pengaturan akun & dark mode
- Bottom navigation khusus pasien

### Doctor

- Dashboard dokter
  - Total pasien hari ini
  - Antrian berjalan
  - Jadwal kontrol
  - Obat habis
- Jadwal pemeriksaan hari ini
- Daftar pasien
  - Detail pasien
  - Tandai pemeriksaan selesai
- Jadwal kontrol
- Chat dengan pasien
- Pengaturan akun
- Bottom navigation khusus dokter

### Admin

- Dashboard admin
  - Total pasien hari ini
  - Dokter aktif
  - Rekam medis masuk
  - Progress layanan
- Tugas harian
- Manajemen pasien
- Manajemen jadwal & poli
- Monitoring dokter & pasien
- Chat ke dokter
- Pengaturan sistem
- Bottom navigation khusus admin

---

## 🧱 Teknologi

- HTML5
- CSS3
- Bootstrap 5.3
- Bootstrap Icons
- JavaScript (Vanilla)
- localStorage (auth & dummy data)

---

## 📁 Struktur Folder

polismart  
├── index.html  
├── assets  
│ ├── css  
│ │ └── app.css  
│ └── js  
│ ├── auth.js  
│ └── patient.js  
├── patient  
│ ├── dashboard.html  
│ ├── history.html  
│ ├── recipes.html  
│ ├── control.html  
│ ├── chat.html  
│ ├── chat-room.html  
│ └── settings.html  
├── doctor  
│ ├── dashboard.html  
│ ├── patients.html  
│ ├── schedule.html  
│ ├── chat.html  
│ └── settings.html  
├── admin  
│ ├── dashboard.html  
│ ├── patients.html  
│ ├── schedule.html  
│ ├── chat.html  
│ └── settings.html  
└── README.md

---

## 🔐 Sistem Login (Dummy)

Login menggunakan localStorage.  
Data user disimpan secara lokal dan dicek berdasarkan role.

Fungsi utama:

- setAuth()
- getAuth()
- clearAuth()
- requireRole()
- go()

---

## 🧭 Navigasi & UI

- Mobile-first layout
- Bottom navigation tetap (fixed bottom)
- Active state:
  - Icon lebih besar
  - Warna lebih kontras
  - Indikator visual
- Konsisten antar role
- Dark mode tersimpan di localStorage

---

## ▶️ Cara Menjalankan

### Live Server (disarankan)

- Buka folder di VS Code
- Klik kanan index.html
- Pilih **Open with Live Server**

### Laragon

- Simpan project di `C:/laragon/www/polismart`
- Akses melalui browser: `http://polismart.test`

---

## ⚠️ Catatan Penting

- Tidak menggunakan backend
- Tidak ada database
- Chat masih simulasi
- Semua data bersifat dummy
- Fokus pada struktur, UI, dan alur sistem

---

## 🚀 Pengembangan Lanjutan (Opsional)

- Integrasi backend (Laravel / Express)
- Database pasien & rekam medis
- Real-time chat
- Role-based API
- Notifikasi real-time
- Deployment production

---

## 👨‍💻 Author

PoliSmart dibuat sebagai **frontend system prototype**  
untuk simulasi aplikasi layanan kesehatan berbasis web.

---

## 📄 License

MIT License  
Bebas digunakan untuk pembelajaran, prototype, dan pengembangan lanjutan.
