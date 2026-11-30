import React, { useRef, useState } from 'react';
import { UploadCloud, PlusCircle, FileSpreadsheet, ShieldCheck } from 'lucide-react';

interface DropzoneCardProps {
  onFilesSelected: (files: FileList | File[]) => void;
  isProcessing: boolean;
  hasFiles?: boolean;
}

export const DropzoneCard: React.FC<DropzoneCardProps> = ({ 
  onFilesSelected, 
  isProcessing,
  hasFiles = false 
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFilesSelected(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesSelected(e.target.files);
      e.target.value = '';
    }
  };

  // Compact Mode when files are already uploaded
  if (hasFiles) {
    return (
      <div
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`w-full bg-white border border-dashed rounded-2xl p-4 sm:p-4.5 flex flex-col sm:flex-row items-center justify-between gap-3 cursor-pointer transition-all shadow-subtle-card group ${
          isDragOver 
            ? 'border-brand-blue bg-brand-blue/[0.04] scale-[1.005]' 
            : 'border-brand-border hover:border-brand-blue/60 hover:bg-slate-50/60'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".xlsx, .xls, .csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
          className="hidden"
          onChange={handleFileChange}
        />

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-10 h-10 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            {isProcessing ? (
              <div className="w-4 h-4 border-2 border-brand-blue border-t-transparent rounded-full animate-spin" />
            ) : (
              <UploadCloud className="w-5 h-5 stroke-[2]" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-semibold text-brand-navy group-hover:text-brand-blue transition-colors">
              Tambah berkas Excel lainnya
            </p>
            <p className="text-xs text-brand-slate">
              Tarik berkas ke area ini atau klik untuk memilih (.xlsx / .xls)
            </p>
          </div>
        </div>

        <button 
          type="button" 
          className="btn-secondary-clearbit py-2 px-3.5 text-xs w-full sm:w-auto shrink-0 cursor-pointer"
        >
          <PlusCircle className="w-3.5 h-3.5 text-brand-blue" />
          <span>Pilih berkas</span>
        </button>
      </div>
    );
  }

  // Full Floating Aurora Dropzone (Hero State)
  return (
    <div
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      className={`relative rounded-3xl p-6 sm:p-8 md:p-10 cursor-pointer overflow-hidden transition-all duration-200 border text-center ${
        isDragOver
          ? 'border-brand-blue bg-brand-blue/[0.04] shadow-cta-blue'
          : 'border-brand-blue/20 bg-white/95 backdrop-blur-sm shadow-floating-card hover:border-brand-blue/50 hover:shadow-xl'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".xlsx, .xls, .csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Ambient Aurora Glow in the corner */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-brand-blue/15 via-brand-purple/10 to-transparent rounded-full blur-2xl pointer-events-none" />

      {/* Single Unified, Centered Sleek Tag (Tidak kaku / tidak bertubrukan) */}
      <div className="relative z-10 mb-6 flex justify-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200/80 text-xs font-medium text-slate-600 shadow-xs">
          <FileSpreadsheet className="w-3.5 h-3.5 text-brand-blue shrink-0" />
          <span>Format .xlsx & .xls</span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            100% Aman di Browser
          </span>
        </div>
      </div>

      <div className="flex flex-col items-center space-y-4 relative z-10">
        {/* Modern Upload Icon Box */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-b from-brand-blue/10 to-brand-blue/[0.03] border border-brand-blue/20 flex items-center justify-center text-brand-blue shadow-sm group-hover:scale-105 transition-transform">
          {isProcessing ? (
            <div className="w-7 h-7 border-3 border-brand-blue border-t-transparent rounded-full animate-spin" />
          ) : (
            <UploadCloud className="w-8 h-8 stroke-[1.8]" />
          )}
        </div>

        <div className="space-y-1.5 max-w-sm mx-auto">
          <h3 className="text-lg sm:text-xl font-bold text-brand-navy tracking-tight">
            Tarik & lepas berkas Excel ke sini
          </h3>
          <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
            Pilih satu atau puluhan berkas sekaligus untuk digabungkan secara otomatis.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
          <button
            type="button"
            className="btn-primary-clearbit py-2.5 px-5 text-xs sm:text-sm w-full sm:w-auto cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Pilih berkas dari komputer</span>
          </button>
        </div>

        <p className="text-[11px] text-slate-400 font-normal pt-1">
          atau klik di sembarang area kotak ini untuk memilih berkas
        </p>
      </div>
    </div>
  );
};
