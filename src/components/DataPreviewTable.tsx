import React, { useState, useMemo } from 'react';
import { 
  Table, 
  Search, 
  Download, 
  ChevronLeft, 
  ChevronRight,
  Eye,
  FileText
} from 'lucide-react';
import { normalizeKwString } from '../utils/excelMerger';

interface DataPreviewTableProps {
  headers: string[];
  rows: (string | number | null | undefined)[][];
  onDownload: () => void;
  onDownloadPdf: () => void;
  hasFiles: boolean;
  duplicateRowIndices?: number[];
  pageSize?: number;
  onPageSizeChange?: (size: number) => void;
}

export const DataPreviewTable: React.FC<DataPreviewTableProps> = ({
  headers,
  rows,
  onDownload,
  onDownloadPdf,
  hasFiles,
  duplicateRowIndices = [],
  pageSize: propPageSize = 20,
  onPageSizeChange,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [localPageSize, setLocalPageSize] = useState<number>(propPageSize);

  const activePageSize = onPageSizeChange ? propPageSize : localPageSize;

  const handlePageSizeChange = (newSize: number) => {
    setCurrentPage(1);
    if (onPageSizeChange) {
      onPageSizeChange(newSize);
    } else {
      setLocalPageSize(newSize);
    }
  };

  // Filter rows based on search term
  const filteredRows = useMemo(() => {
    if (!searchTerm.trim()) return rows;
    const term = searchTerm.toLowerCase();
    return rows.filter((row) =>
      row.some((cell) => cell !== null && cell !== undefined && String(cell).toLowerCase().includes(term))
    );
  }, [rows, searchTerm]);

  // Reset to page 1 when search term changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / activePageSize));
  const paginatedRows = useMemo(() => {
    const start = (currentPage - 1) * activePageSize;
    return filteredRows.slice(start, start + activePageSize);
  }, [filteredRows, currentPage, activePageSize]);

  // Helper to determine if a column is numeric/area or KW
  const isKwCol = (headerName: string) => headerName.toLowerCase() === 'kw';
  const isAreaCol = (headerName: string) => headerName.toLowerCase().includes('luas');
  const isNumericCode = (headerName: string) => {
    const n = headerName.toLowerCase();
    return n.includes('hak') || n.includes('ukur') || n.includes('nib');
  };

  if (!hasFiles || rows.length === 0) {
    return (
      <div className="card-clearbit p-8 sm:p-12 text-center space-y-3.5">
        <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center mx-auto shadow-xs">
          <Table className="w-6 h-6 stroke-[1.8]" />
        </div>
        <div className="space-y-1.5 max-w-sm mx-auto">
          <h4 className="text-base font-bold text-brand-navy">
            Pratinjau Data Belum Tersedia
          </h4>
          <p className="text-xs text-brand-slate leading-relaxed">
            Unggah berkas Excel di area atas untuk memeriksa data konsolidasi yang telah terstruktur secara otomatis.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card-clearbit p-4 sm:p-6 space-y-4">
      {/* Top Controls Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 pb-4 border-b border-brand-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0">
            <Eye className="w-4 h-4 stroke-[2]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-brand-navy">
                Pratinjau Data Konsolidasi
              </h4>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Live Preview
              </span>
            </div>
            <p className="text-xs text-brand-slate mt-0.5">
              Menampilkan {filteredRows.length.toLocaleString('id-ID')} baris data bersih
            </p>
          </div>
        </div>

        {/* Search & Quick Download Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Box */}
          <div className="relative flex-1 sm:w-60 min-w-[180px]">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari Nomor Hak / NIB..."
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-300 focus:border-brand-blue focus:bg-white rounded-lg text-xs font-medium text-brand-navy placeholder-slate-400 focus:outline-none transition-all"
            />
          </div>

          {/* Quick Download Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onDownload}
              className="btn-primary-clearbit py-1.5 px-3 text-xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Excel (.xlsx)</span>
            </button>
            <button
              onClick={onDownloadPdf}
              className="btn-secondary-clearbit py-1.5 px-2.5 text-xs cursor-pointer"
              title="Unduh Laporan PDF"
            >
              <FileText className="w-3.5 h-3.5 text-red-500" />
              <span>PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Table Container with smooth horizontal scrolling */}
      <div className="border border-brand-border rounded-xl overflow-hidden bg-white shadow-xs">
        <div className="overflow-x-auto max-h-[480px] touch-pan-x">
          <table className="w-full text-left border-collapse text-xs min-w-full">
            <thead className="bg-slate-50 text-slate-600 sticky top-0 z-10 border-b border-brand-border select-none">
              <tr>
                <th className="py-2.5 px-3 font-semibold uppercase tracking-wider text-[11px] w-14 text-center border-r border-slate-200">
                  No
                </th>
                {headers.map((col) => (
                  <th
                    key={col}
                    className={`py-2.5 px-3.5 font-semibold uppercase tracking-wider text-[11px] whitespace-nowrap border-r border-slate-200 last:border-r-0 ${
                      isAreaCol(col) ? 'text-right' : isKwCol(col) ? 'text-center' : ''
                    }`}
                  >
                    <span>{col}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-normal">
              {paginatedRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={headers.length + 1}
                    className="py-12 text-center text-slate-400 font-medium"
                  >
                    Tidak ditemukan data yang cocok dengan pencarian "{searchTerm}"
                  </td>
                </tr>
              ) : (
                paginatedRows.map((row, rowIdx) => {
                  const globalIdx = (currentPage - 1) * activePageSize + rowIdx + 1;
                  const isDuplicate = duplicateRowIndices.includes(globalIdx);
                  return (
                    <tr
                      key={rowIdx}
                      className={`transition-colors ${
                        isDuplicate 
                          ? 'bg-red-50/40 hover:bg-red-50/70' 
                          : 'hover:bg-brand-blue/[0.02] even:bg-slate-50/40'
                      }`}
                    >
                      <td className="py-2.5 px-3 text-center text-slate-400 border-r border-slate-100 font-medium">
                        <div className="flex items-center justify-center gap-1.5">
                          <span className="tabular-nums">{globalIdx}</span>
                          {isDuplicate && (
                            <span 
                              title="Data ini memiliki Nomor Hak, Surat Ukur, dan NIB yang identik dengan baris lain"
                              className="text-[9px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full font-bold tracking-tight shrink-0"
                            >
                              DUPLIKAT
                            </span>
                          )}
                        </div>
                      </td>
                      {row.map((cell, cellIdx) => {
                        const colName = headers[cellIdx] || '';
                        const isKw = isKwCol(colName);
                        const isArea = isAreaCol(colName);
                        const isCode = isNumericCode(colName);
                        const cellStr = cell !== null && cell !== undefined && cell !== '' ? String(cell) : '';

                        return (
                          <td
                            key={cellIdx}
                            className={`py-2.5 px-3.5 text-brand-navy whitespace-nowrap border-r border-slate-100 last:border-r-0 ${
                              isArea ? 'text-right tabular-nums font-semibold' : ''
                            } ${isKw ? 'text-center' : ''} ${isCode ? 'tabular-nums font-medium' : ''}`}
                          >
                            {cellStr ? (
                              isKw ? (
                                (() => {
                                  const kwDisplay = normalizeKwString(cellStr);
                                  const isPriority = ['4', '5', '6'].some(num => kwDisplay.includes(num));
                                  return (
                                    <span
                                      className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                                        isPriority
                                          ? 'bg-brand-purple/10 text-brand-purple border border-brand-purple/20'
                                          : 'bg-slate-100 text-slate-700 border border-slate-200/60'
                                      }`}
                                    >
                                      {kwDisplay}
                                    </span>
                                  );
                                })()
                              ) : (
                                cellStr
                              )
                            ) : (
                              <span className="text-slate-300 italic">-</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Controls & Rows-per-page Selector */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-3.5 pt-1 text-xs text-brand-slate">
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div>
            Menampilkan baris{' '}
            <span className="text-brand-navy font-semibold tabular-nums">
              {filteredRows.length > 0 ? (currentPage - 1) * activePageSize + 1 : 0}
            </span>{' '}
            s/d{' '}
            <span className="text-brand-navy font-semibold tabular-nums">
              {Math.min(currentPage * activePageSize, filteredRows.length)}
            </span>{' '}
            dari{' '}
            <span className="text-brand-navy font-semibold tabular-nums">
              {filteredRows.length.toLocaleString('id-ID')}
            </span>{' '}
            baris total
          </div>

          {/* Selector Baris per Halaman (Sinkron dengan PDF) */}
          <div className="flex items-center gap-1.5 md:pl-3 md:border-l md:border-slate-200">
            <span className="text-slate-400 text-[11px]">Baris/halaman:</span>
            <select
              value={activePageSize}
              onChange={(e) => handlePageSizeChange(Number(e.target.value))}
              className="bg-slate-50 border border-slate-300 hover:border-brand-blue text-brand-navy rounded-lg px-2 py-1 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue/20 cursor-pointer transition-all"
            >
              <option value={15}>15 baris</option>
              <option value={20}>20 baris (Standar PDF)</option>
              <option value={25}>25 baris</option>
              <option value={50}>50 baris</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-1.5 self-center md:self-auto">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="btn-secondary-clearbit p-1.5 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            title="Halaman Sebelumnya"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-brand-navy tabular-nums">
            Halaman {currentPage} / {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="btn-secondary-clearbit p-1.5 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            title="Halaman Selanjutnya"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
