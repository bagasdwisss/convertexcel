import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// List of columns to strictly remove (normalized comparison)
export const EXCLUDED_COLUMNS_NORMALIZED = [
  'luaspeta',
  'validatortekstual',
  'validatorpeta',
  'blokirinternal',
  'pemilikpertama',
  'pemilikakhir',
];

export const DISPLAY_EXCLUDED_COLUMNS = [
  'Luas_Peta',
  'Validator_Tekstual',
  'Validator_Peta',
  'Blokir_Internal',
  'Pemilik_Pertama',
  'Pemilik_Akhir',
];

export const DISPLAY_KEPT_COLUMNS = [
  'Nomor_Hak',
  'Surat_Ukur',
  'NIB',
  'Luas',
  'Produk',
  'KW',
  'Tipe_Hak',
];

// Priority order for KW: Starts with 4, then 5, then 6, followed by 1, 2, 3
export const KW_PRIORITY_ORDER: Record<number, number> = {
  4: 1, // Urutan 1: KW 4
  5: 2, // Urutan 2: KW 5
  6: 3, // Urutan 3: KW 6
  1: 4, // Urutan 4: KW 1
  2: 5, // Urutan 5: KW 2
  3: 6, // Urutan 6: KW 3
};

/**
 * Extracts the numeric KW value (1 to 6) from a cell.
 */
export function extractKwNumber(val: any): number {
  if (val === null || val === undefined) return 999;
  const str = String(val).trim().toUpperCase();
  // Check for KW followed by number, e.g. KW 4, KW4, KW-4, KW.4
  const kwMatch = str.match(/KW[\s._-]*([1-6])/);
  if (kwMatch) {
    return parseInt(kwMatch[1], 10);
  }
  // Check if string contains standalone digit 1-6
  const singleDigitMatch = str.match(/\b([1-6])\b/);
  if (singleDigitMatch) {
    return parseInt(singleDigitMatch[1], 10);
  }
  const fallback = str.match(/([1-6])/);
  if (fallback) {
    return parseInt(fallback[1], 10);
  }
  return 999;
}

/**
 * Returns the sorting priority weight for a KW value.
 * Order: 4 (1) -> 5 (2) -> 6 (3) -> 1 (4) -> 2 (5) -> 3 (6) -> other (999)
 */
export function getKwPriority(val: any): number {
  const kwNum = extractKwNumber(val);
  return KW_PRIORITY_ORDER[kwNum] ?? 999;
}

/**
 * Normalizes a KW value into standard format "KW 1" through "KW 6".
 * Eliminates duplicate prefixes such as "KW KW4" or "KW-4".
 */
export function normalizeKwString(val: any): string {
  if (val === null || val === undefined) return '';
  const str = String(val).trim();
  if (!str || str === '-') return '-';

  const kwNum = extractKwNumber(str);
  if (kwNum >= 1 && kwNum <= 6) {
    return `KW ${kwNum}`;
  }

  // Fallback: strip any duplicate "KW" prefixes and ensure single "KW "
  const cleaned = str.replace(/^(KW[\s._-]*)+/i, 'KW ').trim();
  return cleaned || str;
}

export interface ColumnDefinition {
  key: string;
  name: string;
  isCore: boolean;
  defaultSelected: boolean;
}

export const ALL_CANONICAL_COLUMNS: ColumnDefinition[] = [
  { key: 'nomor_hak', name: 'Nomor_Hak', isCore: true, defaultSelected: true },
  { key: 'surat_ukur', name: 'Surat_Ukur', isCore: true, defaultSelected: true },
  { key: 'nib', name: 'NIB', isCore: true, defaultSelected: true },
  { key: 'luas', name: 'Luas', isCore: true, defaultSelected: true },
  { key: 'produk', name: 'Produk', isCore: true, defaultSelected: true },
  { key: 'luas_peta', name: 'Luas_Peta', isCore: false, defaultSelected: false },
  { key: 'validator_tekstual', name: 'Validator_Tekstual', isCore: false, defaultSelected: false },
  { key: 'validator_peta', name: 'Validator_Peta', isCore: false, defaultSelected: false },
  { key: 'blokir_internal', name: 'Blokir_Internal', isCore: false, defaultSelected: false },
  { key: 'kw', name: 'KW', isCore: true, defaultSelected: true },
  { key: 'pemilik_pertama', name: 'Pemilik_Pertama', isCore: false, defaultSelected: false },
  { key: 'pemilik_akhir', name: 'Pemilik_Akhir', isCore: false, defaultSelected: false },
  { key: 'tipe_hak', name: 'Tipe_Hak', isCore: true, defaultSelected: true },
];

export const DEFAULT_COLUMN_VISIBILITY: Record<string, boolean> = {
  nomor_hak: true,
  surat_ukur: true,
  nib: true,
  luas: true,
  produk: true,
  luas_peta: false,
  validator_tekstual: false,
  validator_peta: false,
  blokir_internal: false,
  kw: true,
  pemilik_pertama: false,
  pemilik_akhir: false,
  tipe_hak: true,
};

export interface ParsedFileResult {
  id: string;
  name: string;
  size: number;
  originalColumns: string[];
  allRows: (string | number | null | undefined)[][];
  rowCount: number;
}

export function normalizeHeader(header: string): string {
  if (!header) return '';
  return String(header).toLowerCase().replace(/[\s_\-]+/g, '').trim();
}

export function getMasterHeaders(
  sampleHeaders: string[],
  visibility: Record<string, boolean> = DEFAULT_COLUMN_VISIBILITY
): string[] {
  const source = sampleHeaders.length > 0 ? sampleHeaders : ALL_CANONICAL_COLUMNS.map(c => c.name);
  const selected = source.filter(header => {
    const norm = normalizeHeader(header);
    const found = ALL_CANONICAL_COLUMNS.find(c => normalizeHeader(c.name) === norm);
    if (found) {
      return Boolean(visibility[found.key]);
    }
    return visibility[norm] ?? true;
  });

  return selected.length > 0 ? selected : ['Nomor_Hak'];
}

/**
 * Parses an Excel or CSV file.
 */
export async function parseExcelFile(file: File): Promise<ParsedFileResult> {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array', cellDates: true, raw: false });

  // Use the first sheet
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    throw new Error(`File ${file.name} tidak memiliki sheet yang valid.`);
  }

  const worksheet = workbook.Sheets[firstSheetName];
  // Parse as array of arrays (AOA)
  const rawData: (string | number | null | undefined)[][] = XLSX.utils.sheet_to_json(worksheet, {
    header: 1,
    defval: '',
    blankrows: false,
  });

  if (!rawData || rawData.length === 0) {
    throw new Error(`File ${file.name} kosong atau tidak memiliki data.`);
  }

  // Find header row (usually row 0, but scan first 5 rows in case of title rows)
  let headerRowIndex = 0;
  for (let i = 0; i < Math.min(5, rawData.length); i++) {
    const row = rawData[i];
    if (row && row.some(cell => {
      const norm = normalizeHeader(String(cell || ''));
      return norm.includes('nomorhak') || norm.includes('suratukur') || norm.includes('nib') || norm.includes('luas');
    })) {
      headerRowIndex = i;
      break;
    }
  }

  const rawHeaders = (rawData[headerRowIndex] || []).map(cell => String(cell || '').trim());
  if (rawHeaders.length === 0) {
    throw new Error(`Header tidak ditemukan pada file ${file.name}`);
  }

  // Extract all valid rows (preserving all raw columns)
  const validRows: (string | number | null | undefined)[][] = [];
  for (let i = headerRowIndex + 1; i < rawData.length; i++) {
    const row = rawData[i];
    if (!row || row.length === 0) continue;
    // Check if entire row is empty
    const hasData = row.some(val => val !== null && val !== undefined && String(val).trim() !== '');
    if (!hasData) continue;
    validRows.push(row);
  }

  return {
    id: `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
    name: file.name,
    size: file.size,
    originalColumns: rawHeaders,
    allRows: validRows,
    rowCount: validRows.length,
  };
}

/**
 * Combines multiple parsed files into one consolidated dataset dynamically based on selected column visibility.
 */
export function mergeParsedFiles(
  files: ParsedFileResult[],
  visibility: Record<string, boolean> = DEFAULT_COLUMN_VISIBILITY
): {
  headers: string[];
  rows: (string | number | null | undefined)[][];
  totalRows: number;
} {
  if (files.length === 0) {
    return { headers: getMasterHeaders([], visibility), rows: [], totalRows: 0 };
  }

  // Use headers from first file or fallback
  const sampleHeaders = files.find(f => f.originalColumns.length > 0)?.originalColumns || [];
  const masterHeaders = getMasterHeaders(sampleHeaders, visibility);
  const mergedRows: (string | number | null | undefined)[][] = [];

  for (const file of files) {
    // Map columns by normalized header name
    const fileHeaderMap: Record<string, number> = {};
    file.originalColumns.forEach((h, idx) => {
      fileHeaderMap[normalizeHeader(h)] = idx;
    });

    for (const row of file.allRows) {
      const remappedRow = masterHeaders.map(targetHeader => {
        const normTarget = normalizeHeader(targetHeader);
        const colIdx = fileHeaderMap[normTarget];
        let val = colIdx !== undefined ? row[colIdx] ?? '' : '';

        // Normalize KW values to clean standard "KW X" format
        if (normTarget === 'kw' || normTarget.includes('kualitaswilayah')) {
          if (val !== '' && val !== null && val !== undefined) {
            val = normalizeKwString(val);
          }
        }
        return val;
      });
      mergedRows.push(remappedRow);
    }
  }

  // Find KW column index and sort rows: 4 -> 5 -> 6 -> 1 -> 2 -> 3
  const kwIndex = masterHeaders.findIndex(h => {
    const norm = normalizeHeader(h);
    return norm === 'kw' || norm.includes('kualitaswilayah');
  });

  if (kwIndex !== -1) {
    mergedRows.sort((a, b) => {
      const prioA = getKwPriority(a[kwIndex]);
      const prioB = getKwPriority(b[kwIndex]);
      return prioA - prioB;
    });
  }

  return {
    headers: masterHeaders,
    rows: mergedRows,
    totalRows: mergedRows.length,
  };
}

export interface DuplicateGroup {
  key: string;
  nomorHak: string;
  suratUkur: string;
  nib: string;
  count: number;
  rowIndices: number[]; // 1-based index in the merged table
}

export interface DuplicateDetectionResult {
  hasDuplicates: boolean;
  totalDuplicateRows: number;
  duplicateGroups: DuplicateGroup[];
  duplicateRowIndices: number[];
}

/**
 * Detects exact duplicates based on Nomor_Hak, Surat_Ukur, and NIB.
 * Only reports duplicates without modifying or deleting any rows.
 */
export function detectDuplicates(
  headers: string[],
  rows: (string | number | null | undefined)[][]
): DuplicateDetectionResult {
  const normHeaders = headers.map(normalizeHeader);
  const nomorHakIndex = normHeaders.findIndex(h => h.includes('nomorhak'));
  const suratUkurIndex = normHeaders.findIndex(h => h.includes('suratukur'));
  const nibIndex = normHeaders.findIndex(h => h.includes('nib'));

  if (nomorHakIndex === -1 && suratUkurIndex === -1 && nibIndex === -1) {
    return { hasDuplicates: false, totalDuplicateRows: 0, duplicateGroups: [], duplicateRowIndices: [] };
  }

  const clean = (val: any) => String(val ?? '').trim();
  const normVal = (val: any) => clean(val).toLowerCase();

  const map = new Map<string, {
    nomorHak: string;
    suratUkur: string;
    nib: string;
    rowIndices: number[];
  }>();

  rows.forEach((row, idx) => {
    const rawHak = nomorHakIndex !== -1 ? clean(row[nomorHakIndex]) : '';
    const rawSu = suratUkurIndex !== -1 ? clean(row[suratUkurIndex]) : '';
    const rawNib = nibIndex !== -1 ? clean(row[nibIndex]) : '';

    const normHak = normVal(rawHak);
    const normSu = normVal(rawSu);
    const normNib = normVal(rawNib);

    // Skip if all are empty or only dashes
    if (!normHak && !normSu && !normNib) return;
    if ((!normHak || normHak === '-') && (!normNib || normNib === '-')) return;

    // Composite unique key for exact duplicate
    const key = `${normHak}::${normSu}::${normNib}`;

    if (!map.has(key)) {
      map.set(key, {
        nomorHak: rawHak || '-',
        suratUkur: rawSu || '-',
        nib: rawNib || '-',
        rowIndices: [idx + 1],
      });
    } else {
      map.get(key)!.rowIndices.push(idx + 1);
    }
  });

  const duplicateGroups: DuplicateGroup[] = [];
  const duplicateRowIndices: number[] = [];
  let totalDuplicateRows = 0;

  for (const [key, group] of map.entries()) {
    if (group.rowIndices.length > 1) {
      duplicateGroups.push({
        key,
        nomorHak: group.nomorHak,
        suratUkur: group.suratUkur,
        nib: group.nib,
        count: group.rowIndices.length,
        rowIndices: group.rowIndices,
      });
      totalDuplicateRows += (group.rowIndices.length - 1);
      duplicateRowIndices.push(...group.rowIndices);
    }
  }

  return {
    hasDuplicates: duplicateGroups.length > 0,
    totalDuplicateRows,
    duplicateGroups,
    duplicateRowIndices,
  };
}

/**
 * Export consolidated data to .xlsx file with formatting and auto column width
 */
export function downloadMergedExcel(
  headers: string[],
  rows: (string | number | null | undefined)[][],
  customFileName: string
): void {
  const fullData = [headers, ...rows];
  const worksheet = XLSX.utils.aoa_to_sheet(fullData);

  // Auto-fit column widths
  const colWidths = headers.map((colName, colIdx) => {
    let maxLength = String(colName).length;
    for (let r = 0; r < Math.min(rows.length, 100); r++) {
      const val = rows[r][colIdx];
      if (val !== undefined && val !== null) {
        maxLength = Math.max(maxLength, String(val).length);
      }
    }
    return { wch: Math.min(Math.max(maxLength + 3, 12), 40) };
  });
  worksheet['!cols'] = colWidths;

  // Add autofilter range
  const lastColLetter = XLSX.utils.encode_col(headers.length - 1);
  worksheet['!autofilter'] = { ref: `A1:${lastColLetter}${rows.length + 1}` };

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Data_Gabungan');

  let sanitizedName = (customFileName || 'Hasil_Gabungan_Excel').trim();
  if (!sanitizedName.toLowerCase().endsWith('.xlsx')) {
    sanitizedName += '.xlsx';
  }

  XLSX.writeFile(workbook, sanitizedName);
}

/**
 * Export consolidated data to PDF file (landscape format)
 * Synchronized with the web preview table row count per page.
 */
export function downloadMergedPdf(
  headers: string[],
  rows: (string | number | null | undefined)[][],
  customFileName: string,
  rowsPerPage: number = 20
): void {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  let sanitizedName = (customFileName || 'Hasil_Gabungan_Excel').trim();
  if (sanitizedName.toLowerCase().endsWith('.xlsx')) {
    sanitizedName = sanitizedName.substring(0, sanitizedName.length - 5);
  }
  if (!sanitizedName.toLowerCase().endsWith('.pdf')) {
    sanitizedName += '.pdf';
  }

  // Ensure rows are sorted by KW priority: 4 -> 5 -> 6 -> 1 -> 2 -> 3
  const kwIndex = headers.findIndex(h => {
    const norm = normalizeHeader(h);
    return norm === 'kw' || norm.includes('kualitaswilayah');
  });

  const sortedRows = [...rows];
  if (kwIndex !== -1) {
    sortedRows.sort((a, b) => {
      const prioA = getKwPriority(a[kwIndex]);
      const prioB = getKwPriority(b[kwIndex]);
      return prioA - prioB;
    });
  }

  // Batas aman baris per halaman pada A4 Landscape (maksimal 25 agar tidak tumpah ke halaman berikutnya)
  const effectiveRowsPerPage = Math.min(Math.max(rowsPerPage, 5), 25);
  const totalPages = Math.max(1, Math.ceil(sortedRows.length / effectiveRowsPerPage));
  const titleText = (customFileName || 'Hasil_Gabungan_Excel').replace(/\.xlsx$/i, '');
  const dateStr = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  for (let pageIdx = 0; pageIdx < totalPages; pageIdx++) {
    if (pageIdx > 0) {
      doc.addPage();
    }

    const startRowIdx = pageIdx * effectiveRowsPerPage;
    const endRowIdx = Math.min(startRowIdx + effectiveRowsPerPage, sortedRows.length);
    const pageRows = sortedRows.slice(startRowIdx, endRowIdx);

    // Header Title (konsisten di setiap halaman)
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 35, 64); // Deep Navy Clearbit (#1E2340)
    doc.text(titleText, 14, 13);

    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(82, 91, 118); // Slate (#525B76)
    doc.text(
      `Waktu Cetak: ${dateStr} | Total: ${sortedRows.length.toLocaleString('id-ID')} Baris`,
      14,
      18
    );

    // Brand blue accent line under title
    doc.setDrawColor(59, 91, 255); // Primary Blue (#3B5BFF)
    doc.setLineWidth(0.4);
    doc.line(14, 20.5, doc.internal.pageSize.getWidth() - 14, 20.5);

    // Table slice untuk halaman ini (sama persis dengan tampilan preview di web)
    autoTable(doc, {
      startY: 23,
      head: [headers],
      body: pageRows.map(row => row.map(cell => (cell !== null && cell !== undefined ? String(cell) : '-'))),
      theme: 'grid',
      headStyles: {
        fillColor: [30, 35, 64], // Deep Navy (#1E2340)
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: headers.length > 8 ? 7 : 8,
        halign: 'left',
      },
      bodyStyles: {
        fontSize: headers.length > 8 ? 6.5 : 7.5,
        textColor: [30, 35, 64],
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252], // Cool Slate (#F8FAFC)
      },
      styles: {
        cellPadding: headers.length > 8 ? 1.2 : 1.6,
        overflow: 'linebreak',
        lineColor: [226, 232, 240], // Subtle Border (#E2E8F0)
        lineWidth: 0.2,
      },
      margin: { top: 23, left: 14, right: 14, bottom: 12 },
    });

    // Page footer: sinkron dengan baris yang ditampilkan di web
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(130, 140, 160);

    const rangeText = `Menampilkan baris ${startRowIdx + 1} s/d ${endRowIdx} dari ${sortedRows.length.toLocaleString('id-ID')} baris total`;
    doc.text(rangeText, 14, doc.internal.pageSize.getHeight() - 6);

    const pageText = `Halaman ${pageIdx + 1} dari ${totalPages}`;
    doc.text(
      pageText,
      doc.internal.pageSize.getWidth() - 14 - doc.getTextWidth(pageText),
      doc.internal.pageSize.getHeight() - 6
    );
  }

  doc.save(sanitizedName);
}

/**
 * Generates dummy sample Excel data for user testing
 */
export function createDemoFiles(): File[] {
  const dummyHeaders = [
    'Nomor_Hak',
    'Surat_Ukur',
    'NIB',
    'Luas',
    'Produk',
    'Luas_Peta',
    'Validator_Tekstual',
    'Validator_Peta',
    'Blokir_Internal',
    'KW',
    'Pemilik_Pertama',
    'Pemilik_Akhir',
    'Tipe_Hak',
  ];

  const file1Rows = [
    ['01234', '00123/2021', '02.01.03.01.01234', '350', 'Rutin', '352.5', 'Admin1', 'ValPeta2', 'Tidak Ada', 'KW 4', 'Budi Santoso', 'Budi Santoso', 'Hak Milik'],
    ['01235', '00124/2021', '02.01.03.01.01235', '420', 'PTSL', '419.0', 'Admin2', 'ValPeta1', 'Blokir Internal', 'KW 5', 'Siti Aminah', 'Ahmad Dani', 'Hak Guna Bangunan'],
    ['01236', '00125/2021', '02.01.03.01.01236', '180', 'Rutin', '180.0', 'Admin1', 'ValPeta1', 'Tidak Ada', 'KW 1', 'Joko Widodo', 'Joko Widodo', 'Hak Milik'],
  ];

  const file2Rows = [
    ['02451', '00341/2022', '02.01.03.02.02451', '500', 'PTSL', '501.2', 'Admin3', 'ValPeta3', 'Tidak Ada', 'KW 6', 'Hendra Setiawan', 'Hendra Setiawan', 'Hak Pakai'],
    ['02452', '00342/2022', '02.01.03.02.02452', '275', 'Rutin', '274.8', 'Admin1', 'ValPeta2', 'Tidak Ada', 'KW 3', 'Megawati', 'Rian Ardianto', 'Hak Milik'],
  ];

  const file3Rows = [
    ['03110', '00490/2023', '02.01.03.03.03110', '650', 'Redistribusi', '650.0', 'Admin2', 'ValPeta1', 'Tidak Ada', 'KW 4', 'Surya Paloh', 'Surya Paloh', 'Hak Milik'],
    ['03111', '00491/2023', '02.01.03.03.03111', '120', 'Rutin', '120.5', 'Admin4', 'ValPeta2', 'Tidak Ada', 'KW 2', 'Ridwan Kamil', 'Atalia Praratya', 'Hak Guna Bangunan'],
    ['03112', '00492/2023', '02.01.03.03.03112', '890', 'PTSL', '889.3', 'Admin1', 'ValPeta3', 'Tidak Ada', 'KW 5', 'Anies Baswedan', 'Anies Baswedan', 'Hak Milik'],
  ];

  const createExcelFile = (name: string, rows: (string | number)[][]): File => {
    const ws = XLSX.utils.aoa_to_sheet([dummyHeaders, ...rows]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    const out = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    return new File([out], name, { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  };

  return [
    createExcelFile('Data_Kecamatan_Medan_Barat.xlsx', file1Rows),
    createExcelFile('Data_Kecamatan_Medan_Kota.xlsx', file2Rows),
    createExcelFile('Data_Kecamatan_Medan_Timur.xlsx', file3Rows),
  ];
}
