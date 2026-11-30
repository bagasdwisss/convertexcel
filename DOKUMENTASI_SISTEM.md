# 📑 DOKUMENTASI SISTEM & ARSITEKTUR: MERGEXLSX (KANTAH PRO)

Dokumentasi lengkap mengenai arsitektur sistem, struktur modul, alur data (*data pipeline*), logika bisnis pertanahan, dan fitur-fitur yang terdapat pada aplikasi web **MergeXlsx**.

---

## 📌 1. Ringkasan Sistem (Executive Summary)

* **Nama Aplikasi**: MergeXlsx (Kantah Pro)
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

## 🎨 3. Desain Visual: Soft Neo-Brutalism & Bento Grid

Aplikasi dirancang dengan estetika antarmuka khas yang kontras, ramah, dan tegas:
1. **Split-Tone Canvas**:
   - **Dark Sidebar (`#121212`)**: Bilah samping gelap di sisi kiri layar yang memuat identitas aplikasi, status privasi lokal, input penamaan berkas, dan tombol unduh utama.
   - **Warm Off-White Canvas (`#F6F5F0`)**: Kanvas utama berlatar krem hangat yang menampung kartu-kartu Bento Grid.
2. **Karakteristik Kartu & Tombol**:
   - Sudut membulat tegas: `rounded-2xl` (`1rem`).
   - Garis tepi pekat: `border: 2px solid #111111`.
   - Bayangan solid tanpa blur: `box-shadow: 4px 4px 0px #111111` (dengan efek tekan `2px 2px 0px` saat tombol aktif).
3. **Palet Warna Pastel Cerah**:
   - 🧈 **Butter Yellow (`#FEF08A`)**: Tombol aksi primer, aksen kartu aktif, dan dropzone.
   - 🍵 **Matcha Green (`#BBF7D0`)**: Kartu metrik total file dan lencana status aktif.
   - 🌊 **Baby Blue (`#BAE6FD`)**: Kartu metrik total baris dan filter opsi sekunder.
   - 🌸 **Soft Pink (`#FBCFE8`)**: Lencana khusus kolom pemilik dan tag opsional.
4. **Lencana Kapsul (Pill Badges)**:
   - Berwarna hitam pekat (`#111111`) dengan kontras teks putih huruf kapital tebal (*uppercase tracking-wider*).
5. **Tipografi**:
   - Menggunakan jenis huruf geometris sans-serif (*Plus Jakarta Sans* / *Inter*) dengan hierarki angka besar tebal.

---

## 🗂️ 4. Struktur Direktori Proyek

```text
GABUNGEXCEL/
├── .gitignore                     # Aturan pengabaian file Git
├── index.html                     # HTML Entry point dengan Google Fonts Plus Jakarta Sans
├── package.json                   # Daftar dependensi dan scripts proyek
├── postcss.config.js              # Konfigurasi PostCSS untuk Tailwind
├── tailwind.config.js             # Konfigurasi tema warna neobrutalism, font, dan shadow
├── tsconfig.json                  # Konfigurasi compiler TypeScript
├── tsconfig.node.json             # Konfigurasi TypeScript untuk toolchain Vite
├── vercel.json                    # Konfigurasi rewrite routing untuk Vercel
├── vite.config.ts                 # Konfigurasi build Vite React
├── README.md                      # Panduan proyek umum
├── DOKUMENTASI_SISTEM.md          # Dokumentasi teknis & arsitektur lengkap (berkas ini)
└── src/
    ├── App.tsx                    # Komponen utama & orchestrator state aplikasi
    ├── index.css                  # Style global Tailwind & utility class Neubrutalisme
    ├── main.tsx                   # Mount React DOM ke elemen #root
    ├── components/
    │   ├── ColumnToggleCard.tsx   # Panel cekbox dinamis 13 kolom dengan fitur sembunyikan/tampilkan
    │   ├── DataPreviewTable.tsx   # Tabel pratinjau live dengan pencarian, paginasi & lencana duplikat
    │   ├── DropzoneCard.tsx       # Area upload drag-and-drop file Excel (.xlsx / .xls)
    │   ├── DuplicateAlertCard.tsx # Banner peringatan non-destruktif dengan inspektur rincian duplikat
    │   ├── Sidebar.tsx            # Dark Sidebar sticky dengan input nama file & tombol ekspor
    │   ├── StatsBento.tsx         # Bento Grid metrik (Total File & Total Baris Data Bersih)
    │   └── UploadedFilesList.tsx  # Daftar berkas terunggah dengan kapasitas ukuran & tombol hapus
    └── utils/
        └── excelMerger.ts         # Mesin inti pengolahan Excel, sorting KW, deteksi duplikat, dan PDF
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

### 6.5. Ekspor Hasil Multi-Format (Excel & PDF)
1. **Download Excel (.xlsx)**:
   - Dibuat menggunakan SheetJS dengan lembar kerja bernama `Data_Gabungan`.
   - Menggunakan kalkulasi lebar kolom otomatis (*auto-fit column width*) agar teks tidak terpotong (tidak muncul `###`).
   - Menyertakan fitur *AutoFilter* bawaan Excel pada baris judul kolom.
   - Nama berkas otomatis mengikuti nama yang diketik pada kolom input di sidebar (contoh: `Nama_File.xlsx`).
2. **Download PDF (.pdf)**:
   - Menggunakan `jsPDF` dengan orientasi **A4 Landscape** agar dapat memuat 7 hingga 13 kolom dengan rapi.
   - Tabel diformat dengan tema tegas (*Dark Header `#111111`*, zebra striped row `#F8F8F6`).
   - Penyesuaian ukuran huruf (*font scale*) otomatis jika jumlah kolom yang dicentang lebih dari 8 kolom.
   - Dilengkapi informasi judul dokumen, waktu cetak resmi (*timestamp*), total baris data, dan penomoran halaman otomatis (*Halaman X*).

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
