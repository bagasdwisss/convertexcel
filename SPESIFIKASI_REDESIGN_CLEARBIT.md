# 🎨 SPESIFIKASI REDESIGN UI/UX: MERGEXLSX (KANTAH PRO) — GAYA CLEARBIT

Dokumen ini merupakan cetak biru (*blueprint*) penyesuaian bahasa visual **Clearbit Website Design** (*Modern Clean Data SaaS*) ke dalam sistem **MergeXlsx (Kantah Pro)**. Seluruh penyesuaian dirancang untuk menggantikan gaya lama (*Soft Neo-Brutalism*) sambil **mempertahankan 100% arsitektur React + Vite + TypeScript, alur pemrosesan *client-side*, pengurutan prioritas KW, deteksi duplikat non-destruktif, serta fitur ekspor Excel & PDF**.

---

## 1. Filosofi Transformasi Desain (Before vs. After)

Gaya *Soft Neo-Brutalism* menonjol dan ekspresif, tetapi untuk pekerjaan operasional pertanahan yang padat angka (`Nomor_Hak`, `Surat_Ukur`, `NIB`, `Luas`) dan memakan waktu lama, antarmuka bergaya **Clearbit** menawarkan **ketenangan visual (*low cognitive load*)**, **otoritas institusional**, dan **kejelasan data (*data clarity*)**.

| Aspek Desain | Desain Lama (Soft Neo-Brutalism) | Desain Baru (Clearbit Aurora Data SaaS) | Manfaat bagi Pengguna Kantah |
| :--- | :--- | :--- | :--- |
| **Suasana Visual** | Playful, kontras ekstrem, garis tepi tebal (`2px solid #111`). | Bersih, presisi, profesional, modern (*enterprise-grade*). | Mata tidak cepat lelah saat memeriksa ratusan baris data sertipikat. |
| **Kanvas & Latar** | *Split-Tone* ekstrem: Sidebar `#121212` + Kanvas krem `#F6F5F0`. | *High-Key Neutral*: Latar putih bersih `#FFFFFF` / `#F8FAFC` dengan aksen *Aurora Mesh Gradient* ungu-biru lembut. | Menciptakan kesan ruang kerja lega, rapi, dan fokus pada tabel data. |
| **Kedalaman (Elevation)** | Bayangan keras tanpa blur (`4px 4px 0px #111111`). | Bayangan lembut menyebar (*soft ambient shadow*) + border tipis `1px solid #E2E8F0`. | Hierarki elemen tetap jelas tanpa kesan "kotak berat" yang ramai. |
| **Aksen & Tombol** | Butter Yellow `#FEF08A`, Matcha, Baby Blue, Soft Pink. | **Primary Blue `#3B5BFF`** (tombol utama dengan *colored shadow*), **Deep Navy `#1E2340`** (teks utama), dan **Brand Purple `#5B32D6`** (aksen data). | Aksi utama (*Unduh Excel*) dan aksi sekunder (*Unduh PDF*) memiliki hierarki yang tegas dan elegan. |
| **Motif Visual** | Lencana kapsul hitam pekat huruf kapital. | *Dot Matrix / Node Network* halus + *Pill Chips* dengan titik indikator warna (seperti *Target Audience* di kartu Clearbit). | Menguatkan identitas sistem sebagai alat konsolidasi & validasi data presisi. |

---

## 2. Arsitektur Tata Letak & Dua Mode Tampilan

Agar pengalaman pengguna sekuat *hero section* Clearbit saat pertama membuka aplikasi sekaligus tetap fungsional saat mengolah ratusan baris Excel, tata letak dibagi menjadi **dua fase visual adaptif**:

### A. Fase 1: Empty State (Gaya *Split Hero* Clearbit)
Saat belum ada berkas Excel yang diunggah (`files.length === 0`), area kanvas utama menampilkan *hero workspace* bergaya Clearbit:
* **Kolom Kiri (~48%) — Narasi & Kepercayaan:**
  * *Pill Badge* kecil di atas headline: `100% Client-Side • Data Aman di Browser`.
  * **Headline (3 baris padat, Deep Navy `#1E2340`):** *"Konsolidasi data pertanahan secara presisi."*
  * **Subheadline:** "**MergeXlsx** menggabungkan berkas hak atas tanah, mengurutkan prioritas KW otomatis, dan mendeteksi sertipikat ganda tanpa mengirim data ke server." (Kata **MergeXlsx** dicetak tebal sebagai *brand anchor* layaknya Clearbit).
  * **Micro Trust Bar di Bawah:** Menampilkan 3 indikator fitur inti monokrom (*Auto-Sort KW 4–3*, *Deteksi Duplikat Non-Destruktif*, *Ekspor XLSX & PDF A4*).
* **Kolom Kanan (~52%) — Floating Dropzone di Atas Aurora Glow:**
  * Komponen `DropzoneCard` mengambang sebagai kartu putih bersih di atas gradasi aura ungu-biru (`#9B8CFF` $\to$ `#85D4FF`) dan kisi *dot matrix* tipis di sisi transisinya.

### B. Fase 2: Active Workspace (Saat Berkas Terunggah)
Begitu berkas `.xlsx` / `.xls` masuk, antarmuka bertransisi mulus ke ruang kerja data:
* **Sticky Control Sidebar (Kiri, Lebar `280px`–`300px`):** Tetap terkunci (`lg:sticky lg:top-0 lg:h-screen`) sesuai spesifikasi `DOKUMENTASI_SISTEM.md` agar input nama file dan tombol unduh tidak tergulir hilang saat meninjau ratusan baris tabel, namun warnanya diubah menjadi **Light Surface (`#FFFFFF`)** dengan garis pemisah halus `#E2E8F0`.
* **Main Data Canvas (Kanan):** Berlatar `#F8FAFC` dengan *aurora ambient glow* sangat tipis (opasitas $\le 15\%$) hanya di sudut kanan atas agar **tidak pernah mengganggu rasio kontras teks maupun tabel data** (menerapkan standar aksesibilitas WCAG AA).

---

## 3. Sistem Warna & Pemetaan Token (Color System)

Sistem warna ini langsung menggantikan palet Neo-Brutalism pada `tailwind.config.js` dengan tetap menjaga keterbacaan standar WCAG AA (rasio kontras teks $\ge 4.5:1$):

| Token Baru | Kode Hex / RGBA | Menggantikan (Lama) | Penggunaan Spesifik di MergeXlsx |
| :--- | :--- | :--- | :--- |
| `surface-base` | `#FFFFFF` | `#121212` (Sidebar) | Kartu utama, Sidebar, modal/panel, latar tabel. |
| `surface-canvas` | `#F8FAFC` | `#F6F5F0` (Off-White) | Latar kanvas kerja utama & *zebra row* tabel. |
| `border-subtle` | `#E2E8F0` | `#111111` (`2px`) | Garis tepi kartu, *divider* sidebar, garis sel tabel (`1px`). |
| `ink-primary` | `#1E2340` | `#111111` | Judul aplikasi, *headline*, angka metrik, teks sel utama. |
| `ink-secondary` | `#525B76` | `#52525B` | Deskripsi, label input, header kolom tabel, ukuran file. |
| `brand-blue` | `#3B5BFF` | `#FEF08A` (Yellow CTA) | Tombol primer **Download Excel (.xlsx)**, fokus input, tab aktif. |
| `brand-blue-hover` | `#2E4AE6` | — | Status *hover* tombol primer. |
| `brand-purple` | `#5B32D6` | `#FBCFE8` (Soft Pink) | Aksen brand **MergeXlsx**, indikator kolom tambahan, *progress accent*. |
| `aurora-violet` | `rgba(138, 123, 255, 0.28)` | — | Lapisan *mesh gradient* dekoratif di area *Dropzone* / *Header*. |
| `aurora-cyan` | `rgba(114, 209, 255, 0.24)` | — | Pasangan gradasi aura sisi kanan bawah. |
| `status-safe-bg` / `text` | `#ECFDF5` / `#047857` | `#BBF7D0` (Matcha) | Lencana status *100% Client-Side* & konfirmasi data bersih. |
| `status-warn-bg` / `text` | `#FFFBEB` / `#B45309` | Banner Kuning Brutal | Latar `DuplicateAlertCard` non-destruktif. |
| `status-danger-bg` / `text` | `#FEF2F2` / `#DC2626` | Lencana Merah Brutal | Lencana `DUPLIKAT` pada baris tabel & tombol hapus berkas. |

---

## 4. Sistem Tipografi & Penyelarasan Data Angka

Aplikasi Anda sudah memuat font **Plus Jakarta Sans** di `index.html`—jenis huruf geometris yang **sangat cocok** dengan karakter tipografi Clearbit. Penyesuaian difokuskan pada skala, spasi, dan keterbacaan angka:

1. **Hierarki Tipografi:**
   * **Hero / Page Title:** `Plus Jakarta Sans`, `font-extrabold`, `tracking-[-0.03em]`, `leading-[1.08]`, warna `#1E2340`.
   * **Card Title / Section Header:** `text-sm` hingga `text-base`, `font-semibold`, `tracking-[-0.01em]`, warna `#1E2340`.
   * **Table Header (`th`):** `text-[11px]`, `font-semibold`, `uppercase`, `tracking-[0.06em]`, warna `#525B76`.
   * **Konsistensi Kapitalisasi (*Sentence Case*):** Belajar dari evaluasi kritis desain Clearbit, seluruh tombol di MergeXlsx wajib konsisten menggunakan **Sentence case** (contoh: `Unduh Excel (.xlsx)`, `Unduh PDF (.pdf)`, `Atur semua kolom`, `Lihat rincian duplikat`).
2. **Tabular Figures untuk Data Pertanahan (Krusial):**
   * Terapkan kelas Tailwind `tabular-nums` pada seluruh sel data angka (`Nomor_Hak`, `Surat_Ukur`, `NIB`, `Luas`, `Luas_Peta`, `KW`, dan angka pada `StatsBento`). Ini memastikan setiap digit memiliki lebar seragam sehingga kolom angka sejajar vertikal secara presisi saat dipindai mata petugas.

---

## 5. Rincian Adaptasi per Komponen (`src/components/*`)

Berikut adalah panduan transformasi mendalam untuk setiap komponen yang tercantum pada struktur proyek `GABUNGEXCEL`:

### 5.1. `Sidebar.tsx` — Clean Sticky Control Panel
* **Transformasi Utama:** Mengubah `#121212` menjadi latar putih bersih `#FFFFFF` dengan `border-r border-[#E2E8F0]`.
* **Sticky Header Brand:**
  * Tetap mempertahankan konfigurasi `sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80`.
  * Logo ikon kotak modular biru-ungu (senada dengan ikon Clearbit) + teks **MergeXlsx** berwarna `#1E2340` dengan sub-label `Kantah Pro` dalam *pill* ungu tipis (`bg-[#5B32D6]/10 text-[#5B32D6]`).
* **Indikator Privasi Lokal:** Kartu mini lembut (`bg-emerald-50/70 border border-emerald-200/60 rounded-xl`) dengan ikon gembok/perisai hijau dan teks *"100% Client-Side — Diproses lokal di browser"*.
* **Input Nama File Output:** Input dengan `border-[#CBD5E1] rounded-lg`, ekstensi `.xlsx` / `.pdf` ditampilkan sebagai *suffix badge* abu-abu halus di sisi kanan input, dengan *focus ring* biru `ring-2 ring-[#3B5BFF]/20 border-[#3B5BFF]`.
* **Hierarki Tombol Ekspor (Adaptasi Pola CTA Clearbit):**
  * **Primary CTA — `Unduh Excel (.xlsx)`:** Warna solid `#3B5BFF`, teks putih, sudut `rounded-lg`, dan *colored drop shadow* (`shadow-[0_8px_20px_-4px_rgba(59,91,255,0.4)]`) yang melayang saat *hover*.
  * **Secondary CTA — `Unduh PDF (.pdf)`:** Gaya *outlined/ghost* bersih (`bg-white border border-[#1E2340]/20 text-[#1E2340] hover:bg-slate-50 hover:border-[#1E2340]/40`), persis seperti tombol `Get started` di navbar Clearbit agar tidak bersaing visual dengan tombol Excel.

### 5.2. `DropzoneCard.tsx` — Floating Aurora Dropzone
* **Latar Dekoratif:** Membungkus kartu upload dengan wadah yang memiliki *aurora mesh gradient* halus di sudut kanan-bawah serta pola titik (*dot matrix*) SVG samar di latar belakang.
* **Area Dropzone:** Kartu putih (`bg-white/95 backdrop-blur-sm rounded-2xl border border-dashed border-[#3B5BFF]/40`) dengan *soft floating shadow* (`shadow-[0_20px_50px_-12px_rgba(30,35,64,0.10)]`).
* **Interaksi Drag-Over:** Saat berkas Excel diseret ke atas area ini, *border* berubah menjadi solid `#3B5BFF`, latar menyala biru sangat lembut (`bg-[#3B5BFF]/[0.03]`), dan ikon dokumen naik sedikit (`-translate-y-1`).
* **Mode Kompak (Saat File Sudah Ada):** Otomatis menyusut menjadi *horizontal drop bar* ringkas di bagian atas agar `DataPreviewTable` segera terlihat *above-the-fold*.

### 5.3. `StatsBento.tsx` — Enterprise Metric Cards
* Mengganti kartu Matcha/Baby Blue ber-border hitam menjadi kartu metrik putih bersih (`bg-white rounded-xl border border-slate-200/80 shadow-sm`) bergaya *dashboard* `"Company Co."` pada Clearbit:
  * **Kartu 1 (Total Berkas Excel):** Ikon file berlatar lembut `bg-[#3B5BFF]/10 text-[#3B5BFF]`, angka besar `tabular-nums` berwarna `#1E2340`, disertai teks kecil kapasitas total berkas.
  * **Kartu 2 (Total Baris Data Bersih):** Ikon tabel berlatar `bg-[#5B32D6]/10 text-[#5B32D6]`, angka besar, disertai *mini-bar* distribusi kualitas data (menampilkan proporsi jumlah baris berdasarkan prioritas $\text{KW } 4 \to 5 \to 6 \to 1 \to 2 \to 3$).
  * **Kartu 3 (Opsional — Status Validasi):** Ringkasan instan jumlah kolom aktif (mis. `7 / 13 Kolom`) dan status duplikat (`0 Duplikat` hijau atau `N Duplikat` amber).

### 5.4. `UploadedFilesList.tsx` — Clean Activity List
* Terinspirasi dari daftar `Recent Activity` pada ilustrasi kartu UI Clearbit.
* Setiap berkas ditampilkan sebagai baris ramping dalam kartu putih dengan pemisah tipis (`divide-y divide-slate-100`):
  * Kiri: Ikon hijau-biru `.xlsx`, nama berkas `font-medium text-[#1E2340]`, dan jumlah baris yang terbaca (`142 baris`).
  * Kanan: Ukuran berkas dalam `tabular-nums` (`48 KB`) dan tombol hapus ikon `Trash2` yang baru berubah menjadi merah (`hover:bg-red-50 hover:text-red-600`) saat diarahkan kursor untuk mencegah klik tidak sengaja.

### 5.5. `ColumnToggleCard.tsx` — Clearbit-Style Target Chips (13 Kolom)
* Mempertahankan sepenuhnya fitur **Collapsible Toolbar** (1 baris ringkas saat ditutup) dan **Preset 1 Klik**:
  * **Header Bar (Saat Ditutup):** Menampilkan ringkasan `Kolom aktif: 7 dari 13`, tombol preset bergaya *segmented pill* (`Standar Kantah (7)` | `Semua (13)` | `Kosongkan`), serta tombol toggle `Atur semua kolom ▾`.
  * **Grid 13 Kolom (Saat Dibuka):** Mengadopsi komponen **`Target Audience Chips`** dari kartu UI Clearbit!
    * Setiap kolom ditampilkan sebagai *interactive pill/chip* dengan **titik indikator warna (*status dot*)**:
      * Titik **Biru (`#3B5BFF`)** untuk 7 Kolom Inti (`Nomor_Hak`, `Surat_Ukur`, `NIB`, `Luas`, `Produk`, `KW`, `Tipe_Hak`).
      * Titik **Ungu (`#5B32D6`)** untuk 6 Kolom Tambahan (`Luas_Peta`, `Validator_Tekstual`, `Validator_Peta`, `Blokir_Internal`, `Pemilik_Pertama`, `Pemilik_Akhir`).
    * Chip yang aktif memiliki latar `bg-[#3B5BFF]/[0.07] border-[#3B5BFF]/40 text-[#1E2340] font-medium`, sedangkan yang nonaktif tampil netral `bg-slate-50 border-slate-200 text-slate-500`.

### 5.6. `DuplicateAlertCard.tsx` — Non-Destructive Precision Alert
* Mengganti banner kuning Neo-Brutalism yang mencolok keras menjadi **Soft Amber Precision Banner**:
  * Latar `#FFFBEB` dengan garis tepi `1px solid #FDE68A` dan **garis aksen kiri tebal `4px solid #F59E0B`** (memberi sinyal peringatan jelas tanpa merusak keharmonisan warna).
  * Pesan jelas: *"Ditemukan X data terindikasi duplikat berdasarkan kunci `Nomor_Hak + Surat_Ukur + NIB`. Tidak ada baris yang dihapus otomatis."*
  * Tombol `Lihat rincian duplikat` membuka panel *expandable* berisi tabel mini berkontras bersih yang menampilkan kombinasi kunci duplikat, frekuensi kemunculan (`2x`), dan tautan/penanda nomor baris.

### 5.7. `DataPreviewTable.tsx` — High-Clarity Data Table
* **Toolbar Tabel:** Kolom pencarian instan bergaya minimalis di kiri + indikator pengurutan aktif di kanan berupa *subtle badge*: `Urutan Otomatis: KW 4 → 5 → 6 → 1 → 2 → 3`.
* **Header & Baris Tabel:**
  * `thead`: Latar `#F8FAFC`, teks `#525B76` `uppercase text-[11px] font-semibold`, *sticky* di atas saat tabel digulir.
  * `tbody`: Latar `#FFFFFF` dengan *hover row* biru sangat tipis (`hover:bg-[#3B5BFF]/[0.03]`).
* **Visualisasi Kolom `KW` & Satuan $m^2$:**
  * Nilai `KW` ditampilkan dalam *micro-badge* berkode warna terukur agar petugas langsung melihat kelompok prioritasnya:
    * `KW 4`, `KW 5`, `KW 6` (Prioritas Awal): Lencana bernuansa ungu-biru lembut (`bg-[#5B32D6]/10 text-[#5B32D6]`).
    * `KW 1`, `KW 2`, `KW 3` (Prioritas Lanjutan): Lencana bernuansa biru-slate lembut (`bg-slate-100 text-[#1E2340]`).
  * Kolom `Luas` & `Luas_Peta` rata kanan (`text-right tabular-nums`) agar satuan luas ($m^2$) mudah dibandingkan.
* **Penanda Baris Duplikat:**
  * Baris yang terdeteksi duplikat diberi warna latar merah tipis (`bg-red-50/40`) dan *pill* kecil **`DUPLIKAT`** (`bg-red-100 text-red-700 text-[10px] font-semibold px-2 py-0.5 rounded-full`) tepat di samping nomor urut baris.
* **Paginasi:** Tombol navigasi halaman bersih dengan informasi `"Menampilkan 1–50 dari 1.240 baris"`.

---

## 6. Penyelarasan Output Dokumen PDF (`src/utils/excelMerger.ts`)

Agar identitas visual antara aplikasi web dan dokumen cetak tetap menyatu (*brand consistency*), beberapa parameter pada `jspdf-autotable` disarankan untuk diperbarui:

* **Header Tabel PDF (`headStyles.fillColor`):** Ubah dari hitam pekat `#111111` (`[17, 17, 17]`) menjadi **Deep Navy Clearbit `#1E2340` (`[30, 35, 64]`)**.
* **Zebra Row (`alternateRowStyles.fillColor`):** Ubah dari `#F8F8F6` menjadi **Cool Slate `#F8FAFC` (`[248, 250, 252]`)**.
* **Garis Pembatas Sel (`lineColor`):** Gunakan abu-abu halus `#E2E8F0` (`[226, 232, 240]`) dengan ketebalan `0.2` agar hasil cetak A4 Landscape terlihat seperti laporan *enterprise* modern.
* **Aksen Garis Judul:** Tambahkan garis tipis berwarna `#3B5BFF` (`[59, 91, 255]`) sepanjang lebar halaman di bawah judul dokumen dan *timestamp* cetak.

---

## 7. Konfigurasi Kode Siap Pakai (Tailwind & CSS)

Berikut konfigurasi yang dapat langsung diterapkan ke repositori `bagasdwisss/convertexcel`:

### A. Pembaruan `tailwind.config.js`

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          navy: "#1E2340",
          slate: "#525B76",
          blue: "#3B5BFF",
          blueHover: "#2E4AE6",
          purple: "#5B32D6",
          canvas: "#F8FAFC",
          border: "#E2E8F0",
        },
      },
      boxShadow: {
        "cta-blue": "0 8px 20px -4px rgba(59, 91, 255, 0.42)",
        "cta-blue-hover": "0 12px 24px -4px rgba(59, 91, 255, 0.52)",
        "floating-card": "0 20px 50px -12px rgba(30, 35, 64, 0.10)",
        "subtle-card": "0 1px 3px rgba(30, 35, 64, 0.05), 0 1px 2px rgba(30, 35, 64, 0.03)",
      },
      borderRadius: {
        card: "14px",
      },
    },
  },
  plugins: [],
};
```

### B. Utilitas Aurora & Dot Matrix pada `src/index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-brand-canvas text-brand-navy antialiased selection:bg-brand-blue/15 selection:text-brand-blue;
  }
}

@layer utilities {
  /* Latar Aurora Mesh Gradient khas Clearbit (versi halus untuk workspace) */
  .bg-aurora-hero {
    background-image:
      radial-gradient(at 78% 35%, rgba(138, 123, 255, 0.28) 0px, transparent 55%),
      radial-gradient(at 92% 80%, rgba(114, 209, 255, 0.24) 0px, transparent 50%),
      radial-gradient(at 55% 65%, rgba(91, 50, 214, 0.12) 0px, transparent 48%);
  }

  /* Pola Dot Matrix / Data Network halus */
  .bg-dot-matrix {
    background-image: radial-gradient(rgba(91, 50, 214, 0.18) 1.25px, transparent 1.25px);
    background-size: 20px 20px;
  }

  /* Kartu Clean Enterprise pengganti gaya brutalist */
  .card-clearbit {
    @apply bg-white border border-brand-border rounded-card shadow-subtle-card transition-all duration-200;
  }

  /* Tombol CTA Primer dengan Colored Shadow */
  .btn-primary-clearbit {
    @apply inline-flex items-center justify-center gap-2 rounded-lg bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white shadow-cta-blue transition-all duration-200 hover:bg-brand-blueHover hover:shadow-cta-blue-hover hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none;
  }

  /* Tombol Sekunder Outlined (Gaya Navbar Clearbit) */
  .btn-secondary-clearbit {
    @apply inline-flex items-center justify-center gap-2 rounded-lg bg-white border border-brand-navy/20 px-4 py-2.5 text-sm font-semibold text-brand-navy transition-all duration-200 hover:bg-slate-50 hover:border-brand-navy/40 disabled:opacity-50 disabled:pointer-events-none;
  }
}
```

---

## 8. Peta Jalan Migrasi (Zero-Regression Checklist)

Untuk memastikan pembaruan visual berjalan mulus tanpa menyentuh atau merusak stabilitas *data pipeline*:

1. **Tahap 1 — Fondasi Tema:** Perbarui `tailwind.config.js` dan `src/index.css` (hapus kelas bayangan solid `4px 4px 0px #111` setelah semua komponen bermigrasi).
2. **Tahap 2 — Shell & Sidebar:** Perbarui `App.tsx` dan `Sidebar.tsx` ke latar putih bersih dengan tetap mempertahankan `lg:sticky lg:top-0` dan *sticky brand header*.
3. **Tahap 3 — Empty State & Dropzone:** Terapkan tata letak *Split Hero* dengan `.bg-aurora-hero` dan `.bg-dot-matrix` pada `DropzoneCard.tsx`.
4. **Tahap 4 — Panel Kontrol Data:** Migrasi `StatsBento.tsx`, `UploadedFilesList.tsx`, dan `ColumnToggleCard.tsx` (ubah cekbox menjadi *Target Chips* dengan titik indikator biru/ungu).
5. **Tahap 5 — Validasi & Tabel:** Migrasi `DuplicateAlertCard.tsx` dan `DataPreviewTable.tsx` (pastikan `tabular-nums`, lencana prioritas KW, dan lencana `DUPLIKAT` tetap akurat).
6. **Tahap 6 — Keselarasan PDF & Selebrasi:** Sesuaikan warna header PDF di `src/utils/excelMerger.ts` menjadi Deep Navy `#1E2340`, dan ubah palet warna `canvas-confetti` menjadi `['#3B5BFF', '#5B32D6', '#85D4FF', '#1E2340']` agar konsisten dengan merek baru.
7. **Verifikasi Akhir:** Uji penggabungan beberapa berkas Excel BPN untuk memastikan urutan prioritas $\text{KW } 4 \to 5 \to 6 \to 1 \to 2 \to 3$, toggle 13 kolom, deteksi duplikat `Nomor_Hak + Surat_Ukur + NIB`, serta unduhan `.xlsx` dan `.pdf` tetap bekerja 100% normal.
