<div align="center">

# 🚀 Daftar Tugas Anak 2 Tema (`ToDoApp`) 🧚

Aplikasi pencatat daftar tugas (*To-Do List*) berbasis **React Native & Expo** yang dirancang ramah anak, interaktif, dan mendukung **2 tampilan tema** yang dapat diubah kapan saja: **Dark Mode Astronot Futuristik** dan **Light Mode Fairy Anime Ceria**.

<p>
  <img src="assets/astronaut-cartoon.jpg" width="160" alt="Maskot Kartun Astronot" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="assets/fairy-cartoon.jpg" width="160" alt="Maskot Kartun Fairy Anime" />
</p>

</div>

---

## 📌 Daftar Isi

1. [Tujuan Dibuatnya Aplikasi](#-tujuan-dibuatnya-aplikasi)
2. [Tampilan Menu Aplikasi](#-tampilan-menu-aplikasi)
3. [Pratinjau Tema & Gambar Ilustrasi](#-pratinjau-tema--gambar-ilustrasi)
4. [Fungsi dan Cara Penggunaan Fitur](#-fungsi-dan-cara-penggunaan-fitur)
5. [Alur Kerja Aplikasi](#-alur-kerja-aplikasi)
6. [Struktur Proyek](#-struktur-proyek)
7. [Teknologi & Dependensi](#-teknologi--dependensi)
8. [Cara Menjalankan Aplikasi](#-cara-menjalankan-aplikasi)

---

## 🎯 Tujuan Dibuatnya Aplikasi

Aplikasi ini dibuat dengan tiga tujuan utama:

1. **Membangun kebiasaan disiplin & teratur pada anak**
   Membantu anak-anak mencatat tugas harian (seperti belajar, membaca buku, membereskan kamar, atau mengerjakan PR) dan menandainya satu per satu saat selesai agar lebih termotivasi.
2. **Menciptakan pengalaman visual yang seru dan personal**
   Anak-anak atau pengguna dapat memilih suasana tampilan sesuai selera melalui dua tema kontras — tema **Astronot Futuristik** bagi penyuka luar angkasa dan tema **Fairy Anime Ceria** bernuansa pink, hijau, putih, dan ungu.
3. **Pembelajaran & implementasi aplikasi mobile *offline-first***
   Menjadi proyek nyata penggunaan **React Native (Expo)** dengan fitur CRUD (*Create, Read, Update, Delete*), konfirmasi dialog native (`Alert.alert`), pemisahan konfigurasi tema (`themes.js`), dan penyimpanan data lokal permanen menggunakan `AsyncStorage`.

---

## 📱 Tampilan Menu Aplikasi

Berikut adalah tangkapan layar **tampilan menu utama** aplikasi saat dijalankan langsung pada perangkat mobile dalam kedua mode tema:

<div align="center">

| 🚀 Tampilan Menu Dark Mode (Astronot Futuristik) | 🧚 Tampilan Menu Light Mode (Fairy Anime Ceria) |
| :---: | :---: |
| <img src="docs/menu-astronot.jpg" width="260" alt="Tampilan Menu Dark Mode Astronot Futuristik" /> | <img src="docs/menu-fairy.jpg" width="260" alt="Tampilan Menu Light Mode Fairy Anime Ceria" /> |

</div>

### Keterangan Bagian Tampilan Menu

1. **Pengalih Mode Tema (Pojok Kanan Atas)** — Tombol pill **`🚀 Astronot`** dan **`🧚 Fairy`** untuk berpindah instan antara *Dark Mode* futuristik dan *Light Mode* ceria.
2. **Kartu Header & Maskot** — Menampilkan avatar kartun sesuai tema aktif, lencana mode (`FUTURISTIC SPACE HUD` / `ANIME FAIRY GARDEN`), judul **Daftar Tugas**, serta informasi jumlah tugas yang belum selesai dan petunjuk *ketuk lama untuk edit*.
3. **Kolom Input & Tombol `Tambah`** — Area mengetik misi/tugas baru (`"Tulis misi baru..."` pada mode Astronot, `"Tulis tugas ajaib hari ini..."` pada mode Fairy) beserta tombol untuk menambahkannya ke daftar.
4. **Menu Filter Tugas (`Semua`, `Belum selesai`, `Selesai`)** — Tiga tombol filter untuk menyaring daftar tugas yang sedang ditampilkan.
5. **Tombol `Hapus yang selesai`** — Tombol cepat di bawah bar filter untuk membersihkan seluruh tugas bertanda selesai sekaligus setelah konfirmasi `Alert.alert`.
6. **Daftar Tugas / Status Kosong** — Menampilkan daftar tugas interaktif atau kartu pesan ramah anak saat daftar masih kosong, berpadu dengan ilustrasi astronot atau peri di bagian latar belakang.

---

## 🎨 Pratinjau Tema & Gambar Ilustrasi

Aplikasi menyediakan tombol pengalih tema di pojok kanan atas layar (**`🚀 Astronot`** / **`🧚 Fairy`**). Pilihan tema langsung tersimpan di perangkat sehingga tidak berubah saat aplikasi dibuka kembali.

| Aspek | 🚀 Dark Mode — Astronot Futuristik | 🧚 Light Mode — Fairy Anime Ceria |
| :--- | :---: | :---: |
| **Latar Belakang (`ImageBackground`)** | <img src="assets/astronaut-bg.jpg" width="220" alt="Latar Belakang Astronot Futuristik" /><br/>*Luar angkasa gelap dengan cincin HUD sci-fi cyan-ungu, planet, dan astronot kartun di sudut bawah.* | <img src="assets/fairy-bg.jpg" width="220" alt="Latar Belakang Fairy Anime" /><br/>*Taman awan pastel cerah dengan sulur daun hijau, bunga warna-warni, kupu-kupu, dan peri anime.* |
| **Kartun Header (`Image`)** | <img src="assets/astronaut-cartoon.jpg" width="130" alt="Kartun Astronot Chibi" /><br/>*Astronot chibi berbaju putih & cyan neon yang melambai.* | <img src="assets/fairy-cartoon.jpg" width="130" alt="Kartun Fairy Chibi" /><br/>*Peri anime chibi bersayap kupu-kupu dengan tongkat bintang.* |
| **Lencana Mode** | `FUTURISTIC SPACE HUD` | `ANIME FAIRY GARDEN` |
| **Nuansa Warna Utama** | Biru tua kosmos (`rgba(11, 22, 48, 0.86)`), Cyan neon (`#06B6D4`, `#22D3EE`), Ungu elektrik (`#7C3AED`) | Pink ceria (`#EC4899`, `#F9A8D4`), Hijau segar (`#15803D`, `#22C55E`, `#DCFCE7`), Putih lembut, Ungu pastel (`#9333EA`, `#A855F7`) |
| **Bentuk Kartu & Input** | Sudut tegas modern (`borderRadius: 14`) | Sudut membulat ceria (`borderRadius: 20`) |

---

## ⚙️ Fungsi dan Cara Penggunaan Fitur

| Fitur | Fungsi | Cara Menggunakan |
| :--- | :--- | :--- |
| **Tambah Tugas** | Menambahkan tugas baru ke bagian atas daftar sekaligus memperbarui jumlah tugas yang belum selesai. | Ketik judul tugas di kolom input lalu tekan tombol **Tambah** atau tekan *Enter/Done* di keyboard. |
| **Tandai Selesai (`✓` / `○`)** | Mengubah status tugas antara belum selesai (`○`) dan selesai (`✓` dengan teks tercoret). | Ketuk satu kali pada teks item tugas. |
| **Edit Judul Tugas** | Mengubah judul tugas yang sudah ada langsung secara *inline* dengan validasi agar judul tidak kosong. | **Tekan dan tahan (*long press*)** pada item tugas, ubah teks di kotak input, lalu tekan **Simpan** atau **Batal**. |
| **Konfirmasi Hapus (`Alert.alert`)** | Mencegah penghapusan tugas secara tidak sengaja. | Tekan tombol **Hapus** di sebelah kanan item, lalu pilih **Hapus** atau **Batal** pada dialog konfirmasi. |
| **Filter Tugas** | Menampilkan tugas sesuai kategori **Semua**, **Belum selesai**, atau **Selesai**. | Ketuk salah satu dari tiga tombol filter di bawah kolom input. |
| **Hapus yang Selesai** | Menghapus seluruh tugas yang sudah ditandai selesai dalam satu klik (dengan konfirmasi `Alert.alert`). | Tekan tombol **Hapus yang selesai** (tombol otomatis nonaktif jika belum ada tugas yang selesai). |
| **Ganti Tema (2 Mode)** | Mengubah seluruh tampilan, latar gambar, kartun header, dan status bar antara Dark Mode dan Light Mode. | Ketuk tombol **`🚀 Astronot`** atau **`🧚 Fairy`** di kanan atas layar. |
| **Penyimpanan Lokal Otomatis** | Menyimpan daftar tugas (`daftar-tugas`) dan pilihan tema (`tema-aplikasi`) di memori perangkat. | Berjalan otomatis di latar belakang menggunakan `AsyncStorage`. |

---

## 🔄 Alur Kerja Aplikasi

```mermaid
flowchart TD
    A["Aplikasi Dibuka"] --> B["Muat Data dari AsyncStorage<br/>(daftar-tugas & tema-aplikasi)"]
    B --> C["Tampilkan UI Sesuai Tema<br/>(Astronot Dark / Fairy Light)"]
    C --> D{"Aksi Pengguna"}
    D -->|Ketik & Tekan Tambah| E["Tambah Item Baru ke State"]
    D -->|Ketuk Item| F["Ubah Status Selesai / Belum"]
    D -->|Ketuk Lama Item| G["Mode Edit Inline -> Simpan / Batal"]
    D -->|Ketuk Filter| H["Saring Daftar: Semua / Belum / Selesai"]
    D -->|Ketuk Hapus / Hapus yang Selesai| I["Dialog Konfirmasi Alert.alert"]
    I -->|Konfirmasi Hapus| J["Perbarui Daftar Tugas"]
    D -->|Ketuk Pengalih Tema| K["Ganti Tema & Simpan tema-aplikasi"]
    E --> L["Simpan Otomatis ke AsyncStorage"]
    F --> L
    G --> L
    J --> L
```

---

## 📁 Struktur Proyek

```text
ToDoApp/
├── App.js                       # Komponen utama, state tugas, filter, edit, alert, dan layout UI
├── themes.js                    # Definisi palet warna, radius, label, dan gambar tema dark & light
├── index.js                     # Entry point Expo (registerRootComponent)
├── app.json                     # Konfigurasi nama, slug, ikon, dan orientasi aplikasi Expo
├── package.json                 # Daftar dependensi dan skrip npm/Expo
├── README.md                    # Dokumentasi proyek
└── assets/
    ├── astronaut-bg.jpg         # Latar belakang luar angkasa + astronot kartun (Dark Mode)
    ├── astronaut-cartoon.jpg    # Ilustrasi kartun astronot chibi untuk header (Dark Mode)
    ├── fairy-bg.jpg             # Latar belakang taman peri anime pastel (Light Mode)
    ├── fairy-cartoon.jpg        # Ilustrasi kartun fairy anime chibi untuk header (Light Mode)
    ├── icon.png                 # Ikon aplikasi
    ├── splash-icon.png          # Ikon splash screen
    ├── favicon.png              # Favicon web
    └── android-icon-*.png       # Aset adaptive icon Android
docs/
├── menu-astronot.jpg            # Tangkapan layar tampilan menu Dark Mode (Astronot)
└── menu-fairy.jpg               # Tangkapan layar tampilan menu Light Mode (Fairy)
```

---

## 🛠️ Teknologi & Dependensi

| Paket / Teknologi | Versi | Peran |
| :--- | :--- | :--- |
| **Expo** | `~58.1.3` | Framework & tooling pengembangan React Native |
| **React** | `19.3.0` | Pustaka UI deklaratif berbasis komponen & hooks (`useState`, `useEffect`) |
| **React Native** | `0.88.2` | Komponen UI native (`FlatList`, `ImageBackground`, `Image`, `Alert`, `TextInput`, `TouchableOpacity`) |
| **Expo Status Bar** | `~58.0.6` | Penyesuaian warna status bar (`light` di mode Astronot, `dark` di mode Fairy) |
| **AsyncStorage** (`@react-native-async-storage/async-storage`) | `2.2.0` | Penyimpanan lokal persisten untuk daftar tugas dan tema |

---

## 🚀 Cara Menjalankan Aplikasi

1. **Clone repository ini:**
   ```bash
   git clone https://github.com/Rahmirk/Rahmirk-DaftarTugasAnak2Tema.git
   cd Rahmirk-DaftarTugasAnak2Tema
   ```
2. **Pasang seluruh dependensi:**
   ```bash
   npm install
   ```
3. **Jalankan server Metro / Expo:**
   ```bash
   npx expo start
   ```
   > **Catatan untuk Windows PowerShell:** Jika muncul error *execution policy* saat menjalankan `npm` atau `npx`, gunakan `npm.cmd install` dan `npx.cmd expo start`, atau jalankan lewat Command Prompt (`cmd`).
4. **Buka aplikasi:**
   - Pindai QR code menggunakan aplikasi **Expo Go** di Android/iOS, atau
   - Tekan `a` di terminal untuk membuka di emulator Android / `w` untuk mode web.
