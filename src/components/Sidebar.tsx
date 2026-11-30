import React from 'react';
import { 
  Download, 
  Trash2, 
  FileText,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface SidebarProps {
  customFileName: string;
  setCustomFileName: (name: string) => void;
  onDownload: () => void;
  onDownloadPdf: () => void;
  onClearAll: () => void;
  hasFiles: boolean;
  totalRows: number;
  totalFiles: number;
  isProcessing: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  customFileName,
  setCustomFileName,
  onDownload,
  onDownloadPdf,
  onClearAll,
  hasFiles,
  isProcessing
}) => {
  return (
    <aside className="w-full lg:w-80 xl:w-88 bg-white text-brand-navy flex flex-col shrink-0 border-b lg:border-b-0 lg:border-r border-brand-border p-4 sm:p-5 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto justify-between z-20">
      <div className="space-y-5 sm:space-y-6">
        {/* Brand / Logo Area - Sticky agar tetap terlihat saat scroll */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md pt-2 pb-3.5 border-b border-brand-border">
          <div className="flex items-center gap-3">
            {/* Geometric Land / Data Consolidation SVG Logo */}
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-blue via-indigo-600 to-brand-purple p-0.5 shadow-md shadow-brand-blue/20 shrink-0 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-9 h-9" fill="none">
                <g>
                  {/* Layer 3 */}
                  <path d="M16 38L32 46L48 38" stroke="#85D4FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" />
                  {/* Layer 2 */}
                  <path d="M16 31L32 39L48 31" stroke="#C7D2FE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.9" />
                  {/* Top Layer */}
                  <polygon points="32,16 49,24.5 32,33 15,24.5" fill="#FFFFFF" fillOpacity="0.95" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
                  {/* Parcel lines */}
                  <path d="M23.5 20.25L40.5 28.75" stroke="#3B5BFF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.6" />
                  <path d="M40.5 20.25L23.5 28.75" stroke="#3B5BFF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.6" />
                  {/* Center Node */}
                  <circle cx="32" cy="24.5" r="2.8" fill="#3B5BFF" />
                  <circle cx="32" cy="24.5" r="1.2" fill="#85D4FF" />
                </g>
              </svg>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-extrabold tracking-tight text-brand-navy">MergeXlsx</h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-purple/10 text-brand-purple border border-brand-purple/20">
                  Kantah
                </span>
              </div>
              <p className="text-xs text-brand-slate font-medium truncate">
                Konsolidasi Data Pertanahan Presisi
              </p>
            </div>
          </div>
        </div>

        {/* Status Privasi Lokal (Enterprise Security Card) */}
        <div className="bg-emerald-50/70 border border-emerald-200/70 rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              100% Client-Side
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-white/80 px-2.5 py-0.5 rounded-full border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Lokal
            </span>
          </div>
          <p className="text-xs text-emerald-800/90 leading-relaxed font-normal">
            Pemrosesan berkas berjalan langsung di peramban Anda. Data tanah tidak pernah diunggah ke server mana pun.
          </p>
        </div>

        {/* File Naming Section */}
        <div className="card-clearbit p-4 sm:p-4.5 space-y-2.5 rounded-2xl">
          <label className="block text-xs font-semibold text-brand-navy">
            Nama Berkas Hasil Gabungan
          </label>
          <div className="relative">
            <input
              type="text"
              value={customFileName}
              onChange={(e) => setCustomFileName(e.target.value)}
              placeholder="Contoh: Gabungan_Hak_Kecamatan"
              className="w-full bg-white border border-slate-300 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 rounded-xl px-3 py-2 text-xs sm:text-sm font-medium text-brand-navy placeholder-slate-400 focus:outline-none transition-all pr-14"
            />
            <span className="absolute right-2.5 top-2 text-xs font-semibold text-slate-400 select-none bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200">
              .xlsx
            </span>
          </div>
          <p className="text-[11px] text-brand-slate leading-normal">
            Ekstensi <span className="font-semibold text-brand-navy">.xlsx</span> dan <span className="font-semibold text-brand-navy">.pdf</span> akan ditambahkan secara otomatis saat mengunduh.
          </p>
        </div>

        {/* Primary Action Button (Clearbit CTA Pattern) */}
        <div className="space-y-2.5">
          <button
            onClick={onDownload}
            disabled={!hasFiles || isProcessing}
            className="w-full btn-primary-clearbit py-2.5 sm:py-3 cursor-pointer text-xs sm:text-sm"
          >
            <Download className="w-4 h-4 stroke-[2.2]" />
            <span>Unduh Excel (.xlsx)</span>
          </button>

          <button
            onClick={onDownloadPdf}
            disabled={!hasFiles || isProcessing}
            className="w-full btn-secondary-clearbit py-2 sm:py-2.5 cursor-pointer text-xs sm:text-sm"
          >
            <FileText className="w-4 h-4 text-red-500 stroke-[2]" />
            <span>Unduh PDF (.pdf)</span>
          </button>

          {hasFiles && (
            <button
              onClick={onClearAll}
              type="button"
              className="w-full py-2 px-3 text-xs font-semibold text-red-600 hover:text-red-700 hover:bg-red-50/70 border border-transparent hover:border-red-200 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Bersihkan semua berkas</span>
            </button>
          )}
        </div>
      </div>

      {/* Footer Info */}
      <div className="pt-4 border-t border-brand-border mt-5 sm:mt-6">
        <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue" />
            Kantah Medan • BPN
          </span>
          <span>Vercel Edge Ready</span>
        </div>
      </div>
    </aside>
  );
};
