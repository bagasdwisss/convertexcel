import { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { 
  AlertTriangle, 
  CheckCircle, 
  X,
  Layers,
  Search,
  FileCheck2
} from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { DropzoneCard } from './components/DropzoneCard';
import { StatsBento } from './components/StatsBento';
import { UploadedFilesList } from './components/UploadedFilesList';
import { DataPreviewTable } from './components/DataPreviewTable';
import { DuplicateAlertCard } from './components/DuplicateAlertCard';
import { ColumnToggleCard } from './components/ColumnToggleCard';
import { 
  parseExcelFile, 
  mergeParsedFiles, 
  downloadMergedExcel, 
  downloadMergedPdf,
  detectDuplicates,
  DEFAULT_COLUMN_VISIBILITY,
  ParsedFileResult
} from './utils/excelMerger';

export default function App() {
  const [parsedFiles, setParsedFiles] = useState<ParsedFileResult[]>([]);
  const [customFileName, setCustomFileName] = useState<string>('Gabungan_Hak_Tanah');
  const [columnVisibility, setColumnVisibility] = useState<Record<string, boolean>>(DEFAULT_COLUMN_VISIBILITY);
  const [pageSize, setPageSize] = useState<number>(20);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Consolidated data calculation based on selected column visibility
  const { headers, rows, totalRows } = useMemo(() => {
    return mergeParsedFiles(parsedFiles, columnVisibility);
  }, [parsedFiles, columnVisibility]);

  // Duplicate detection for genuine identical Nomor_Hak + Surat_Ukur + NIB
  const duplicateResult = useMemo(() => {
    return detectDuplicates(headers, rows);
  }, [headers, rows]);

  // Handle files selected from dropzone or file picker
  const handleFilesSelected = async (fileList: FileList | File[]) => {
    setIsProcessing(true);
    setErrorMessage(null);
    const newFiles: ParsedFileResult[] = [];
    const errors: string[] = [];

    const filesArray = Array.from(fileList);

    for (const file of filesArray) {
      try {
        const parsed = await parseExcelFile(file);
        newFiles.push(parsed);
      } catch (err: any) {
        console.error('Error parsing file:', file.name, err);
        errors.push(`${file.name}: ${err?.message || 'Gagal memproses file'}`);
      }
    }

    if (newFiles.length > 0) {
      setParsedFiles((prev) => [...prev, ...newFiles]);
      setSuccessToast(`Berhasil memuat ${newFiles.length} berkas.`);
      setTimeout(() => setSuccessToast(null), 4000);
    }

    if (errors.length > 0) {
      setErrorMessage(errors.join(' | '));
    }

    setIsProcessing(false);
  };

  // Remove single file
  const handleRemoveFile = (id: string) => {
    setParsedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  // Clear all files
  const handleClearAll = () => {
    setParsedFiles([]);
    setErrorMessage(null);
    setSuccessToast('Semua berkas telah dibersihkan.');
    setTimeout(() => setSuccessToast(null), 3000);
  };

  // Trigger celebration confetti with Clearbit brand colors
  const fireConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.65 },
        colors: ['#3B5BFF', '#5B32D6', '#85D4FF', '#1E2340', '#BBF7D0'],
      });
    } catch (e) {
      // ignore
    }
  };

  // Download Merged Excel
  const handleDownloadExcel = () => {
    if (parsedFiles.length === 0 || rows.length === 0) {
      setErrorMessage('Tidak ada data untuk diunduh. Silakan unggah berkas terlebih dahulu.');
      return;
    }

    try {
      const finalName = customFileName.trim() || 'Hasil_Gabungan_Excel';
      downloadMergedExcel(headers, rows, finalName);
      fireConfetti();
      setSuccessToast(`Berkas Excel "${finalName}.xlsx" berhasil diunduh!`);
      setTimeout(() => setSuccessToast(null), 5000);
    } catch (err: any) {
      setErrorMessage(`Gagal mengunduh Excel: ${err?.message || 'Error tidak diketahui'}`);
    }
  };

  // Download Merged PDF (sinkron dengan jumlah baris per halaman pada preview)
  const handleDownloadPdf = () => {
    if (parsedFiles.length === 0 || rows.length === 0) {
      setErrorMessage('Tidak ada data untuk diunduh.');
      return;
    }

    try {
      const finalName = customFileName.trim() || 'Hasil_Gabungan_Excel';
      downloadMergedPdf(headers, rows, finalName, pageSize);
      fireConfetti();
      setSuccessToast(`Laporan PDF "${finalName}.pdf" berhasil diunduh (sinkron ${Math.min(pageSize, 25)} baris/halaman)!`);
      setTimeout(() => setSuccessToast(null), 5000);
    } catch (err: any) {
      setErrorMessage(`Gagal mengunduh PDF: ${err?.message || 'Error tidak diketahui'}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-brand-canvas text-brand-navy">
      {/* Clean Control Sidebar */}
      <Sidebar
        customFileName={customFileName}
        setCustomFileName={setCustomFileName}
        onDownload={handleDownloadExcel}
        onDownloadPdf={handleDownloadPdf}
        onClearAll={handleClearAll}
        hasFiles={parsedFiles.length > 0}
        totalRows={totalRows}
        totalFiles={parsedFiles.length}
        isProcessing={isProcessing}
      />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative">
        {/* Subtle Ambient Aurora Glow on Top-Right Corner */}
        <div className="absolute top-0 right-0 w-[550px] h-[350px] bg-aurora-hero opacity-60 pointer-events-none" />

        <div className="p-4 sm:p-6 md:p-8 lg:p-10 space-y-5 sm:space-y-6 max-w-6xl mx-auto relative z-10">
          {/* Toast / Notification Banner */}
          {successToast && (
            <div className="card-clearbit bg-emerald-50/90 border-emerald-200/80 p-3.5 flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-emerald-900">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{successToast}</span>
              </div>
              <button
                onClick={() => setSuccessToast(null)}
                className="w-5 h-5 rounded-md text-emerald-700 hover:bg-emerald-100/80 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Error Alert */}
          {errorMessage && (
            <div className="card-clearbit bg-red-50/90 border-red-200 p-3.5 flex items-center justify-between gap-3 text-red-950">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-red-900">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{errorMessage}</span>
              </div>
              <button
                onClick={() => setErrorMessage(null)}
                className="w-5 h-5 rounded-md text-red-700 hover:bg-red-100 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* FASE 1: EMPTY STATE (SPLIT HERO CLEARBIT STYLE) */}
          {parsedFiles.length === 0 ? (
            <div className="py-4 sm:py-8 md:py-12 space-y-8 sm:space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
                {/* Left Column: Clearbit Hero Narrative */}
                <div className="lg:col-span-6 space-y-4 sm:space-y-6">
                  {/* Trust Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-blue/[0.07] border border-brand-blue/20 text-brand-blue text-xs font-semibold">
                    <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
                    100% Client-Side • Data Aman di Browser
                  </div>

                  {/* Headline */}
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-navy tracking-tight leading-snug sm:leading-tight">
                    Konsolidasi data pertanahan secara presisi.
                  </h1>

                  {/* Subheadline */}
                  <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
                    <strong className="text-brand-navy font-semibold">MergeXlsx</strong> menggabungkan berkas hak atas tanah, membersihkan kolom otomatis, dan mendeteksi data kembar secara aman di peramban Anda.
                  </p>

                  {/* Micro Trust Bar (3 Clean Value Props) */}
                  <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-brand-border">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-navy">
                        <Layers className="w-3.5 h-3.5 text-brand-blue" />
                        Pembersih Kolom
                      </div>
                      <p className="text-[11px] text-brand-slate leading-normal">
                        Struktur 7 kolom baku standar Kantor Pertanahan
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-navy">
                        <Search className="w-3.5 h-3.5 text-amber-500" />
                        Deteksi Duplikat
                      </div>
                      <p className="text-[11px] text-brand-slate leading-normal">
                        Kunci Hak + SU + NIB non-destruktif
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-navy">
                        <FileCheck2 className="w-3.5 h-3.5 text-brand-purple" />
                        Ekspor Ganda
                      </div>
                      <p className="text-[11px] text-brand-slate leading-normal">
                        Format Excel (.xlsx) & PDF A4 Landscape
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column: Floating Aurora Dropzone */}
                <div className="lg:col-span-6 relative">
                  {/* Subtle Background Matrix Pattern behind dropzone */}
                  <div className="absolute -inset-4 bg-dot-matrix opacity-70 rounded-3xl pointer-events-none" />
                  
                  <DropzoneCard 
                    onFilesSelected={handleFilesSelected} 
                    isProcessing={isProcessing}
                    hasFiles={false}
                  />
                </div>
              </div>
            </div>
          ) : (
            /* FASE 2: ACTIVE WORKSPACE (SAAT BERKAS SUDAH DIUNGGAH) */
            <div className="space-y-5 sm:space-y-6">
              {/* Workspace Header Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-brand-border">
                <div>
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-brand-navy">
                    Ruang Kerja Konsolidasi Berkas
                  </h2>
                  <p className="text-xs text-brand-slate mt-0.5">
                    Data terkonsolidasi dan terstruktur rapi sesuai standar resmi.
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <div className="card-clearbit px-3 py-1.5 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-semibold text-brand-navy tabular-nums">
                      {totalRows.toLocaleString('id-ID')} Baris Siap
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact Add File Drop Bar */}
              <section>
                <DropzoneCard 
                  onFilesSelected={handleFilesSelected} 
                  isProcessing={isProcessing}
                  hasFiles={true}
                />
              </section>

              {/* Live Metric Cards (StatsBento) */}
              <section>
                <StatsBento
                  totalFiles={parsedFiles.length}
                  totalRows={totalRows}
                />
              </section>

              {/* Uploaded Files Manager */}
              <section>
                <UploadedFilesList
                  files={parsedFiles}
                  onRemoveFile={handleRemoveFile}
                  onClearAll={handleClearAll}
                />
              </section>

              {/* Dynamic Target Chips (13 Kolom dengan Sembunyikan/Tampilkan) */}
              <section>
                <ColumnToggleCard
                  visibility={columnVisibility}
                  onChange={setColumnVisibility}
                  activeColumnCount={headers.length}
                />
              </section>

              {/* Duplicate Detection Alert Banner (Non-destruktif) */}
              {duplicateResult.hasDuplicates && (
                <section>
                  <DuplicateAlertCard duplicateResult={duplicateResult} />
                </section>
              )}

              {/* Live Interactive Data Table */}
              <section>
                <DataPreviewTable
                  headers={headers}
                  rows={rows}
                  onDownload={handleDownloadExcel}
                  onDownloadPdf={handleDownloadPdf}
                  hasFiles={parsedFiles.length > 0}
                  duplicateRowIndices={duplicateResult.duplicateRowIndices}
                  pageSize={pageSize}
                  onPageSizeChange={setPageSize}
                />
              </section>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
