import React, { useState } from 'react';
import { CheckSquare, Square, SlidersHorizontal, ChevronDown, ChevronUp, UserCheck, Shield, Sparkles } from 'lucide-react';
import { ColumnToggleOptions } from '../utils/excelMerger';

interface ColumnToggleCardProps {
  options: ColumnToggleOptions;
  onChange: (options: ColumnToggleOptions) => void;
  activeColumnCount: number;
}

export const ColumnToggleCard: React.FC<ColumnToggleCardProps> = ({
  options,
  onChange,
  activeColumnCount,
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const togglePemilikPertama = () => {
    onChange({
      ...options,
      includePemilikPertama: !options.includePemilikPertama,
    });
  };

  const togglePemilikAkhir = () => {
    onChange({
      ...options,
      includePemilikAkhir: !options.includePemilikAkhir,
    });
  };

  const toggleOption = (key: keyof ColumnToggleOptions) => {
    onChange({
      ...options,
      [key]: !options[key],
    });
  };

  const optionalActiveCount = 
    (options.includePemilikPertama ? 1 : 0) +
    (options.includePemilikAkhir ? 1 : 0) +
    (options.includeLuasPeta ? 1 : 0) +
    (options.includeValidatorTekstual ? 1 : 0) +
    (options.includeValidatorPeta ? 1 : 0) +
    (options.includeBlokirInternal ? 1 : 0);

  return (
    <div className="brutal-card bg-white p-5 md:p-6 shadow-brutal space-y-4">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-brutal-dark pb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brutal-yellow text-brutal-dark flex items-center justify-center shrink-0 border-2 border-brutal-dark shadow-brutal-sm">
            <SlidersHorizontal className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm md:text-base font-black text-brutal-dark uppercase tracking-tight">
                PILIHAN KOLOM DINAMIS
              </h3>
              <span className="brutal-pill text-[9px] bg-brutal-dark text-white">
                {activeColumnCount} KOLOM AKTIF
              </span>
            </div>
            <p className="text-xs text-zinc-600 font-semibold mt-0.5">
              Centang kolom pemilik untuk menyertakannya secara otomatis ke dalam hasil gabungan Excel & PDF.
            </p>
          </div>
        </div>

        <div className="self-start sm:self-auto">
          {optionalActiveCount > 0 ? (
            <span className="brutal-pill text-[10px] bg-brutal-green text-brutal-dark border border-brutal-dark">
              +{optionalActiveCount} KOLOM TAMBAHAN AKTIF
            </span>
          ) : (
            <span className="brutal-pill text-[10px] bg-zinc-200 text-zinc-800 border border-zinc-400">
              FORMAT STANDAR (7 KOLOM)
            </span>
          )}
        </div>
      </div>

      {/* Primary Checkbox Cards for Pemilik Pertama & Pemilik Akhir */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {/* Toggle 1: Pemilik Pertama */}
        <button
          type="button"
          onClick={togglePemilikPertama}
          className={`w-full text-left p-4 rounded-2xl border-2 border-brutal-dark transition-all cursor-pointer flex items-start gap-3.5 ${
            options.includePemilikPertama
              ? 'bg-brutal-yellow shadow-brutal translate-x-[-1px] translate-y-[-1px]'
              : 'bg-zinc-50 hover:bg-zinc-100 shadow-brutal-sm opacity-90'
          }`}
        >
          <div className="mt-0.5 shrink-0">
            {options.includePemilikPertama ? (
              <div className="w-6 h-6 rounded-lg bg-brutal-dark text-white flex items-center justify-center border-2 border-brutal-dark">
                <CheckSquare className="w-4 h-4 text-brutal-yellow stroke-[3]" />
              </div>
            ) : (
              <div className="w-6 h-6 rounded-lg bg-white border-2 border-brutal-dark shadow-brutal-sm flex items-center justify-center">
                <Square className="w-4 h-4 text-zinc-300" />
              </div>
            )}
          </div>

          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs md:text-sm font-black text-brutal-dark uppercase tracking-wider">
                PEMILIK PERTAMA
              </span>
              <span
                className={`text-[9px] px-2 py-0.5 rounded-full font-black uppercase ${
                  options.includePemilikPertama
                    ? 'bg-brutal-dark text-white'
                    : 'bg-zinc-200 text-zinc-600'
                }`}
              >
                {options.includePemilikPertama ? 'TERMASUK' : 'DILEWATI'}
              </span>
            </div>
            <p className="text-xs font-semibold text-zinc-700 leading-snug">
              Sertakan kolom <code className="bg-white/80 border border-brutal-dark px-1 py-0.5 rounded text-[11px] font-bold">Pemilik_Pertama</code> ke dalam tabel hasil gabungan.
            </p>
          </div>
        </button>

        {/* Toggle 2: Pemilik Akhir */}
        <button
          type="button"
          onClick={togglePemilikAkhir}
          className={`w-full text-left p-4 rounded-2xl border-2 border-brutal-dark transition-all cursor-pointer flex items-start gap-3.5 ${
            options.includePemilikAkhir
              ? 'bg-brutal-yellow shadow-brutal translate-x-[-1px] translate-y-[-1px]'
              : 'bg-zinc-50 hover:bg-zinc-100 shadow-brutal-sm opacity-90'
          }`}
        >
          <div className="mt-0.5 shrink-0">
            {options.includePemilikAkhir ? (
              <div className="w-6 h-6 rounded-lg bg-brutal-dark text-white flex items-center justify-center border-2 border-brutal-dark">
                <CheckSquare className="w-4 h-4 text-brutal-yellow stroke-[3]" />
              </div>
            ) : (
              <div className="w-6 h-6 rounded-lg bg-white border-2 border-brutal-dark shadow-brutal-sm flex items-center justify-center">
                <Square className="w-4 h-4 text-zinc-300" />
              </div>
            )}
          </div>

          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs md:text-sm font-black text-brutal-dark uppercase tracking-wider">
                PEMILIK AKHIR
              </span>
              <span
                className={`text-[9px] px-2 py-0.5 rounded-full font-black uppercase ${
                  options.includePemilikAkhir
                    ? 'bg-brutal-dark text-white'
                    : 'bg-zinc-200 text-zinc-600'
                }`}
              >
                {options.includePemilikAkhir ? 'TERMASUK' : 'DILEWATI'}
              </span>
            </div>
            <p className="text-xs font-semibold text-zinc-700 leading-snug">
              Sertakan kolom <code className="bg-white/80 border border-brutal-dark px-1 py-0.5 rounded text-[11px] font-bold">Pemilik_Akhir</code> ke dalam tabel hasil gabungan.
            </p>
          </div>
        </button>
      </div>

      {/* Advanced / Secondary Columns Accordion */}
      <div className="pt-1">
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-xs font-bold text-zinc-600 hover:text-brutal-dark flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <span>{showAdvanced ? 'Sembunyikan Kolom Tambahan Lainnya' : 'Opsi Kolom Tambahan Lainnya (Luas Peta, Validator, Blokir)'}</span>
          {showAdvanced ? (
            <ChevronUp className="w-4 h-4 stroke-[2.5]" />
          ) : (
            <ChevronDown className="w-4 h-4 stroke-[2.5]" />
          )}
        </button>

        {showAdvanced && (
          <div className="mt-3 p-4 bg-zinc-50 border-2 border-brutal-dark rounded-xl space-y-3 shadow-brutal-sm animate-in fade-in slide-in-from-top-1">
            <p className="text-[11px] font-bold text-zinc-600">
              *Kolom-kolom di bawah ini secara baku dihapus, namun Anda dapat mengaktifkannya jika dibutuhkan:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {/* Luas Peta */}
              <label className="flex items-center gap-2 p-2 bg-white rounded-lg border border-brutal-dark cursor-pointer text-xs font-bold text-brutal-dark select-none shadow-[1px_1px_0px_#111111]">
                <input
                  type="checkbox"
                  checked={Boolean(options.includeLuasPeta)}
                  onChange={() => toggleOption('includeLuasPeta')}
                  className="rounded border-brutal-dark text-brutal-dark focus:ring-0 cursor-pointer w-4 h-4"
                />
                <span className="truncate">Luas_Peta</span>
              </label>

              {/* Validator Tekstual */}
              <label className="flex items-center gap-2 p-2 bg-white rounded-lg border border-brutal-dark cursor-pointer text-xs font-bold text-brutal-dark select-none shadow-[1px_1px_0px_#111111]">
                <input
                  type="checkbox"
                  checked={Boolean(options.includeValidatorTekstual)}
                  onChange={() => toggleOption('includeValidatorTekstual')}
                  className="rounded border-brutal-dark text-brutal-dark focus:ring-0 cursor-pointer w-4 h-4"
                />
                <span className="truncate">Validator_Tekstual</span>
              </label>

              {/* Validator Peta */}
              <label className="flex items-center gap-2 p-2 bg-white rounded-lg border border-brutal-dark cursor-pointer text-xs font-bold text-brutal-dark select-none shadow-[1px_1px_0px_#111111]">
                <input
                  type="checkbox"
                  checked={Boolean(options.includeValidatorPeta)}
                  onChange={() => toggleOption('includeValidatorPeta')}
                  className="rounded border-brutal-dark text-brutal-dark focus:ring-0 cursor-pointer w-4 h-4"
                />
                <span className="truncate">Validator_Peta</span>
              </label>

              {/* Blokir Internal */}
              <label className="flex items-center gap-2 p-2 bg-white rounded-lg border border-brutal-dark cursor-pointer text-xs font-bold text-brutal-dark select-none shadow-[1px_1px_0px_#111111]">
                <input
                  type="checkbox"
                  checked={Boolean(options.includeBlokirInternal)}
                  onChange={() => toggleOption('includeBlokirInternal')}
                  className="rounded border-brutal-dark text-brutal-dark focus:ring-0 cursor-pointer w-4 h-4"
                />
                <span className="truncate">Blokir_Internal</span>
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
