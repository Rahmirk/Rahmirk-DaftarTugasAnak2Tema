# Daftar Tugas Anak 2 Tema (`ToDoApp`)

Aplikasi mobile pencatat daftar tugas (*To-Do List*) berbasis **React Native (Expo)** yang dirancang dengan tampilan ramah anak dan interaktif, dilengkapi dua pilihan tema visual (**Astronot Futuristik** untuk *Dark Mode* dan **Fairy Anime Ceria** untuk *Light Mode*).

---

## Tujuan Dibuatnya Aplikasi

1. **Melatih kebiasaan teratur sejak dini**: Membantu anak-anak mencatat, memantau, dan menyelesaikan tugas atau kegiatan harian (seperti belajar, membereskan mainan, atau pekerjaan rumah) dengan cara yang menyenangkan.
2. **Meningkatkan minat penggunaan lewat visual menarik**: Menghadirkan dua tema kontras berilustrasi kartun/anime agar pengguna bebas memilih suasana yang paling disukai sehingga aktivitas mencatat tugas tidak terasa membosankan.
3. **Implementasi aplikasi mobile offline-first**: Menunjukkan cara membangun aplikasi React Native + Expo dengan penyimpanan data lokal menggunakan `AsyncStorage` sehingga data tugas dan preferensi tema tetap tersimpan di perangkat tanpa memerlukan koneksi internet atau server.

---

## Fungsi dan Fitur Utama

- **Tambah Tugas Baru**: Menulis dan menambahkan tugas ke daftar melalui kolom input dan tombol **Tambah** (atau tombol *Enter/Submit* di keyboard), disertai penghitung jumlah tugas yang belum selesai.
- **Tandai Selesai / Belum Selesai**: Ketuk item tugas untuk menandai tugas selesai (`✓`) atau membatalkannya (`○`).
- **Edit Judul Tugas (Ketuk Lama)**: Tekan dan tahan (*long press*) pada item tugas untuk mengubah judulnya langsung di tempat dengan tombol **Simpan** dan **Batal**, dilengkapi validasi agar judul tidak kosong.
- **Konfirmasi Sebelum Menghapus (`Alert.alert`)**: Menampilkan dialog konfirmasi sebelum menghapus satu tugas agar tidak terhapus secara tidak sengaja.
- **Filter Daftar Tugas**: Menyaring tampilan daftar tugas berdasarkan status:
  - **Semua**
  - **Belum selesai**
  - **Selesai**
- **Hapus yang Selesai**: Membersihkan seluruh tugas yang sudah bertanda selesai sekaligus dengan dialog konfirmasi `Alert.alert`.
- **Pengalih 2 Tema (Tersimpan Otomatis)**:
  - **🚀 Dark Mode — Astronot Futuristik**: Latar luar angkasa gelap dengan gaya *sci-fi HUD* berwarna cyan dan ungu elektrik, lengkap dengan ilustrasi kartun astronot.
  - **🧚 Light Mode — Fairy Anime Ceria**: Latar taman peri bernuansa ceria **pink, hijau, putih, dan ungu** ala anime anak-anak, lengkap dengan ilustrasi karakter fairy.
- **Penyimpanan Lokal Otomatis (`AsyncStorage`)**: Daftar tugas (`daftar-tugas`) dan tema yang dipilih (`tema-aplikasi`) otomatis tersimpan dan dimuat kembali saat aplikasi dibuka.

---

## Struktur Utama Proyek

- `App.js` — Logika utama aplikasi, manajemen state, penyimpanan `AsyncStorage`, dan tampilan daftar tugas.
- `themes.js` — Konfigurasi palet warna, radius, label, dan referensi aset gambar untuk tema `dark` (Astronot) dan `light` (Fairy).
- `assets/` — Aset ikon aplikasi serta ilustrasi latar dan karakter kartun (`astronaut-bg.jpg`, `astronaut-cartoon.jpg`, `fairy-bg.jpg`, `fairy-cartoon.jpg`).
- `package.json` & `app.json` — Konfigurasi proyek Expo SDK 58 dan dependensi.

---

## Cara Menjalankan di Lokal

1. Masuk ke folder proyek dan pasang dependensi:
   ```bash
   npm install
   ```
2. Jalankan server pengembangan Expo:
   ```bash
   npx expo start
   ```
   *(Jika memakai Windows PowerShell yang membatasi skrip `.ps1`, gunakan `npm.cmd install` dan `npx.cmd expo start`.)*
3. Buka aplikasi melalui **Expo Go** di perangkat Android/iOS dengan memindai QR code yang muncul, atau jalankan di emulator.
