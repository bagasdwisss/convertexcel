# 📑 DOKUMENTASI SISTEM & ARSITEKTUR: MERGEXLSX (KANTAH)

Dokumentasi lengkap mengenai arsitektur sistem, struktur modul, alur data (*data pipeline*), logika bisnis pertanahan, dan fitur-fitur yang terdapat pada aplikasi web **MergeXlsx**.

---

## 📌 1. Ringkasan Sistem (Executive Summary)

* **Nama Aplikasi**: MergeXlsx (Kantah)
* **Repositori GitHub**: [https://github.com/bagasdwisss/convertexcel](https://github.com/bagasdwisss/convertexcel)
* **Tujuan Utama**: Menggabungkan banyak berkas Excel data hak atas tanah kantor pertanahan (BPN) menjadi satu dokumen konsolidasi yang bersih, terstruktur, tervalidasi, serta dapat diekspor ke format **Excel (.xlsx)** dan **PDF (.pdf)**.
* **Keamanan & Privasi**: **100% Client-Side**. Seluruh pembacaan, penyaringan, dan pengolahan berkas dilakukan langsung di dalam browser pengguna (peramban) menggunakan Web API dan JavaScript engine. Tidak ada data sertipikat atau nama pemilik yang diunggah ke server pihak ketiga.

---

## 🏛️ 2. Arsitektur Teknis (Tech Stack & Foundation)

| Komponen | Teknologi | Keterangan & Alasan Penggunaan |
| :--- | :--- | :--- |
| **Framework Utama** | **React 18** + **Vite 6** | Memastikan kompilasi kilat (*Instant HMR*), ukuran bundle produksi sangat kecil, dan performa reaktif tinggi. |
| **Bahasa Pemrograman** | **TypeScript 5** | Menjamin *type-safety*, integritas tipe data sel, pencegahan *runtime error*, dan kemudahan pemeliharaan kode. |
| **Styling & Desain** | **Tailwind CSS 3** | Implementasi gaya **Soft Neo-Brutalism (Playful Neubrutalism)**, tata letak **Bento Grid**, dan skema warna **Split-Tone**. |
| **Mesin Excel** | **SheetJS (`xlsx`)** | Membaca berkas `.xlsx`, `.xls`, `.csv` dalam bentuk *ArrayBuffer*, ekstraksi AOA (*Array of Arrays*), dan ekspor workbook dengan *autofilter* & *autofit column widths*. |
| **Mesin PDF** | **`jsPDF`** + **`jspdf-autotable`** | Membuat laporan tabular resmi A4 Landscape multi-halaman dengan penomoran halaman otomatis, judul dinamis, waktu cetak, dan skala teks adaptif. |
| **Efek Visual** | **`canvas-confetti`** | Memberikan animasi selebrasi visual (*confetti blast*) saat penggabungan berkas dan proses unduh berhasil. |
| **Ikon Antarmuka** | **`lucide-react`** | Koleksi ikon modern SVG beresolusi tinggi dengan ketebalan garis (*stroke*) yang seragam. |
| **Platform Hosting** | **Vercel** | Dikonfigurasi dengan `vercel.json` untuk *zero-config edge deployment* langsung tersambung ke repositori GitHub. |

---

## 🎨 3. Desain Visual: Modern Clean Data SaaS (Clearbit Style) & Bento Grid

Aplikasi mengusung estetika antarmuka **Clearbit Modern Data SaaS**: tenang, presisi, profesional, dan ergonomis untuk penggunaan operasional jangka panjang:
1. **High-Key Neutral Canvas**:
   - **Light Surface Sidebar (`#FFFFFF`)**: Bilah samping terang di sisi kiri dengan pemisah halus `border-r border-[#E2E8F0]` dan panel identitas tetap terkunci (*sticky*).
   - **Canvas (`#F8FAFC`)**: Kanvas utama bernuansa sejuk dengan aksen lembut *Aurora Mesh Gradient* ungu-biru dan kisi *Dot Matrix* halus.
2. **Karakteristik Kartu & Tombol**:
   - Sudut membulat modern: `rounded-card` (`14px`) / `rounded-xl`.
   - Garis tepi presisi tipis: `border: 1px solid #E2E8F0`.
   - Bayangan lembut menyebar (*ambient soft shadow*): `shadow-subtle-card` dan `shadow-floating-card`.
3. **Palet Warna Utama**:
   - 🔵 **Primary Blue (`#3B5BFF`)**: Tombol primer **Unduh Excel (.xlsx)** dengan *colored glow shadow* (`shadow-cta-blue`).
   - 🌌 **Deep Navy (`#1E2340`)**: Tipografi judul utama, label tebal, dan teks tabel.
   - 💜 **Brand Purple (`#5B32D6`)**: Aksen merek, indikator kolom tambahan, dan penanda prioritas KW.
   - 🌫️ **Slate (`#525B76`)**: Deskripsi sekunder, header tabel, dan metadata berkas.
   - 🌿 **Safe Emerald (`#ECFDF5` / `#047857`)**: Lencana keamanan data 100% Client-Side.
4. **Target Audience Chips (Status Dots)**:
   - Pengaturan 13 kolom menggunakan komponen *interactive chip* dengan titik indikator warna: Titik **Biru (`#3B5BFF`)** untuk 7 Kolom Inti dan Titik **Ungu (`#5B32D6`)** untuk 6 Kolom Tambahan/Pemilik.
5. **Tipografi & Tabular Figures**:
   - Font geometris sans-serif *Plus Jakarta Sans* dengan kelas `tabular-nums` pada seluruh kolom data angka (`Nomor_Hak`, `Surat_Ukur`, `NIB`, `Luas`, `KW`) agar seluruh digit angka sejajar vertikal saat dipindai mata.
6. **Ikon Browser (Favicon SVG)**:
   - Tersemat ikon SVG resolusi tinggi (`public/favicon.svg`) berdesain *squircle gradient* biru-ungu dengan visualisasi 3 lapisan konsolidasi data persil tanah BPN.

---

## 🗂️ 4. Struktur Direktori Proyek

```text
GABUNGEXCEL/
├── .gitignore                         # Aturan pengabaian file Git
├── index.html                         # HTML Entry point dengan Favicon SVG & Plus Jakarta Sans
├── package.json                       # Daftar dependensi dan scripts proyek
├── postcss.config.js                  # Konfigurasi PostCSS untuk Tailwind
├── tailwind.config.js                 # Konfigurasi tema warna Clearbit (brand-navy, blue, purple, dll)
├── tsconfig.json                      # Konfigurasi compiler TypeScript
├── tsconfig.node.json                 # Konfigurasi TypeScript untuk toolchain Vite
├── vercel.json                        # Konfigurasi rewrite routing untuk Vercel
├── vite.config.ts                     # Konfigurasi build Vite React
├── README.md                          # Panduan proyek umum
├── DOKUMENTASI_SISTEM.md              # Dokumentasi teknis & arsitektur lengkap
├── SPESIFIKASI_REDESIGN_CLEARBIT.md   # Cetak biru spesifikasi desain Clearbit SaaS
├── public/
│   └── favicon.svg                    # Ikon browser SVG arsitektur konsolidasi data Kantah
└── src/
    ├── App.tsx                        # Komponen utama & orchestrator dua fase (Empty State & Active)
    ├── index.css                      # Style global, Aurora Mesh Gradient, Dot Matrix & utilities
    ├── main.tsx                       # Mount React DOM ke elemen #root
    ├── components/
    │   ├── ColumnToggleCard.tsx       # Target Audience Chips 13 kolom dengan collapsible toolbar
    │   ├── DataPreviewTable.tsx       # Tabel pratinjau data bersih dengan pencarian, paginasi & lencana KW
    │   ├── DropzoneCard.tsx           # Floating Aurora Dropzone (Hero) & compact drop bar
    │   ├── DuplicateAlertCard.tsx     # Soft Amber Precision Banner peringatan non-destruktif
    │   ├── Sidebar.tsx                # Clean Sticky Control Panel dengan tombol ekspor & input nama
    │   ├── StatsBento.tsx             # Enterprise Metric Cards (Total Berkas, Baris, Aturan KW)
    │   └── UploadedFilesList.tsx      # Daftar aktivitas berkas terunggah dengan tombol hapus halus
    └── utils/
        └── excelMerger.ts             # Mesin inti Excel, sorting prioritas KW, deteksi duplikat, dan PDF
```

---

## 🔄 5. Alur Data Sistem (Data Processing Pipeline)

```mermaid
flowchart TD
    A["File Excel Masuk (.xlsx / .xls)"] --> B["Dropzone / File Picker"]
    B --> C["parseExcelFile() via SheetJS"]
    C --> D["Ekstraksi Header & Seluruh Baris Raw (allRows)"]
    D --> E["ParsedFileResult State"]
    
    E --> F["mergeParsedFiles(files, columnVisibility)"]
    G["Panel Cekbox Dinamis (13 Kolom)"] -->|Ubah Cekbox| F
    
    F --> H["Penyaringan Kolom Berdasarkan Cekbox"]
    H --> I["Pengurutan Prioritas KW (4 ➔ 5 ➔ 6 ➔ 1 ➔ 2 ➔ 3)"]
    I --> J["Konsolidasi Master Headers & Merged Rows"]
    
    J --> K["detectDuplicates() Kunci: Nomor_Hak + SU + NIB"]
    K -->|Ada Duplikat| L["DuplicateAlertCard (Banner Kuning)"]
    K -->|Tandai Baris| M["DataPreviewTable (Live Preview)"]
    
    J --> N["Download Excel (.xlsx)"]
    J --> O["Download PDF Landscape (.pdf)"]
```

---

## ⚙️ 6. Rincian Fitur & Logika Bisnis (Business Logic)

### 6.1. Sistem Pengaturan Kolom Dinamis (13 Kolom)
Sistem mendukung penuh seluruh **13 kolom data** yang umum terdapat pada berkas Kantor Pertanahan:

| No | Nama Kolom | Kategori | Status Baku (Default) | Keterangan |
| :---: | :--- | :---: | :---: | :--- |
| 1 | `Nomor_Hak` | Inti | **Aktif (Checked)** | Nomor identitas hak atas tanah |
| 2 | `Surat_Ukur` | Inti | **Aktif (Checked)** | Nomor & tahun surat ukur |
| 3 | `NIB` | Inti | **Aktif (Checked)** | Nomor Identifikasi Bidang tanah |
| 4 | `Luas` | Inti | **Aktif (Checked)** | Luas bidang tanah dalam satuan $m^2$ |
| 5 | `Produk` | Inti | **Aktif (Checked)** | Jenis kegiatan (PTSL, Rutin, Redistribusi, dll) |
| 6 | `Luas_Peta` | Tambahan | Nonaktif (Unchecked) | Luasan spasial hasil pemetaan |
| 7 | `Validator_Tekstual` | Tambahan | Nonaktif (Unchecked) | Akun petugas validator data tekstual |
| 8 | `Validator_Peta` | Tambahan | Nonaktif (Unchecked) | Akun petugas validator data spasial |
| 9 | `Blokir_Internal` | Tambahan | Nonaktif (Unchecked) | Catatan status blokir internal kantor |
| 10 | `KW` | Inti | **Aktif (Checked)** | Kualitas Data Pertanahan (1 s/d 6) |
| 11 | `Pemilik_Pertama` | Tambahan | Nonaktif (Unchecked) | Nama pemegang hak pertama kali |
| 12 | `Pemilik_Akhir` | Tambahan | Nonaktif (Unchecked) | Nama pemegang hak terakhir / saat ini |
| 13 | `Tipe_Hak` | Inti | **Aktif (Checked)** | Jenis hak (Hak Milik, HGB, Hak Pakai, dll) |

* **Fitur Sembunyikan/Tampilkan (*Collapsible Toolbar*)**:  
  Panel cekbox dirancang ringkas (1 baris saat ditutup) dan dilengkapi tombol `ATUR SEMUA KOLOM (CEKBOX) ▾` serta `SEMBUNYIKAN PILIHAN KOLOM ▴` agar antarmuka tidak menumpuk (*uncluttered*).
* **Preset Sekali Klik**:
  - Tombol **`STANDAR KANTAH (7 KOLOM)`**: Mengaktifkan 7 kolom utama saja.
  - Tombol **`CENTANG SEMUA (13 KOLOM)`**: Mengaktifkan seluruh 13 kolom dalam 1 klik.
  - Tombol **`Kosongkan`**: Mereset centang pilihan kolom.

---

### 6.2. Logika Pengurutan Otomatis Berdasarkan KW
Sesuai arahan kerja pertanahan, baris hasil gabungan tidak ditumpuk acak, melainkan **wajib diurutkan berdasarkan kualitas data pertanahan (KW)** dengan bobot prioritas:

$$\text{Prioritas: } \mathbf{KW\ 4} \longrightarrow \mathbf{KW\ 5} \longrightarrow \mathbf{KW\ 6} \longrightarrow \mathbf{KW\ 1} \longrightarrow \mathbf{KW\ 2} \longrightarrow \mathbf{KW\ 3}$$

* **Aturan Loncat Otomatis**: Apabila berkas yang diunggah tidak memiliki data salah satu KW (contoh: tidak ada data KW 4), sistem secara cerdas langsung meloncat ke prioritas berikutnya (langsung mulai dari KW 5, dan seterusnya).
* **Kerapian Data**: Pengurutan ini berlaku secara konsisten pada **Live Preview Table**, hasil **Download Excel**, maupun cetakan dokumen **PDF**.

---

### 6.3. Deteksi Duplikat Non-Destruktif (Peringatan Saja)
Untuk mencegah kesalahan sertipikat ganda tanpa menghilangkan data penting:
* **Kriteria Duplikat**:
  Sistem mengevaluasi kecocokan identitas tunggal:
  $$\text{Kunci Identitas} = \text{Nomor\_Hak} + \text{Surat\_Ukur} + \text{NIB}$$
  Data hanya dianggap duplikat apabila **ketiga kolom tersebut sama persis** pada lebih dari satu baris (baris kosong atau tanda strip diabaikan).
* **Non-Destruktif**:
  Sistem **tidak menghapus baris duplikat**. Semua baris tetap dipertahankan utuh di berkas hasil gabungan.
* **Tampilan Peringatan**:
  - Banner peringatan warna kuning *Soft Neo-Brutalism* muncul otomatis jika ditemukan duplikat.
  - Tombol **`LIHAT RINCIAN DUPLIKAT`** yang dapat dibuka untuk melihat rincian Nomor Hak, Surat Ukur, NIB yang kembar, berapa kali muncul, serta pada nomor baris ke berapa saja data tersebut ditemukan.
  - Lencana penanda khusus berlabel **`DUPLIKAT`** berwarna merah di samping nomor baris pada tabel pratinjau.

---

### 6.4. Header Brand Sticky (Tidak Tergulir)
* Komponen **MERGEXLSX - Penggabung Excel & Pembersih Kolom** pada Dark Sidebar diatur dengan konfigurasi CSS:
  ```css
  sticky top-0 z-30 bg-sidebar border-b-2 border-zinc-800
  ```
* Didukung dengan Sidebar Desktop: `lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto`.
* **Efek**: Saat pengguna memeriksa ratusan baris data ke bawah pada tabel pratinjau, panel judul dan tombol download di bilah samping **tetap terkunci pada posisinya dan tidak ikut tergulir hilang**.

---

### 6.5. Ekspor Hasil Multi-Format & Sinkronisasi Baris 1:1 (Excel & PDF)
1. **Download Excel (.xlsx)**:
   - Dibuat menggunakan SheetJS dengan lembar kerja bernama `Data_Gabungan`.
   - Menggunakan kalkulasi lebar kolom otomatis (*auto-fit column width*) agar teks tidak terpotong (tidak muncul `###`).
   - Menyertakan fitur *AutoFilter* bawaan Excel pada baris judul kolom.
   - Nama berkas otomatis mengikuti nama yang diketik pada kolom input di sidebar (contoh: `Nama_File.xlsx`).
2. **Download PDF (.pdf) & Sinkronisasi Baris 1:1 dengan Preview**:
   - Menggunakan `jsPDF` dengan orientasi **A4 Landscape** agar dapat memuat 7 hingga 13 kolom dengan proporsi seimbang.
   - **Sinkronisasi Baris 1:1**: Jumlah baris per halaman pada cetakan PDF disinkronkan langsung dengan jumlah baris pada tabel pratinjau web (baku: **20 baris per halaman**, dapat diubah ke 15, 20, 25 baris).
   - **Kesesuaian Halaman**: Halaman 1 pada pratinjau web memuat persis baris yang sama dengan Halaman 1 pada dokumen PDF (misalnya Baris 1 s/d 20).
   - Tabel diformat dengan tema Clearbit Enterprise (*Deep Navy Header `#1E2340`*, zebra striped row `#F8FAFC`).
   - **Kalkulasi Lebar Kolom Proporsional**: Kolom dihitung otomatis berdasarkan bobot domain data pertanahan BPN (Nomor Hak ~48mm, Surat Ukur ~38mm, NIB ~28mm, Luas ~22mm rata kanan, Produk ~30mm, KW ~20mm rata tengah, dsb.) tepat mengisi 269mm area cetak A4 Landscape tanpa terpotong atau tumpang tindih.
   - **Pembersihan Kolom Hantu (*Ghost Column Filtering*)**: Kolom tanpa judul atau kolom kosong dari berkas Excel otomatis dibersihkan sehingga tidak muncul kolom kosong tanpa nama di tabel.
   - **Fit Utuh per Lembar (*Sheet-Fit Auto Scaling*)**: Menggunakan penskalaan vertikal adaptif dan pembatasan pemutusan halaman (`pageBreak: 'avoid'`) sehingga seluruh baris pada kelompok halaman tersebut (misalnya 20 baris) dijamin 100% muat utuh dan rapi di dalam satu lembar sebelum melanjutkan ke lembar berikutnya, tanpa ada baris tercecer atau halaman hampir kosong.
   - Penyesuaian ukuran huruf (*font scale*) dan padding sel otomatis berdasarkan kepadatan baris dan kolom.
   - Setiap halaman dilengkapi judul resmi, waktu cetak resmi (*timestamp*), rentang nomor baris pada halaman tersebut, serta penomoran halaman otomatis (*Halaman X dari Y*).

---

## 🚀 7. Panduan Menjalankan & Deploy

### Menjalankan Secara Lokal di Komputer
1. Buka terminal di folder proyek:
   ```bash
   cd "d:/Kantah Medan/Code/GABUNGEXCEL"
   ```
2. Jalankan perintah instalasi dependensi (jika belum):
   ```bash
   npm install
   ```
3. Jalankan server lokal:
   ```bash
   npm run dev
   ```
4. Buka tautan lokal di browser: `http://localhost:5173`.

### Menguji Build Produksi
```bash
npm run build
npm run preview
```

### Deploy ke Vercel
Proyek ini sudah terkonfigurasi dengan `vercel.json` dan tersambung ke repositori GitHub:
1. Buka [https://vercel.com/new](https://vercel.com/new).
2. Pilih repositori **`bagasdwisss/convertexcel`**.
3. Framework Preset akan otomatis terpilih **Vite**.
4. Klik tombol **Deploy**. Vercel akan otomatis melakukan build dan menerbitkan URL aktif dalam hitungan detik.

---

*Dokumentasi ini disusun sebagai acuan teknis pemeliharaan dan pengembangan lanjutan sistem MergeXlsx Kantor Pertanahan.*
