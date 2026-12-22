import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Download,
  ExternalLink,
  Eye,
  FileSpreadsheet,
  Image as ImageIcon,
  Search,
  Table2,
  X,
} from 'lucide-react';
import { GOOGLE_SHEETS_SOURCES } from '../../data/reportData';
import {
  LichSuRow,
  SHEET_DOWNLOAD_URLS,
  SHEETS_DATA,
} from '../../data/sheets';
import {
  LightboxPayload,
  SectionHeader,
  SourceCaption,
  ZoomableImage,
} from '../ui';

interface SectionProps {
  onNavigate: (id: string) => void;
  onZoom: (payload: LightboxPayload) => void;
}

const SHEET_META_MAP: Record<
  string,
  {
    key: 'keHoach' | 'khoSp' | 'spChuDe' | 'lichSu';
    displayName: string;
    count: number;
    fileName: string;
    downloadUrl: string;
    extraNote?: string;
  }
> = {
  'ke-hoach': {
    key: 'keHoach',
    displayName: 'KẾ HOẠCH BÀI VIẾT - LED HIỆP TÂN',
    count: SHEETS_DATA.keHoach.length,
    fileName: 'KE_HOACH_BAI_VIET_LED_HIEP_TAN.csv',
    downloadUrl: SHEET_DOWNLOAD_URLS.keHoach,
  },
  'kho-sp': {
    key: 'khoSp',
    displayName: 'KHO SẢN PHẨM - LED HIỆP TÂN',
    count: SHEETS_DATA.khoSp.length,
    fileName: 'KHO_SAN_PHAM_LED_HIEP_TAN.csv',
    downloadUrl: SHEET_DOWNLOAD_URLS.khoSp,
    extraNote:
      'Chứa đầy đủ 30 mã sản phẩm LED kèm link ảnh và trang sản phẩm gốc trên ledhieptan.com.',
  },
  'sp-chu-de': {
    key: 'spChuDe',
    displayName: 'SẢN PHẨM THEO CHỦ ĐỀ - LED HIỆP TÂN',
    count: SHEETS_DATA.spChuDe.length,
    fileName: 'SAN_PHAM_THEO_CHU_DE_LED_HIEP_TAN.csv',
    downloadUrl: SHEET_DOWNLOAD_URLS.spChuDe,
    extraNote:
      'Bảng ánh xạ đầy đủ cho 30 chủ đề BV01–BV30 (55 lượt Sản phẩm chính, 12 lượt Sản phẩm phụ). Nhấn vào mã SP để tra cứu nhanh ở Sheet Kho sản phẩm.',
  },
  'lich-su': {
    key: 'lichSu',
    displayName: 'LỊCH SỬ BÀI VIẾT - LED HIỆP TÂN',
    count: SHEETS_DATA.lichSu.length,
    fileName: 'LICH_SU_BAI_VIET_LED_HIEP_TAN.csv',
    downloadUrl: SHEET_DOWNLOAD_URLS.lichSu,
    extraNote:
      'Tệp dữ liệu gốc gồm 30 bài BV01–BV30 (16 ĐÃ DUYỆT, 14 KHÔNG DUYỆT), khớp hoàn toàn với tổng kết Bảng 5 trong báo cáo (16 duyệt / 14 không được duyệt).',
  },
};

const getStatusBadgeClass = (status: string) => {
  if (status === 'ĐÃ DUYỆT') {
    return 'text-emerald-700 bg-emerald-50 border-emerald-200';
  }
  if (status === 'KHÔNG DUYỆT') {
    return 'text-rose-700 bg-rose-50 border-rose-200';
  }
  return 'text-amber-700 bg-amber-50 border-amber-200';
};

export const ModelOverviewView: React.FC<SectionProps> = ({
  onZoom,
  onNavigate,
}) => {
  const [activeSheetId, setActiveSheetId] = useState(
    GOOGLE_SHEETS_SOURCES[0].id
  );
  const [viewMode, setViewMode] = useState<'table' | 'screenshot'>('table');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedPost, setSelectedPost] = useState<LichSuRow | null>(null);

  const activeSheet =
    GOOGLE_SHEETS_SOURCES.find((s) => s.id === activeSheetId) ??
    GOOGLE_SHEETS_SOURCES[0];
  const meta = SHEET_META_MAP[activeSheet.id];

  const q = search.trim().toLowerCase();

  const statusCounts = useMemo(() => {
    const counts = { approved: 0, rejected: 0, draft: 0 };
    for (const r of SHEETS_DATA.lichSu) {
      if (r['Trạng thái'] === 'ĐÃ DUYỆT') counts.approved += 1;
      else if (r['Trạng thái'] === 'KHÔNG DUYỆT') counts.rejected += 1;
      else counts.draft += 1;
    }
    return counts;
  }, []);

  const filteredKeHoach = useMemo(
    () =>
      SHEETS_DATA.keHoach.filter(
        (r) =>
          !q ||
          r['Mã Bài'].toLowerCase().includes(q) ||
          r['Chủ Đề'].toLowerCase().includes(q) ||
          r['Mục Tiêu'].toLowerCase().includes(q) ||
          r['Đối Tượng'].toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredKhoSp = useMemo(
    () =>
      SHEETS_DATA.khoSp.filter(
        (r) =>
          !q ||
          r['Mã SP'].toLowerCase().includes(q) ||
          r['Tên SP'].toLowerCase().includes(q) ||
          r['Nhóm SP'].toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredSpChuDe = useMemo(
    () =>
      SHEETS_DATA.spChuDe.filter(
        (r) =>
          !q ||
          r['Mã bài'].toLowerCase().includes(q) ||
          r['Mã SP'].toLowerCase().includes(q) ||
          r['Vai trò trong bài'].toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredLichSu = useMemo(
    () =>
      SHEETS_DATA.lichSu.filter((r) => {
        const matchStatus =
          statusFilter === 'ALL' || r['Trạng thái'] === statusFilter;
        const matchQuery =
          !q ||
          r['Mã bài'].toLowerCase().includes(q) ||
          r['Mã SP'].toLowerCase().includes(q) ||
          r['Tiêu đề'].toLowerCase().includes(q) ||
          r['Chủ đề'].toLowerCase().includes(q) ||
          r['Trạng thái'].toLowerCase().includes(q);
        return matchStatus && matchQuery;
      }),
    [q, statusFilter]
  );

  const jumpToSheet = (sheetId: string, query: string) => {
    setActiveSheetId(sheetId);
    setViewMode('table');
    setStatusFilter('ALL');
    setSearch(query);
  };

  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        sectionTag="Giải pháp · Dữ liệu đầu vào"
        title="Tổng quan mô hình & 4 bảng dữ liệu Google Sheets"
        lead="Liên kết trực tiếp đến 4 file dữ liệu thực tế của LED HIỆP TÂN. Nhấn vào từng thẻ để xem & lọc dữ liệu liên kết giữa các sheet, đọc toàn văn bài viết, mở link sản phẩm hoặc tải file CSV gốc."
      />

      {/* Interactive 4-sheet tabs with direct download/open link */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {GOOGLE_SHEETS_SOURCES.map((sheet, idx) => {
          const active = sheet.id === activeSheetId;
          const m = SHEET_META_MAP[sheet.id];
          return (
            <div
              key={sheet.id}
              role="button"
              tabIndex={0}
              onClick={() => {
                setActiveSheetId(sheet.id);
                setSearch('');
                setStatusFilter('ALL');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveSheetId(sheet.id);
                  setSearch('');
                  setStatusFilter('ALL');
                }
              }}
              className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                active
                  ? 'border-emerald-600 bg-emerald-600 text-white shadow-md'
                  : 'border-slate-200 bg-white text-slate-900 hover:border-emerald-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      active ? 'text-emerald-100' : 'text-emerald-600'
                    }`}
                  >
                    Sheet 0{idx + 1}
                  </span>
                  <FileSpreadsheet
                    className={`h-4 w-4 ${
                      active ? 'text-emerald-100' : 'text-emerald-600'
                    }`}
                  />
                </div>
                <div className="mt-1.5 font-display text-sm font-bold leading-snug">
                  {sheet.name}
                </div>
                <div
                  className={`mt-1 text-xs tabular-nums ${
                    active ? 'text-emerald-50' : 'text-slate-500'
                  }`}
                >
                  {m.count} dòng · {sheet.columns.length} cột
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-current/15 pt-2.5">
                <span
                  className={`text-[11px] font-medium ${
                    active ? 'text-emerald-50' : 'text-slate-500'
                  }`}
                >
                  {active ? 'Đang mở bảng' : 'Xem bảng dữ liệu'}
                </span>
                <a
                  href={m.downloadUrl}
                  download={m.fileName}
                  onClick={(e) => e.stopPropagation()}
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold underline-offset-2 hover:underline ${
                    active ? 'text-white' : 'text-emerald-700'
                  }`}
                  title={`Tải file ${m.fileName}`}
                >
                  <Download className="h-3 w-3" />
                  Tải CSV
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Sheet Explorer Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/70 px-5 py-4">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {meta.displayName}
            </h2>
            <p className="mt-0.5 max-w-2xl text-xs text-slate-600">
              {activeSheet.purpose}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Switch Table / Original Screenshot */}
            <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'table'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Table2 className="h-3.5 w-3.5" />
                Dữ liệu bảng
              </button>
              <button
                type="button"
                onClick={() => setViewMode('screenshot')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'screenshot'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                Ảnh chụp gốc
              </button>
            </div>

            <a
              href={meta.downloadUrl}
              download={meta.fileName}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              Mở / Tải CSV
            </a>
          </div>
        </div>

        {meta.extraNote && (
          <div className="border-b border-amber-100 bg-amber-50/70 px-5 py-2.5 text-xs text-amber-900">
            <strong>Lưu ý dữ liệu:</strong> {meta.extraNote}
          </div>
        )}

        {viewMode === 'screenshot' ? (
          <div className="p-6">
            <ZoomableImage
              src={activeSheet.image}
              alt={`Ảnh chụp thực tế ${activeSheet.name}`}
              caption={activeSheet.figLabel}
              aspectClass="aspect-[16/9]"
              onZoom={onZoom}
            />
          </div>
        ) : (
          <div>
            {/* Live Search + Status Filter Chips (for Lịch sử bài viết) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-3">
              <div className="flex flex-wrap items-center gap-2.5 flex-1">
                <div className="relative w-full sm:max-w-xs">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Tìm mã bài, mã SP, tiêu đề, trạng thái..."
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                {activeSheet.id === 'lich-su' && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {[
                      {
                        value: 'ALL',
                        label: `Tất cả (${SHEETS_DATA.lichSu.length})`,
                      },
                      {
                        value: 'ĐÃ DUYỆT',
                        label: `Đã duyệt (${statusCounts.approved})`,
                      },
                      {
                        value: 'KHÔNG DUYỆT',
                        label: `Không duyệt (${statusCounts.rejected})`,
                      },
                      ...(statusCounts.draft > 0
                        ? [
                            {
                              value: 'BẢN NHÁP – CHƯA DUYỆT',
                              label: `Bản nháp (${statusCounts.draft})`,
                            },
                          ]
                        : []),
                    ].map((chip) => {
                      const active = statusFilter === chip.value;
                      return (
                        <button
                          key={chip.value}
                          type="button"
                          onClick={() => setStatusFilter(chip.value)}
                          className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                            active
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-slate-900'
                          }`}
                        >
                          {chip.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                {activeSheet.id === 'ke-hoach' &&
                  `${filteredKeHoach.length} / ${SHEETS_DATA.keHoach.length} dòng`}
                {activeSheet.id === 'kho-sp' &&
                  `${filteredKhoSp.length} / ${SHEETS_DATA.khoSp.length} sản phẩm`}
                {activeSheet.id === 'sp-chu-de' &&
                  `${filteredSpChuDe.length} / ${SHEETS_DATA.spChuDe.length} liên kết`}
                {activeSheet.id === 'lich-su' &&
                  `${filteredLichSu.length} / ${SHEETS_DATA.lichSu.length} bài`}
              </span>
            </div>

            {/* Table Content */}
            <div className="thin-scroll max-h-[440px] overflow-auto">
              {activeSheet.id === 'ke-hoach' && (
                <table className="w-full min-w-[820px] text-left text-xs">
                  <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                    <tr>
                      <th className="w-24 px-4 py-2.5">Mã Bài</th>
                      <th className="px-4 py-2.5">Chủ Đề</th>
                      <th className="w-36 px-4 py-2.5">Mục Tiêu</th>
                      <th className="w-40 px-4 py-2.5">Đối Tượng</th>
                      <th className="px-4 py-2.5">Thông Điệp</th>
                      <th className="w-28 px-4 py-2.5 text-right">Liên kết</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredKeHoach.map((r) => (
                      <tr key={r['Mã Bài']} className="hover:bg-slate-50/80">
                        <td className="px-4 py-2.5 font-mono font-semibold text-blue-700">
                          {r['Mã Bài']}
                        </td>
                        <td className="px-4 py-2.5 font-medium text-slate-900">
                          {r['Chủ Đề']}
                        </td>
                        <td className="px-4 py-2.5 text-slate-600">
                          {r['Mục Tiêu']}
                        </td>
                        <td className="px-4 py-2.5 text-slate-600">
                          {r['Đối Tượng']}
                        </td>
                        <td className="px-4 py-2.5 text-slate-600">
                          {r['Thông Điệp']}
                        </td>
                        <td className="px-4 py-2.5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() =>
                              jumpToSheet('sp-chu-de', r['Mã Bài'])
                            }
                            className="mr-2 font-semibold text-emerald-700 hover:underline"
                            title="Xem sản phẩm liên kết"
                          >
                            SP
                          </button>
                          <button
                            type="button"
                            onClick={() => jumpToSheet('lich-su', r['Mã Bài'])}
                            className="font-semibold text-blue-700 hover:text-orange-600 hover:underline"
                            title="Xem bài viết đã tạo"
                          >
                            Bài viết
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {activeSheet.id === 'kho-sp' && (
                <table className="w-full min-w-[820px] text-left text-xs">
                  <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                    <tr>
                      <th className="w-16 px-4 py-2.5">Ảnh</th>
                      <th className="w-28 px-4 py-2.5">Mã SP</th>
                      <th className="px-4 py-2.5">Tên sản phẩm</th>
                      <th className="w-40 px-4 py-2.5">Nhóm SP</th>
                      <th className="px-4 py-2.5">Đặc điểm chính</th>
                      <th className="w-24 px-4 py-2.5 text-right">Website</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredKhoSp.map((r) => (
                      <tr key={r['Mã SP']} className="hover:bg-slate-50/80">
                        <td className="px-4 py-2">
                          <img
                            src={r['Hình ảnh']}
                            alt={r['Tên SP']}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onClick={() =>
                              onZoom({
                                src: r['Hình ảnh'],
                                title: `${r['Mã SP']} – ${r['Tên SP']}`,
                                caption: `${r['Nhóm SP']} · Nguồn: ledhieptan.com`,
                              })
                            }
                            className="h-10 w-10 cursor-zoom-in rounded-md border border-slate-200 bg-white object-cover"
                          />
                        </td>
                        <td className="px-4 py-2.5 font-mono font-semibold text-blue-700">
                          {r['Mã SP']}
                        </td>
                        <td className="px-4 py-2.5 font-medium text-slate-900">
                          {r['Tên SP']}
                        </td>
                        <td className="px-4 py-2.5 text-slate-600">
                          {r['Nhóm SP']}
                        </td>
                        <td
                          className="max-w-xs truncate px-4 py-2.5 text-slate-600"
                          title={r['Đặc điểm']}
                        >
                          {r['Đặc điểm']}
                        </td>
                        <td className="px-4 py-2.5 text-right">
                          <a
                            href={r['Link SP']}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-orange-600 hover:text-orange-700"
                          >
                            Xem <ExternalLink className="h-3 w-3" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {activeSheet.id === 'sp-chu-de' && (
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                    <tr>
                      <th className="w-28 px-4 py-2.5">Mã bài</th>
                      <th className="w-36 px-4 py-2.5">Mã SP</th>
                      <th className="px-4 py-2.5">Vai trò trong bài</th>
                      <th className="w-32 px-4 py-2.5 text-right">Tra cứu</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredSpChuDe.map((r, i) => (
                      <tr
                        key={`${r['Mã bài']}-${r['Mã SP']}-${i}`}
                        className="hover:bg-slate-50/80"
                      >
                        <td className="px-4 py-2.5">
                          <button
                            type="button"
                            onClick={() => jumpToSheet('ke-hoach', r['Mã bài'])}
                            className="font-mono font-semibold text-blue-700 hover:underline"
                          >
                            {r['Mã bài']}
                          </button>
                        </td>
                        <td className="px-4 py-2.5">
                          <button
                            type="button"
                            onClick={() => jumpToSheet('kho-sp', r['Mã SP'])}
                            className="font-mono font-semibold text-slate-800 hover:text-orange-600 hover:underline"
                          >
                            {r['Mã SP']}
                          </button>
                        </td>
                        <td className="px-4 py-2.5">
                          <span
                            className={`font-medium ${
                              r['Vai trò trong bài'].includes('chính')
                                ? 'text-emerald-700'
                                : 'text-slate-600'
                            }`}
                          >
                            {r['Vai trò trong bài']}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-right">
                          <button
                            type="button"
                            onClick={() => jumpToSheet('kho-sp', r['Mã SP'])}
                            className="font-semibold text-emerald-700 hover:underline"
                          >
                            Xem SP
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {activeSheet.id === 'lich-su' && (
                <table className="w-full min-w-[820px] text-left text-xs">
                  <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                    <tr>
                      <th className="w-20 px-4 py-2.5">Mã bài</th>
                      <th className="w-32 px-4 py-2.5">Mã SP</th>
                      <th className="px-4 py-2.5">Tiêu đề bài viết</th>
                      <th className="w-44 px-4 py-2.5">Trạng thái</th>
                      <th className="w-24 px-4 py-2.5 text-right">Nội dung</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredLichSu.map((r, i) => (
                      <tr
                        key={`${r['Mã bài']}-${r['Mã SP']}-${i}`}
                        className="hover:bg-slate-50/80"
                      >
                        <td className="px-4 py-2.5 font-mono font-semibold text-blue-700">
                          {r['Mã bài']}
                        </td>
                        <td
                          className="max-w-[140px] truncate px-4 py-2.5 font-mono text-slate-700"
                          title={r['Mã SP']}
                        >
                          {r['Mã SP']}
                        </td>
                        <td className="px-4 py-2.5 font-medium text-slate-900">
                          {r['Tiêu đề']}
                        </td>
                        <td className="px-4 py-2.5">
                          <span
                            className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${getStatusBadgeClass(
                              r['Trạng thái']
                            )}`}
                          >
                            {r['Trạng thái']}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedPost(r)}
                            className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-orange-600"
                          >
                            <Eye className="h-3.5 w-3.5" /> Đọc
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Overall workflow image + next CTA */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-semibold text-slate-900">
            Luồng kết nối 4 bảng Google Sheets với Make AI
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('workflow-make')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-orange-600"
          >
            Xem chi tiết 10 bước Make AI
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <ZoomableImage
          src="/assets/aistudio/image_1cfc568a.png"
          alt="Sơ đồ quy trình tự động tạo bài viết với Make AI"
          caption="Sơ đồ quy trình tự động tạo bài viết với Make AI"
          aspectClass="aspect-[2/1]"
          onZoom={onZoom}
          bgClass="bg-white"
        />
      </div>

      {/* Article full text modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedPost(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold text-blue-700">
                  <span>{selectedPost['Mã bài']}</span>
                  <span className="text-slate-300">·</span>
                  <span className="text-slate-600">{selectedPost['Mã SP']}</span>
                  <span
                    className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold ${getStatusBadgeClass(
                      selectedPost['Trạng thái']
                    )}`}
                  >
                    {selectedPost['Trạng thái']}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
                  {selectedPost['Tiêu đề']}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                aria-label="Đóng"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="thin-scroll space-y-4 overflow-y-auto px-5 py-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
                <strong>Góc khai thác:</strong> {selectedPost['Góc khai thác']}
              </div>
              <div className="whitespace-pre-line text-sm leading-relaxed text-slate-800">
                {selectedPost['Nội dung']}
              </div>
            </div>
          </div>
        </div>
      )}

      <SourceCaption>
        Nguồn: 4 tệp Google Sheets LED HIỆP TÂN do sinh viên Phạm Tuyết Nhi cung cấp (Kế hoạch bài viết, Kho sản phẩm, Sản phẩm theo chủ đề, Lịch sử bài viết) &amp; Hình 15–19 (tr. 28–32).
      </SourceCaption>
    </div>
  );
};
