import React, { useState } from 'react';
import { 
  CheckSquare, 
  Square, 
  SlidersHorizontal, 
  ChevronDown, 
  ChevronUp, 
  RotateCcw,
  CheckCheck,
  Eye,
  EyeOff,
  Layers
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
  // Collapsed by default so it stays clean and doesn't clutter/pile up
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
    <div className="brutal-card bg-white p-4 md:p-5 shadow-brutal transition-all">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brutal-yellow text-brutal-dark flex items-center justify-center shrink-0 border-2 border-brutal-dark shadow-brutal-sm">
            <SlidersHorizontal className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm md:text-base font-black text-brutal-dark uppercase tracking-tight">
                PENGATURAN SEMUA KOLOM
              </h3>
              <span className="brutal-pill text-[9px] bg-brutal-dark text-white">
                {activeColumnCount} DARI 13 AKTIF
              </span>
            </div>
            <p className="text-xs text-zinc-500 font-semibold mt-0.5">
              Sesuaikan kolom yang ingin ditampilkan dan diekspor ke Excel / PDF.
            </p>
          </div>
        </div>

        {/* Hide / Show Toggle Button */}
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className={`brutal-btn py-2 px-3.5 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-brutal-sm transition-all self-start sm:self-auto ${
            isExpanded
              ? 'bg-zinc-100 hover:bg-zinc-200 text-brutal-dark'
              : 'bg-brutal-yellow hover:bg-brutal-yellowHover text-brutal-dark'
          }`}
        >
          {isExpanded ? (
            <>
              <EyeOff className="w-4 h-4 stroke-[2.5]" />
              <span>SEMBUNYIKAN PILIHAN KOLOM</span>
              <ChevronUp className="w-4 h-4 stroke-[2.5]" />
            </>
          ) : (
            <>
              <Eye className="w-4 h-4 stroke-[2.5]" />
              <span>ATUR SEMUA KOLOM (CEKBOX)</span>
              <ChevronDown className="w-4 h-4 stroke-[2.5]" />
            </>
          )}
        </button>
      </div>

      {/* Compact Preview when Collapsed (Clean & Not Cluttered) */}
      {!isExpanded && (
        <div className="mt-3 pt-3 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 overflow-hidden">
            <span className="text-[11px] font-bold text-zinc-500 mr-1">Kolom aktif saat ini:</span>
            {ALL_CANONICAL_COLUMNS.filter(c => visibility[c.key]).map(c => (
              <span
                key={c.key}
                className="bg-zinc-100 border border-zinc-300 text-zinc-800 text-[10px] font-bold px-2 py-0.5 rounded-full"
              >
                {c.name}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            className="text-[11px] font-bold text-zinc-600 hover:text-brutal-dark underline cursor-pointer shrink-0 ml-auto"
          >
            Buka untuk mengubah
          </button>
        </div>
      )}

      {/* Expanded Checkbox Grid Section */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t-2 border-brutal-dark space-y-4 animate-in fade-in slide-in-from-top-2 duration-150">
          {/* Quick Preset Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-zinc-50 border-2 border-brutal-dark rounded-xl p-2.5">
            <div className="flex items-center gap-1.5 text-xs font-black uppercase text-zinc-700">
              <Layers className="w-4 h-4 text-brutal-dark" />
              <span>PRESET CEPAT:</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={setPresetStandard}
                className="brutal-btn bg-white hover:bg-zinc-100 text-brutal-dark px-2.5 py-1 text-[11px] font-black uppercase tracking-wider flex items-center gap-1 cursor-pointer shadow-brutal-sm"
              >
                <RotateCcw className="w-3 h-3" />
                <span>STANDAR KANTAH (7 KOLOM)</span>
              </button>

              <button
                type="button"
                onClick={setSelectAll}
                className="brutal-btn bg-brutal-yellow hover:bg-brutal-yellowHover text-brutal-dark px-2.5 py-1 text-[11px] font-black uppercase tracking-wider flex items-center gap-1 cursor-pointer shadow-brutal-sm"
              >
                <CheckCheck className="w-3 h-3" />
                <span>CENTANG SEMUA (13 KOLOM)</span>
              </button>

              <button
                type="button"
                onClick={setClearAll}
                className="text-[11px] font-bold text-zinc-500 hover:text-red-600 px-2 py-1 cursor-pointer transition-colors"
              >
                Kosongkan
              </button>
            </div>
          </div>

          {/* Group 1: 7 Kolom Utama (Core BPN Columns) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-brutal-dark flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brutal-green border border-brutal-dark" />
                KOLOM UTAMA STANDAR BPN (7 KOLOM)
              </span>
              <span className="text-[10px] font-bold text-zinc-500">
                Format baku Kantor Pertanahan
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2">
              {coreColumns.map(col => {
                const isChecked = Boolean(visibility[col.key]);
                return (
                  <button
                    key={col.key}
                    type="button"
                    onClick={() => toggleColumn(col.key)}
                    className={`p-2.5 rounded-xl border-2 border-brutal-dark transition-all text-left flex flex-col justify-between cursor-pointer select-none ${
                      isChecked
                        ? 'bg-brutal-yellow text-brutal-dark shadow-brutal-sm font-black'
                        : 'bg-white hover:bg-zinc-50 text-zinc-600 font-bold opacity-80'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-brutal-dark stroke-[2.5]" />
                      ) : (
                        <Square className="w-4 h-4 text-zinc-300" />
                      )}
                      <span className="text-[8px] bg-brutal-dark text-white px-1.5 py-0.2 rounded font-mono">
                        INTI
                      </span>
                    </div>
                    <span className="text-xs truncate tracking-tight" title={col.name}>
                      {col.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Group 2: 6 Kolom Tambahan / Pemilik (Optional Columns) */}
          <div className="space-y-2 pt-1 border-t border-zinc-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-brutal-dark flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brutal-pink border border-brutal-dark" />
                KOLOM TAMBAHAN & PEMILIK (6 KOLOM OPSIONAL)
              </span>
              <span className="text-[10px] font-bold text-zinc-500">
                Aktifkan jika ingin menyertakan pemilik / validator
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {optionalColumns.map(col => {
                const isChecked = Boolean(visibility[col.key]);
                const isOwner = col.key.includes('pemilik');
                return (
                  <button
                    key={col.key}
                    type="button"
                    onClick={() => toggleColumn(col.key)}
                    className={`p-2.5 rounded-xl border-2 border-brutal-dark transition-all text-left flex flex-col justify-between cursor-pointer select-none ${
                      isChecked
                        ? isOwner 
                          ? 'bg-brutal-pink text-brutal-dark shadow-brutal-sm font-black' 
                          : 'bg-brutal-blue text-brutal-dark shadow-brutal-sm font-black'
                        : 'bg-white hover:bg-zinc-50 text-zinc-600 font-bold opacity-80'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-brutal-dark stroke-[2.5]" />
                      ) : (
                        <Square className="w-4 h-4 text-zinc-300" />
                      )}
                      <span
                        className={`text-[8px] px-1.5 py-0.2 rounded font-mono ${
                          isOwner 
                            ? 'bg-red-600 text-white font-bold' 
                            : 'bg-zinc-800 text-white'
                        }`}
                      >
                        {isOwner ? 'PEMILIK' : 'OPSI'}
                      </span>
                    </div>
                    <span className="text-xs truncate tracking-tight" title={col.name}>
                      {col.name}
                    </span>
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
              className="text-xs font-bold text-zinc-600 hover:text-brutal-dark flex items-center gap-1.5 py-1.5 px-4 rounded-xl border border-zinc-300 hover:border-brutal-dark bg-zinc-50 cursor-pointer transition-all"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Sembunyikan Pengaturan Kolom Ini</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
