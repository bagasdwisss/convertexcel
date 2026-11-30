import React from 'react';
import { Files, TableProperties, ArrowUpDown } from 'lucide-react';

interface StatsBentoProps {
  totalFiles: number;
  totalRows: number;
}

export const StatsBento: React.FC<StatsBentoProps> = ({
  totalFiles,
  totalRows,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Metric 1: Total Files */}
      <div className="card-clearbit p-5 flex flex-col justify-between hover:border-brand-blue/30 transition-all">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-brand-slate uppercase tracking-wider">
            Total Berkas
          </span>
          <div className="w-9 h-9 rounded-lg bg-brand-blue/10 text-brand-blue flex items-center justify-center">
            <Files className="w-4 h-4 stroke-[2]" />
          </div>
        </div>
        <div>
          <div className="text-3xl md:text-4xl font-extrabold text-brand-navy tracking-tight tabular-nums">
            {totalFiles.toLocaleString('id-ID')}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[11px] font-semibold text-brand-blue bg-brand-blue/[0.08] px-2 py-0.5 rounded border border-brand-blue/20">
              {totalFiles} Berkas Excel
            </span>
            <span className="text-xs text-brand-slate">
              {totalFiles > 0 ? 'Siap dikonsolidasi' : 'Belum ada berkas'}
            </span>
          </div>
        </div>
      </div>

      {/* Metric 2: Total Rows */}
      <div className="card-clearbit p-5 flex flex-col justify-between hover:border-brand-purple/30 transition-all">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-brand-slate uppercase tracking-wider">
            Total Baris Bersih
          </span>
          <div className="w-9 h-9 rounded-lg bg-brand-purple/10 text-brand-purple flex items-center justify-center">
            <TableProperties className="w-4 h-4 stroke-[2]" />
          </div>
        </div>
        <div>
          <div className="text-3xl md:text-4xl font-extrabold text-brand-navy tracking-tight tabular-nums">
            {totalRows.toLocaleString('id-ID')}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[11px] font-semibold text-brand-purple bg-brand-purple/[0.08] px-2 py-0.5 rounded border border-brand-purple/20">
              Baris Valid
            </span>
            <span className="text-xs text-brand-slate">
              Header otomatis dinormalisasi
            </span>
          </div>
        </div>
      </div>

      {/* Metric 3: Sorting & Quality Rule */}
      <div className="card-clearbit p-5 flex flex-col justify-between hover:border-emerald-300 transition-all">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-brand-slate uppercase tracking-wider">
            Aturan Pengurutan
          </span>
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <ArrowUpDown className="w-4 h-4 stroke-[2]" />
          </div>
        </div>
        <div>
          <div className="text-sm font-bold text-brand-navy tracking-tight flex items-center gap-1.5 pt-1">
            <span className="px-1.5 py-0.5 rounded bg-brand-purple/10 text-brand-purple text-xs font-bold">KW 4</span>
            <span className="text-slate-400">➔</span>
            <span className="px-1.5 py-0.5 rounded bg-brand-purple/10 text-brand-purple text-xs font-bold">5</span>
            <span className="text-slate-400">➔</span>
            <span className="px-1.5 py-0.5 rounded bg-brand-purple/10 text-brand-purple text-xs font-bold">6</span>
            <span className="text-slate-400">➔</span>
            <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-bold">1..3</span>
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              Prioritas Aktif
            </span>
            <span className="text-xs text-brand-slate truncate">
              Loncat otomatis bila absen
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
