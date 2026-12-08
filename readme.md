# 🚗 AutoServis — Digital Auto Repair & Service Hub

Website multipage untuk layanan servis kendaraan digital: **booking online**, **home service**, **transparansi estimasi biaya**, dan **jaringan cabang/bengkel mitra** di seluruh Indonesia.

Dibangun murni dengan **HTML5 semantik**, **CSS3 modern (Flexbox & Grid)**, dan **Vanilla JavaScript** — tanpa framework, tanpa library eksternal, tanpa CSS/JS inline.

---

## 📋 Daftar Isi

- [Fitur Utama](#-fitur-utama)
- [Struktur Proyek](#-struktur-proyek)
- [Halaman & Rute](#-halaman--rute)
- [Panduan Instalasi](#-panduan-instalasi)
- [Skema Warna](#-skema-warna)
- [Breakpoint Responsif](#-breakpoint-responsif)
- [Fitur JavaScript](#-fitur-javascript)
- [Aturan Teknis](#-aturan-teknis)
- [Browser Support](#-browser-support)
- [Struktur Data Paket](#-struktur-data-paket)
- [Kustomisasi](#-kustomisasi)
- [Lisensi](#-lisensi)

---

## ✨ Fitur Utama

| Fitur                            | Deskripsi                                                                             |
| -------------------------------- | ------------------------------------------------------------------------------------- |
| 📅 **Booking Servis Online**     | Formulir 5 langkah interaktif dengan validasi per langkah & ringkasan biaya real-time |
| 🏠 **Home Service**              | Mekanik datang ke lokasi pelanggan (radius 10 km dari cabang)                         |
| 💰 **Estimasi Biaya Transparan** | Kisaran harga ditampilkan sebelum pengerjaan, tanpa biaya kejutan                     |
| 🗺️ **Branch Locator**            | Pencarian cabang berdasarkan kota/wilayah + filter fasilitas                          |
| 🔧 **Katalog Layanan**           | 11 paket dalam 5 kategori dengan tab filter interaktif                                |
| 📱 **Fully Responsive**          | Optimal di mobile, tablet, dan desktop                                                |
| ♿ **Aksesibel**                 | Semantic HTML, ARIA label, focus-visible, `prefers-reduced-motion`                    |
| 🚨 **Layanan Darurat 24/7**      | Tombol panggil towing/mogok di navbar & halaman kontak                                |
| ❓ **FAQ Akordeon**              | Satu item terbuka pada satu waktu, transisi halus                                     |

---

## 📁 Struktur Proyek

```
autoservis/
├── index.html          # Beranda — Hero, fitur, paket populer, statistik, testimoni
├── layanan.html        # Layanan & Paket — Tab filter, grid paket, banner home service
├── booking.html        # Booking Online — Form 5 langkah + sidebar ringkasan biaya
├── lokasi.html         # Lokasi & Cabang — Branch locator + filter fasilitas
├── kontak.html         # Bantuan & Kontak — Darurat, form kontak, FAQ akordeon
├── style.css           # Stylesheet global (≈1.500 baris, 16 seksi terorganisir)
├── main.js             # Logika interaktif (≈600 baris, 7 modul fungsional)
└── README.md           # Dokumentasi proyek (file ini)
```

---

## 🗺️ Halaman & Rute

| Halaman              | File           | Konten Utama                                                                  |
| -------------------- | -------------- | ----------------------------------------------------------------------------- |
| **Beranda**          | `index.html`   | Hero + CTA, 4 fitur unggulan, 3 paket populer, statistik animasi, 3 testimoni |
| **Layanan & Paket**  | `layanan.html` | Tab filter 6 kategori, grid 11 paket, banner alur home service (4 langkah)    |
| **Booking Online**   | `booking.html` | Stepper 5 langkah, form validasi, sidebar kalkulasi biaya otomatis            |
| **Lokasi & Cabang**  | `lokasi.html`  | Search bar, chip filter fasilitas, 6 kartu cabang, status buka/tutup live     |
| **Bantuan & Kontak** | `kontak.html`  | Card darurat 24/7, form kontak, sidebar info, FAQ 5 pertanyaan                |

### Deep-link Paket

Tombol "Pilih Paket Ini" pada `layanan.html` dan `index.html` meneruskan query string ke booking:

```
booking.html?paket=servis-berkala
booking.html?paket=tune-up
booking.html?paket=body-repair
```

`main.js` membaca `URLSearchParams` dan otomatis memilih paket + melompat ke Langkah 2.

---

## 🚀 Panduan Instalasi

### Opsi 1 — Buka Langsung

```bash
# Clone atau unduh folder proyek
cd autoservis

# Buka index.html di browser
# Windows: start index.html
# macOS:   open index.html
# Linux:   xdg-open index.html
```

### Opsi 2 — Local Server (disarankan)

```bash
# Python 3
python -m http.server 8000

# Atau Node.js
npx serve .

# Atau PHP
php -S localhost:8000
```

Buka `http://localhost:8000` di browser.

> **Catatan:** Tidak ada proses build, dependency, atau `npm install`. Proyek 100% statis.

---

## 🎨 Skema Warna

| Nama                     | HEX       | Kegunaan                                      |
| ------------------------ | --------- | --------------------------------------------- |
| **Industrial Blue**      | `#0284c7` | CTA primer, link aktif, brand, ikon utama     |
| **Dark Slate**           | `#0f172a` | Navbar teks, footer, heading, tombol sekunder |
| **Safety Yellow/Orange** | `#f59e0b` | Tombol darurat, badge "Paling Populer", aksen |
| **Clean Gray**           | `#f8fafc` | Background section, kartu netral              |

Warna pendukung: `#10b981` (success), `#ef4444` (error), `#e2e8f0` (border), `#64748b` (muted text).

### CSS Variables

Semua warna, radius, shadow, dan spacing didefinisikan dalam `:root` di `style.css`:

```css
:root {
  --blue: #0284c7;
  --slate: #0f172a;
  --accent: #f59e0b;
  --gray: #f8fafc;
  --radius: 14px;
  --shadow-md: 0 12px 32px -12px rgba(15, 23, 42, 0.2);
  /* ... */
}
```

Ubah nilai di sini untuk theming global.

---

## 📱 Breakpoint Responsif

| Breakpoint | Target           | Perubahan Utama                                         |
| ---------- | ---------------- | ------------------------------------------------------- |
| `≤ 1080px` | Tablet landscape | Fitur 4→2 kolom, footer 4→2 kolom                       |
| `≤ 1024px` | Tablet           | Booking 2→1 kolom, sidebar jadi static, kontak 1 kolom  |
| `≤ 960px`  | Tablet portrait  | **Navbar mobile aktif**, hero 1 kolom, grid-3 → 2 kolom |
| `≤ 720px`  | Mobile besar     | Form 2 kolom → 1 kolom, label stepper disembunyikan     |
| `≤ 640px`  | Mobile           | Semua grid jadi 1 kolom, teks CTA darurat disembunyikan |
| `≤ 420px`  | Mobile kecil     | Statistik 1 kolom, padding container diperkecil         |

### Navbar Mobile

Pada lebar ≤ 960px:

- Menu berubah menjadi **drawer vertikal** di bawah navbar
- Toggle hamburger 3 garis → X animasi
- Tutup otomatis saat: klik link, klik di luar menu, atau tekan `Escape`

---

## ⚙️ Fitur JavaScript

`main.js` diorganisir dalam **7 modul IIFE** dengan pola `init*()`:

### 1. `initNavbar()`

- Toggle menu mobile + ARIA state
- Efek shadow saat scroll > 8px
- Auto-close saat resize ke desktop

### 2. `initCounters()`

- Animasi angka statistik (24.500+ mobil, rating 4.9/5)
- Menggunakan `IntersectionObserver` — animasi hanya saat masuk viewport
- Fallback: langsung tampil jika browser tidak mendukung

### 3. `initTabs()`

- Filter kategori di `layanan.html` (6 tab: Semua, Servis Rutin, Perbaikan Mesin, AC & Elektrikal, Kakikaki & Ban, Body Repair)
- Update counter "Menampilkan X paket layanan"

### 4. `initBooking()`

Form booking 5 langkah dengan:

- **Stepper progress** (active/done state)
- **Validasi per langkah** (class `.invalid` pada field kosong)
- **Sinkronisasi tipe layanan** — toggle `required` pada cabang/alamat
- **Kalkulasi biaya real-time** — objek `PACKAGES` + `HOME_FEE`
- **Pre-select paket** dari query string `?paket=xxx`
- **Kode booking** random `AS-XXXXX` saat sukses
- **Tanggal minimum** = hari ini (tidak bisa booking ke masa lalu)

### 5. `initBranchLocator()`

- **Pencarian teks** — filter berdasarkan `data-search` (kota, wilayah, nama cabang)
- **Filter fasilitas multi-select** — `data-facilities` dengan logika `every()`
- **Status Buka/Tutup live** — dihitung dari `data-open` & `data-close`, di-refresh tiap 60 detik
- **Empty state** saat tidak ada hasil

### 6. `initFAQ()`

- Akordeon **exclusive** — buka satu, tutup yang lain
- Transisi `max-height` smooth
- Recalculate height saat resize window
- `aria-expanded` untuk screen reader

### 7. `initContactForm()`

- Validasi `required` sebelum submit
- Feedback sukses inline (`.form-feedback`)
- Reset form setelah sukses

---

## 📐 Aturan Teknis

Proyek ini **wajib** mengikuti aturan berikut:

- ✅ **Pemisahan murni** — semua CSS di `style.css`, semua JS di `main.js`
- ❌ **Tidak ada** `<style>` internal, `style=""` inline, atau `<script>` inline
- ❌ **Tidak ada** atribut event handler (`onclick=""`, `onchange=""`, dll.)
- ❌ **Tidak ada** framework/library eksternal (jQuery, Tailwind, Bootstrap, React, dll.)
- ✅ **Semantic HTML5** — `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`
- ✅ **CSS modern** — Flexbox, Grid, `clamp()`, CSS variables, `aspect-ratio`
- ✅ **Vanilla JS** — IIFE pattern, `querySelector`, `addEventListener`, `IntersectionObserver`
- ✅ **Aksesibilitas** — `aria-label`, `aria-expanded`, `aria-selected`, `focus-visible`, `prefers-reduced-motion`

---

## 🌐 Browser Support

| Browser        | Versi Minimum |
| -------------- | ------------- |
| Chrome / Edge  | 90+           |
| Firefox        | 88+           |
| Safari         | 14+           |
| Opera          | 76+           |
| iOS Safari     | 14+           |
| Android Chrome | 90+           |

**Fitur modern yang dipakai:**

- CSS Grid & Flexbox (baseline 2017)
- CSS Custom Properties (baseline 2017)
- `aspect-ratio` (baseline 2021)
- `IntersectionObserver` (baseline 2019)
- `URLSearchParams` (baseline 2018)
- `backdrop-filter` (baseline 2022, opsional — degradasi anggun)

---

## 📦 Struktur Data Paket

Objek `PACKAGES` di `main.js` — ubah untuk menyesuaikan harga/nama paket:

```javascript
const PACKAGES = {
  "servis-berkala": { name: "Servis Berkala", price: 450000 },
  "tune-up": { name: "Tune Up & Ganti Oli", price: 650000 },
  "inspeksi-total": { name: "Inspeksi Total", price: 300000 },
  "servis-besar": { name: "Servis Besar Mesin", price: 1850000 },
  "timing-belt": { name: "Ganti Timing Belt", price: 1250000 },
  "servis-ac": { name: "Servis AC Mobil", price: 475000 },
  "diagnosa-elektrikal": { name: "Diagnosa Elektrikal", price: 275000 },
  spooring: { name: "Spooring & Balancing", price: 250000 },
  "ganti-ban": { name: "Ganti & Rotasi Ban", price: 200000 },
  "body-repair": { name: "Body Repair & Cat", price: 2500000 },
  "poles-coating": { name: "Poles & Coating", price: 850000 },
};
const HOME_FEE = 75000; // Biaya kunjungan home service
```

> **Penting:** Jika menambah paket di `PACKAGES`, pastikan `<option value="...">` di `booking.html` (Langkah 2) menggunakan `value` yang sama.

### Data Cabang

Atribut `data-*` pada `.branch-card` di `lokasi.html`:

```html
<article class="branch-card" data-open="08:00" data-close="20:00" data-search="autoservis jakarta selatan kebayoran" data-facilities="ac,express,home,spooring"></article>
```

| Atribut                    | Kegunaan                                                                     |
| -------------------------- | ---------------------------------------------------------------------------- |
| `data-open` / `data-close` | Jam operasional untuk status Buka/Tutup otomatis                             |
| `data-search`              | Kata kunci pencarian (gabungan semua info lokasi, lowercase)                 |
| `data-facilities`          | Kode fasilitas (dipisah koma): `ac`, `express`, `home`, `towing`, `spooring` |

---

## 🔧 Kustomisasi

### Ganti Brand / Logo

Cari `.brand-text` di semua HTML:

```html
<span class="brand-text">Auto<span>Servis</span></span>
```

Ganti dengan nama brand Anda. Ikon SVG di `.brand-mark` bisa diganti dengan logo custom.

### Ganti Nomor Darurat

Nomor darurat muncul di **3 tempat**:

1. `kontak.html` → `href="tel:+62811000111"` dan `href="https://wa.me/62811000111"`
2. Footer semua halaman → `href="tel:+62811000111"`
3. Navbar (`kontak.html#darurat` — tidak perlu ubah)

### Ganti Gambar Hero

`index.html` baris hero:

```html
<img class="hero-img" src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?..." alt="Teknisi AutoServis sedang memeriksa ruang mesin mobil..." />
```

Ganti `src` dengan URL gambar Anda (atau path lokal seperti `assets/hero.jpg`).

### Menambah Paket Layanan Baru

1. Tambah entry di `PACKAGES` (`main.js`)
2. Tambah `<option>` di `booking.html` (Langkah 2, dalam `<optgroup>` yang sesuai)
3. Tambah kartu `<article class="pkg-card" data-category="...">` di `layanan.html`

### Mengubah Warna Tema

Edit CSS variables di `style.css`:

```css
:root {
  --blue: #0284c7; /* Ganti warna primer */
  --accent: #f59e0b; /* Ganti warna aksen/darurat */
  --slate: #0f172a; /* Ganti warna gelap */
}
```

Semua komponen otomatis mengikuti.

---

## 🎯 Roadmap (Opsional)

Fitur yang bisa ditambahkan di iterasi berikutnya:

- [ ] Integrasi backend (submit form ke API / Google Sheets)
- [ ] Peta interaktif (Leaflet/Google Maps embed) di `lokasi.html`
- [ ] Login member & riwayat servis
- [ ] Sistem pembayaran online (Midtrans/Xendit)
- [ ] Notifikasi WhatsApp otomatis via Twilio/Fonnte
- [ ] Multi-bahasa (i18n) — ID/EN
- [ ] PWA — service worker & offline mode
- [ ] Dark mode toggle

---

## 📝 Lisensi

Proyek ini dibuat untuk keperluan **demo & pembelajaran**. Bebas digunakan, dimodifikasi, dan didistribusikan.

> Gambar hero menggunakan foto dari [Unsplash](https://unsplash.com) — pastikan mematuhi lisensi Unsplash jika digunakan secara komersial.

---

## 🙋 Kontak & Dukungan

Untuk pertanyaan teknis atau permintaan kustomisasi, hubungi tim development.

**AutoServis** — _Servis Kendaraan Tanpa Antre & Transparan_ 🚗💨

---

<div align="center">

**Dibangun dengan ❤️ menggunakan HTML5, CSS3 & Vanilla JavaScript**

_Tanpa framework. Tanpa dependency. Tanpa kompromi._

</div>
