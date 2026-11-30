import React, { useState } from 'react';
import { 
  SlidersHorizontal, 
  ChevronDown, 
  ChevronUp, 
  RotateCcw,
  CheckCheck,
  Eye,
  EyeOff,
  Layers,
  Check
} from 'lucide-react';
import { ALL_CANONICAL_COLUMNS, DEFAULT_COLUMN_VISIBILITY } from '../utils/excelMerger';

interface ColumnToggleCardProps {
  visibility: Record<string, boolean>;
  onChange: (visibility: Record<string, boolean>) => void;
  activeColumnCount: number;
}

export const ColumnToggleCard: React.FC<ColumnToggleCardProps> = ({
  visibility,
  onChange,
  activeColumnCount,
}) => {
  // Collapsed by default so it stays clean and doesn't clutter
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const toggleColumn = (key: string) => {
    onChange({
      ...visibility,
      [key]: !visibility[key],
    });
  };

  const setPresetStandard = () => {
    onChange({ ...DEFAULT_COLUMN_VISIBILITY });
  };

  const setSelectAll = () => {
    const all: Record<string, boolean> = {};
    ALL_CANONICAL_COLUMNS.forEach(col => {
      all[col.key] = true;
    });
    onChange(all);
  };

  const setClearAll = () => {
    const none: Record<string, boolean> = {};
    ALL_CANONICAL_COLUMNS.forEach(col => {
      none[col.key] = false;
    });
    // keep at least Nomor_Hak
    none['nomor_hak'] = true;
    onChange(none);
  };

  const coreColumns = ALL_CANONICAL_COLUMNS.filter(c => c.isCore);
  const optionalColumns = ALL_CANONICAL_COLUMNS.filter(c => !c.isCore);

  return (
    <div className="card-clearbit p-4 md:p-5 transition-all">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0">
            <SlidersHorizontal className="w-4 h-4 stroke-[2]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-brand-navy">
                Pengaturan Kolom Output
              </h3>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-brand-blue/[0.08] text-brand-blue border border-brand-blue/20 tabular-nums">
                {activeColumnCount} dari 13 aktif
              </span>
            </div>
            <p className="text-xs text-brand-slate mt-0.5">
              Sesuaikan kolom yang ingin disertakan ke dalam berkas Excel dan cetakan PDF.
            </p>
          </div>
        </div>

        {/* Hide / Show Toggle Button */}
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="btn-secondary-clearbit py-2 px-3 text-xs self-start sm:self-auto cursor-pointer"
        >
          {isExpanded ? (
            <>
              <EyeOff className="w-3.5 h-3.5" />
              <span>Sembunyikan pilihan</span>
              <ChevronUp className="w-3.5 h-3.5 ml-0.5 text-slate-400" />
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              <span>Atur semua kolom</span>
              <ChevronDown className="w-3.5 h-3.5 ml-0.5 text-slate-400" />
            </>
          )}
        </button>
      </div>

      {/* Compact Preview when Collapsed */}
      {!isExpanded && (
        <div className="mt-3.5 pt-3 border-t border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 flex-1 min-w-0">
            <span className="text-[11px] font-medium text-slate-400 mr-1">Kolom aktif:</span>
            {ALL_CANONICAL_COLUMNS.filter(c => visibility[c.key]).map(c => (
              <span
                key={c.key}
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-50 border border-slate-200 text-brand-navy text-[11px] font-medium shadow-2xs"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${c.isCore ? 'bg-brand-blue' : 'bg-brand-purple'}`} />
                {c.name}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            className="text-[11px] font-semibold text-brand-blue hover:underline cursor-pointer shrink-0 self-start sm:self-auto"
          >
            Buka untuk mengubah
          </button>
        </div>
      )}

      {/* Expanded Clearbit-Style Target Audience Chips */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-brand-border space-y-4 animate-in fade-in duration-150">
          {/* Quick Preset Action Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-slate-50/80 border border-brand-border rounded-2xl p-2.5 sm:p-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-navy">
              <Layers className="w-3.5 h-3.5 text-brand-blue" />
              <span>Preset Pilihan:</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={setPresetStandard}
                className="btn-secondary-clearbit py-1.5 px-3 text-xs cursor-pointer rounded-full"
              >
                <RotateCcw className="w-3 h-3 text-brand-blue" />
                <span>Standar Kantah (7 Kolom)</span>
              </button>

              <button
                type="button"
                onClick={setSelectAll}
                className="btn-secondary-clearbit py-1.5 px-3 text-xs bg-brand-blue/[0.08] text-brand-blue border-brand-blue/30 hover:bg-brand-blue/15 cursor-pointer rounded-full"
              >
                <CheckCheck className="w-3.5 h-3.5 text-brand-blue" />
                <span>Centang Semua (13 Kolom)</span>
              </button>

              <button
                type="button"
                onClick={setClearAll}
                className="text-xs font-medium text-slate-400 hover:text-red-600 px-2 py-1 cursor-pointer transition-colors"
              >
                Kosongkan
              </button>
            </div>
          </div>

          {/* Group 1: 7 Core BPN Columns (Target Audience Chips with Blue Dot) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-brand-navy flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-brand-blue" />
                Kolom Utama Standar BPN (7 Kolom Inti)
              </span>
              <span className="text-[11px] text-slate-400">
                Format baku Kementerian ATR/BPN
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {coreColumns.map(col => {
                const isChecked = Boolean(visibility[col.key]);
                return (
                  <button
                    key={col.key}
                    type="button"
                    onClick={() => toggleColumn(col.key)}
                    className={`chip-clearbit cursor-pointer select-none ${
                      isChecked
                        ? 'bg-brand-blue/[0.08] border-brand-blue/40 text-brand-navy font-semibold shadow-xs'
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isChecked ? 'bg-brand-blue' : 'bg-slate-300'}`} />
                    <span>{col.name}</span>
                    {isChecked && <Check className="w-3 h-3 text-brand-blue stroke-[2.5] ml-0.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Group 2: 6 Additional / Owner Columns (Purple Dot) */}
          <div className="space-y-2 pt-2 border-t border-brand-border">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-brand-navy flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-brand-purple" />
                Kolom Tambahan & Pemilik (6 Kolom Opsional)
              </span>
              <span className="text-[11px] text-slate-400">
                Aktifkan jika membutuhkan riwayat pemilik / validator
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {optionalColumns.map(col => {
                const isChecked = Boolean(visibility[col.key]);
                const isOwner = col.key.includes('pemilik');
                return (
                  <button
                    key={col.key}
                    type="button"
                    onClick={() => toggleColumn(col.key)}
                    className={`chip-clearbit cursor-pointer select-none ${
                      isChecked
                        ? 'bg-brand-purple/[0.08] border-brand-purple/40 text-brand-navy font-semibold shadow-xs'
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isChecked ? 'bg-brand-purple' : 'bg-slate-300'}`} />
                    <span>{col.name}</span>
                    {isOwner && (
                      <span className="text-[9px] uppercase tracking-wider font-bold text-brand-purple bg-brand-purple/10 px-1 rounded">
                        Pemilik
                      </span>
                    )}
                    {isChecked && <Check className="w-3 h-3 text-brand-purple stroke-[2.5] ml-0.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Sembunyikan Button */}
          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="text-xs font-medium text-slate-500 hover:text-brand-navy flex items-center gap-1.5 py-1 px-3 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Sembunyikan pilihan kolom</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
