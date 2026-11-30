import React, { useState } from 'react';
import { AlertTriangle, ChevronDown, ChevronUp, CopyCheck, Info, X } from 'lucide-react';
import { DuplicateDetectionResult } from '../utils/excelMerger';

interface DuplicateAlertCardProps {
  duplicateResult: DuplicateDetectionResult;
  onDismiss?: () => void;
}

export const DuplicateAlertCard: React.FC<DuplicateAlertCardProps> = ({
  duplicateResult,
  onDismiss,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!duplicateResult.hasDuplicates) {
    return null;
  }

  const { totalDuplicateRows, duplicateGroups } = duplicateResult;

  return (
    <div className="bg-amber-50/80 border border-amber-200/90 border-l-4 border-l-amber-500 rounded-xl p-4 md:p-5 shadow-subtle-card space-y-3 animate-in fade-in duration-150">
      {/* Top Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
            <AlertTriangle className="w-4 h-4 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-amber-950">
                Peringatan: Terdeteksi Data Duplikat
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 border border-amber-300">
                {duplicateGroups.length} sertipikat identik
              </span>
            </div>
            <p className="text-xs text-amber-900/90 mt-1 leading-relaxed">
              Ditemukan <span className="font-semibold underline">{totalDuplicateRows} baris duplikat</span> yang memiliki kesamaan identik pada kombinasi kunci <span className="font-semibold">Nomor_Hak</span>, <span className="font-semibold">Surat_Ukur</span>, dan <span className="font-semibold">NIB</span>.
            </p>
          </div>
        </div>

        {onDismiss && (
          <button
            onClick={onDismiss}
            title="Tutup pesan peringatan"
            className="w-6 h-6 rounded-md text-amber-700 hover:bg-amber-200/50 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Non-destructive Reassurance Note */}
      <div className="flex items-center gap-2 bg-white/80 border border-amber-200 rounded-lg px-3 py-1.5 text-xs text-amber-900 font-medium">
        <Info className="w-3.5 h-3.5 text-amber-600 shrink-0" />
        <span>
          Catatan: Sistem <strong>tidak menghapus baris duplikat</strong>. Semua data tetap dipertahankan utuh pada berkas gabungan.
        </span>
      </div>

      {/* Expand/Collapse Trigger */}
      <div className="pt-1">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          type="button"
          className="btn-secondary-clearbit py-1.5 px-3 text-xs cursor-pointer border-amber-300 hover:bg-amber-100/50"
        >
          <CopyCheck className="w-3.5 h-3.5 text-amber-700" />
          <span>
            {isExpanded ? 'Sembunyikan rincian duplikat' : `Lihat rincian (${duplicateGroups.length} item)`}
          </span>
          {isExpanded ? (
            <ChevronUp className="w-3.5 h-3.5 ml-0.5 text-amber-700" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 ml-0.5 text-amber-700" />
          )}
        </button>
      </div>

      {/* Collapsible Duplicate List */}
      {isExpanded && (
        <div className="mt-2 pt-3 border-t border-amber-200/80 space-y-2">
          <div className="max-h-60 overflow-y-auto pr-1 space-y-2">
            {duplicateGroups.map((group, idx) => (
              <div
                key={group.key + idx}
                className="bg-white border border-amber-200/70 rounded-lg p-3 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <span className="font-bold text-amber-900 bg-amber-100 px-1.5 py-0.5 rounded text-[10px]">
                      #{idx + 1}
                    </span>
                    <span className="text-slate-700">
                      Nomor Hak: <code className="font-semibold text-brand-navy bg-slate-100 px-1 py-0.5 rounded break-all">{group.nomorHak}</code>
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="text-slate-700">
                      Surat Ukur: <code className="font-semibold text-brand-navy bg-slate-100 px-1 py-0.5 rounded break-all">{group.suratUkur}</code>
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="text-slate-700">
                      NIB: <code className="font-semibold text-brand-navy bg-slate-100 px-1 py-0.5 rounded break-all">{group.nib}</code>
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Ditemukan pada baris ke:{' '}
                    <span className="font-semibold text-red-600">
                      {group.rowIndices.join(', ')}
                    </span>
                  </p>
                </div>

                <div className="shrink-0 self-start sm:self-center">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200">
                    Muncul {group.count}x
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
