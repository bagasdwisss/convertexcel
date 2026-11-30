import React from 'react';
import { Files, TableProperties, CheckCircle2 } from 'lucide-react';

interface StatsBentoProps {
  totalFiles: number;
  totalRows: number;
}

export const StatsBento: React.FC<StatsBentoProps> = ({
  totalFiles,
  totalRows,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
      {/* Metric 1: Total Files */}
      <div className="card-clearbit p-4 sm:p-5 flex flex-col justify-between hover:border-brand-blue/30 transition-all group">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-brand-slate uppercase tracking-wider">
            Total Berkas
          </span>
          <div className="w-9 h-9 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Files className="w-4 h-4 stroke-[2]" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight tabular-nums">
            {totalFiles.toLocaleString('id-ID')}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-brand-blue bg-brand-blue/[0.08] px-2.5 py-0.5 rounded-full border border-brand-blue/20">
              {totalFiles} Berkas Excel
            </span>
            <span className="text-xs text-brand-slate font-medium">
              {totalFiles > 0 ? 'Siap digabungkan' : 'Menunggu berkas'}
            </span>
          </div>
        </div>
      </div>

      {/* Metric 2: Total Rows */}
      <div className="card-clearbit p-4 sm:p-5 flex flex-col justify-between hover:border-brand-purple/30 transition-all group">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-brand-slate uppercase tracking-wider">
            Total Baris Bersih
          </span>
          <div className="w-9 h-9 rounded-xl bg-brand-purple/10 text-brand-purple flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <TableProperties className="w-4 h-4 stroke-[2]" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight tabular-nums">
            {totalRows.toLocaleString('id-ID')}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-brand-purple bg-brand-purple/[0.08] px-2.5 py-0.5 rounded-full border border-brand-purple/20 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-brand-purple" />
              Baris Valid
            </span>
            <span className="text-xs text-brand-slate font-medium">
              Header dinormalisasi otomatis
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
