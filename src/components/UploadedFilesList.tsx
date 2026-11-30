import React from 'react';
import { Trash2, FileSpreadsheet, X } from 'lucide-react';
import { ParsedFileResult } from '../utils/excelMerger';

interface UploadedFilesListProps {
  files: ParsedFileResult[];
  onRemoveFile: (id: string) => void;
  onClearAll: () => void;
}

export const UploadedFilesList: React.FC<UploadedFilesListProps> = ({
  files,
  onRemoveFile,
  onClearAll,
}) => {
  if (files.length === 0) {
    return null;
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="card-clearbit p-4 md:p-5 space-y-3">
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-brand-border">
        <div className="flex items-center gap-2.5">
          <span className="text-[11px] font-bold text-brand-blue bg-brand-blue/[0.08] px-2 py-0.5 rounded border border-brand-blue/20 tabular-nums">
            {files.length} Berkas
          </span>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-navy">
            Daftar Berkas Terunggah
          </h4>
        </div>
        <button
          onClick={onClearAll}
          type="button"
          className="text-xs font-medium text-slate-400 hover:text-red-600 transition-colors flex items-center gap-1 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Hapus semua</span>
        </button>
      </div>

      {/* Clean Activity Rows */}
      <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto">
        {files.map((file) => (
          <div
            key={file.id}
            className="py-2.5 px-2 flex items-center justify-between gap-3 hover:bg-slate-50/80 rounded-lg transition-colors group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100 group-hover:scale-105 transition-transform">
                <FileSpreadsheet className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-brand-navy truncate max-w-xs sm:max-w-md md:max-w-lg" title={file.name}>
                  {file.name}
                </p>
                <div className="flex items-center gap-2 text-[11px] text-brand-slate">
                  <span className="tabular-nums font-semibold text-emerald-700">
                    {file.rowCount.toLocaleString('id-ID')} baris
                  </span>
                  <span>•</span>
                  <span className="tabular-nums">{formatFileSize(file.size)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onRemoveFile(file.id)}
              title="Hapus berkas ini"
              className="w-7 h-7 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
