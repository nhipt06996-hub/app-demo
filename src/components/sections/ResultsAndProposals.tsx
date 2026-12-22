import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FolderKanban,
  Globe,
  Layers,
  MessageSquareText,
  RotateCcw,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ACADEMIC_REFERENCES,
  APPROVAL_PIE_DATA,
  EVALUATION_TABLE_5,
  GALLERY_ITEMS,
  PRODUCTIVITY_DATA,
  PROJECT_INFO,
  PUBLISH_STATUS_DATA,
  REJECTION_TABLE_6,
} from '../../data/reportData';
import {
  PRODUCT_CATALOG_URL,
  SHEETS_DATA,
  SHEET_DOWNLOAD_URLS,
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

export const ResultsSummaryView: React.FC<SectionProps> = ({ onZoom }) => {
  const [filter, setFilter] = useState<string>('Tất cả');
  const categories = ['Tất cả', 'Bài đăng Fanpage', 'Thiết kế Canva', 'Nội dung & Drive'];

  const filtered =
    filter === 'Tất cả'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const kpis = [
    { value: '15', unit: 'TUẦN', label: 'Thời gian thực tập', sub: '14/09 – 26/12/2026', dark: true },
    { value: '30', unit: 'BÀI', label: 'Bài viết thử nghiệm', sub: 'Tạo bởi Gemini AI', dark: false },
    { value: '16', unit: 'BÀI', label: 'Được phê duyệt', sub: '53,33% · Đã đăng 9 bài', accent: 'emerald' as const },
    { value: '14', unit: 'BÀI', label: 'Không được duyệt', sub: '46,67% tổng thử nghiệm', accent: 'rose' as const },
    { value: '16', unit: 'HÌNH', label: 'Hình ảnh hoàn thành', sub: '16 lượt chỉnh sửa Canva', accent: 'orange' as const },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        sectionTag="Kết quả"
        title="Kết quả thực hiện & Thư viện ấn phẩm thực tế"
        lead="Tổng hợp các chỉ số thực tế sau 15 tuần triển khai quy trình Make AI kết hợp Gemini và Canva cho thương hiệu LED Hiệp Tân."
      />

      {/* 5 Bold KPI Cards */}
      <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {kpis.map((kpi) => {
          let cls = 'bg-white border border-slate-200 text-slate-900';
          let numCls = 'text-slate-900';
          let unitCls = 'text-blue-600';
          let subCls = 'text-slate-500';
          if (kpi.dark) {
            cls = 'bg-navy-900 text-white border border-navy-800';
            numCls = 'text-white';
            unitCls = 'text-orange-400';
            subCls = 'text-slate-400';
          } else if (kpi.accent === 'emerald') {
            cls = 'bg-emerald-50/80 border border-emerald-200 text-emerald-950';
            numCls = 'text-emerald-700';
            unitCls = 'text-emerald-600';
            subCls = 'text-emerald-800/80';
          } else if (kpi.accent === 'rose') {
            cls = 'bg-rose-50/80 border border-rose-200 text-rose-950';
            numCls = 'text-rose-700';
            unitCls = 'text-rose-600';
            subCls = 'text-rose-800/80';
          } else if (kpi.accent === 'orange') {
            cls = 'bg-orange-50/80 border border-orange-200 text-orange-950';
            numCls = 'text-orange-600';
            unitCls = 'text-orange-500';
            subCls = 'text-orange-800/80';
          }

          return (
            <div key={kpi.label} className={`rounded-2xl p-5 ${cls}`}>
              <div className="flex items-baseline gap-1.5">
                <span className={`font-mono text-4xl font-bold tracking-tight tabular-nums ${numCls}`}>
                  {kpi.value}
                </span>
                <span className={`font-display text-xs font-bold tracking-wider ${unitCls}`}>
                  {kpi.unit}
                </span>
              </div>
              <div className="mt-2 font-display text-sm font-semibold leading-snug">
                {kpi.label}
              </div>
              <div className={`mt-1 text-xs ${subCls}`}>{kpi.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Gallery Header + Interactive Filter */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Gallery bài đăng & hình ảnh thực tế trong báo cáo
          </h2>
          <p className="text-xs text-slate-500">
            Nhấn vào từng hình ảnh để phóng to kiểm tra chi tiết thiết kế và nội dung
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === cat
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
          >
            <div className="p-3 pb-0">
              <ZoomableImage
                src={item.image}
                alt={item.title}
                caption={undefined}
                aspectClass="aspect-[4/3]"
                imgClass="object-cover object-top"
                onZoom={(p) => onZoom({ ...p, caption: item.figLabel })}
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <div className="text-[11px] font-semibold text-orange-600">
                  {item.category}
                </div>
                <h3 className="mt-1 font-display text-sm font-bold text-slate-900 leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
              <div className="mt-3 border-t border-slate-100 pt-2 text-[11px] text-slate-500">
                {item.figLabel}
              </div>
            </div>
          </article>
        ))}
      </div>

      <SourceCaption>
        Nguồn: Bảng 5 (tr. 57) và các Hình 10, 41, 44, 45, 46, 47 – Báo cáo thực tập tốt nghiệp (2026).
      </SourceCaption>
    </div>
  );
};

export const ResultsMetricsView: React.FC = () => (
  <div className="mx-auto max-w-6xl">
    <SectionHeader
      sectionTag="Kết quả"
      title="Số liệu đánh giá & Phân tích năng suất"
      lead="Phân biệt rõ số liệu thực tế đo nhận trong 15 tuần thử nghiệm và mức năng suất ước tính được ghi nhận trong Bảng 5 của báo cáo."
    />

    {/* Charts Trio */}
    <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Pie 1: Approval */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-base font-bold text-slate-900">
          Kết quả phê duyệt (30 bài viết)
        </h2>
        <p className="text-xs text-slate-500">Số liệu thực tế thử nghiệm</p>
        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={APPROVAL_PIE_DATA}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={78}
                paddingAngle={3}
              >
                {APPROVAL_PIE_DATA.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  border: 'none',
                  borderRadius: '10px',
                  color: '#fff',
                  fontSize: '12px',
                }}
                formatter={(val, name) => {
                  const pct = Number(val) === 16 ? '53,33%' : '46,67%';
                  return [`${val ?? 0} bài (${pct})`, String(name ?? '')];
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 space-y-1.5 text-xs">
          {APPROVAL_PIE_DATA.map((d) => (
            <div key={d.name} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-700">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: d.color }} />
                {d.name}
              </span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {d.value} bài · {d.pct}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Pie 2: Published vs pending among 16 approved */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-base font-bold text-slate-900">
          Trạng thái đăng tải (16 bài duyệt)
        </h2>
        <p className="text-xs text-slate-500">Số liệu thực tế từ Bảng 5</p>
        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={PUBLISH_STATUS_DATA}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={78}
                paddingAngle={3}
              >
                {PUBLISH_STATUS_DATA.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  border: 'none',
                  borderRadius: '10px',
                  color: '#fff',
                  fontSize: '12px',
                }}
                formatter={(val, name) => {
                  const pct = Number(val) === 9 ? '56,25%' : '43,75%';
                  return [`${val ?? 0} bài (${pct})`, String(name ?? '')];
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 space-y-1.5 text-xs">
          {PUBLISH_STATUS_DATA.map((d) => (
            <div key={d.name} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-700">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: d.color }} />
                {d.name}
              </span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {d.value} bài · {d.pct}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bar: Estimated productivity */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-base font-bold text-slate-900">
          So sánh năng suất (Ước tính)
        </h2>
        <p className="text-xs text-amber-700 font-medium">
          Mức ước tính – không phải đo lường thực nghiệm
        </p>
        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={PRODUCTIVITY_DATA} margin={{ top: 20, right: 12, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="method" tick={{ fill: '#334155', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} domain={[0, 4]} tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: '#F1F5F9' }}
                contentStyle={{
                  backgroundColor: '#0F172A',
                  border: 'none',
                  borderRadius: '10px',
                  color: '#fff',
                  fontSize: '12px',
                }}
                formatter={(val) => [`~${val ?? 0} bài / ngày (ước tính)`, 'Năng suất']}
              />
              <Bar dataKey="articlesPerDay" radius={[8, 8, 0, 0]} maxBarSize={64}>
                {PRODUCTIVITY_DATA.map((entry) => (
                  <Cell key={entry.method} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-900 border border-amber-200/70">
          Báo cáo ước tính: thủ công <strong>~1 bài/ngày</strong>; Make + AI có thể hỗ trợ <strong>~3 bài/ngày</strong>.
        </div>
      </div>
    </div>

    {/* Complete Bảng 5 */}
    <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 px-6 py-4">
        <h3 className="font-display text-base font-bold text-slate-900">
          Bảng 5 – Đánh giá kết quả thực hiện
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-xs text-slate-500">
            <tr>
              <th className="px-5 py-3 text-left font-semibold w-14">STT</th>
              <th className="px-5 py-3 text-left font-semibold">Chỉ tiêu đánh giá</th>
              <th className="px-5 py-3 text-left font-semibold">Kết quả thực hiện</th>
              <th className="px-5 py-3 text-right font-semibold w-36">Đánh giá</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {EVALUATION_TABLE_5.map((row) => (
              <tr key={row.stt} className="hover:bg-slate-50/70">
                <td className="px-5 py-3 font-mono text-xs text-slate-500 tabular-nums">{row.stt}</td>
                <td className="px-5 py-3 font-medium text-slate-900">{row.metric}</td>
                <td className="px-5 py-3 text-slate-600">{row.result}</td>
                <td className="px-5 py-3 text-right">
                  <span
                    className={`text-xs font-semibold ${
                      row.status === 'Đạt'
                        ? 'text-emerald-700'
                        : row.status === 'Ước tính'
                        ? 'text-amber-700'
                        : row.status === 'Đạt một phần'
                        ? 'text-blue-700'
                        : row.status === 'Chưa đạt'
                        ? 'text-rose-700'
                        : 'text-orange-700'
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    {/* Bảng 6 - Rejection causes (5 columns matching uploaded image) */}
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 px-6 py-4">
        <h3 className="font-display text-base font-bold text-slate-900">
          Bảng 6 – Tổng hợp nguyên nhân bài viết không được phê duyệt
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-xs text-slate-500">
            <tr>
              <th className="px-5 py-3 text-left font-semibold w-14">STT</th>
              <th className="px-5 py-3 text-left font-semibold">Nhóm nguyên nhân</th>
              <th className="px-5 py-3 text-center font-semibold w-28">Số lượng</th>
              <th className="px-5 py-3 text-left font-semibold">Mã bài viết</th>
              <th className="px-5 py-3 text-left font-semibold">Ghi nhận</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {REJECTION_TABLE_6.map((row) => (
              <tr key={row.stt} className="hover:bg-slate-50/70">
                <td className="px-5 py-3 font-mono text-xs text-slate-500 tabular-nums">{row.stt}</td>
                <td className="px-5 py-3 font-medium text-slate-900">{row.group}</td>
                <td className="px-5 py-3 text-center font-mono font-semibold text-rose-700 tabular-nums">
                  {row.count}
                </td>
                <td className="px-5 py-3 font-mono text-xs text-slate-700">{row.codes}</td>
                <td className="px-5 py-3 text-slate-600">{row.note}</td>
              </tr>
            ))}
            <tr className="bg-slate-50 font-semibold text-slate-900">
              <td className="px-5 py-3" />
              <td className="px-5 py-3">Tổng cộng</td>
              <td className="px-5 py-3 text-center font-mono text-rose-700 tabular-nums">14</td>
              <td className="px-5 py-3" colSpan={2} />
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div className="mt-5 rounded-xl border border-blue-200/80 bg-blue-50/70 px-4 py-3 text-xs leading-relaxed text-blue-950">
      <strong>Ghi chú đối chiếu dữ liệu gốc:</strong> Bảng 5 trong báo cáo chính thức tổng kết <strong>30 bài thử nghiệm</strong> (16 bài được duyệt / 53,33%, 14 bài không được duyệt / 46,67%, 16 hình ảnh). Tệp <em>LỊCH SỬ BÀI VIẾT - LED HIỆP TÂN</em> đính kèm lưu đầy đủ <strong>{SHEETS_DATA.lichSu.length} bài (BV01–BV30)</strong> gồm <strong>16 bài “ĐÃ DUYỆT”</strong> và <strong>14 bài “KHÔNG DUYỆT”</strong> — khớp hoàn toàn với số liệu báo cáo.
    </div>

    <SourceCaption>
      Nguồn: Bảng 5, Bảng 6 và Mục 3.3.1 (tr. 56–59, Báo cáo thực tập tốt nghiệp, 2026) &amp; tệp Google Sheets gốc đính kèm.
    </SourceCaption>
  </div>
);

export const FeedbackView: React.FC<SectionProps> = ({ onZoom }) => (
  <div className="mx-auto max-w-6xl">
    <SectionHeader
      sectionTag="Kết quả"
      title="Phản hồi từ doanh nghiệp & Quá trình cải tiến Prompt"
      lead="Thông qua kiểm duyệt Email và trao đổi trực tiếp với người hướng dẫn (chị Hồ Thị Phương Thùy), nội dung và Prompt AI được hiệu chỉnh sát hơn với định hướng thương hiệu LED Hiệp Tân."
    />

    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7">
        <ZoomableImage
          src="/assets/report/gmail-replies.jpg"
          alt="Email phản hồi duyệt và từ chối bài viết từ công ty"
          caption="Hình 48 – Email phản hồi duyệt và từ chối bài viết từ Công ty TNHH Thiết bị điện Ngọc Anh (tr. 63)"
          aspectClass="aspect-[16/10]"
          onZoom={onZoom}
        />
      </div>

      <div className="flex flex-col gap-5 lg:col-span-5">
        <div className="rounded-2xl bg-navy-900 p-6 text-white">
          <div className="flex items-center gap-2 text-xs font-semibold text-orange-400">
            <MessageSquareText className="h-4 w-4" />
            Ghi nhận nhận xét của đơn vị thực tập
          </div>
          <blockquote className="mt-3 font-display text-base font-semibold leading-relaxed text-white sm:text-[17px]">
            “Quá trình thực tập tốt, áp dụng quy trình giúp được công ty tiết kiệm được nhiều thời gian trong quá trình tạo bài viết, phù hợp với nhu cầu thực tế của công ty.”
          </blockquote>
          <div className="mt-3 text-xs text-slate-300">
            {PROJECT_INFO.mentorCompany} · {PROJECT_INFO.company} (Ký xác nhận ngày 21/12/2026, tr. iv)
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-display text-base font-bold text-slate-900">
            3 hướng điều chỉnh Prompt sau phản hồi
          </h3>
          <ul className="mt-3 space-y-3 text-sm text-slate-600">
            <li className="flex gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                <strong className="text-slate-900">Siết chặt thông số:</strong> chỉ dùng thông tin có trong dữ liệu đầu vào, không tự suy đoán hay đổi mã sản phẩm.
              </span>
            </li>
            <li className="flex gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                <strong className="text-slate-900">Chuẩn hóa bố cục & văn phong:</strong> tiêu đề thu hút, mở đầu từ nhu cầu thực tế, CTA rõ ràng, cố định thông tin liên hệ.
              </span>
            </li>
            <li className="flex gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                <strong className="text-slate-900">Chống trùng lặp nội dung:</strong> đối chiếu Sheet Lịch sử bài viết để chọn góc khai thác mới khi viết cùng sản phẩm.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <SourceCaption>
      Nguồn: Trang nhận xét đơn vị thực tập (tr. iv), Mục 3.3.1 (tr. 58–59), Mục 3.3.3 và Hình 48 (tr. 62–63, Báo cáo thực tập tốt nghiệp, 2026).
    </SourceCaption>
  </div>
);

export const LimitationsView: React.FC<SectionProps> = ({ onNavigate }) => {
  const items = [
    {
      num: '01',
      title: 'Dữ liệu sản phẩm vẫn cần cập nhật thủ công',
      desc: 'Google Sheets chưa kết nối tự động với tình hình nhập hàng thực tế. Khi có sản phẩm mới hoặc thay đổi thông số, nhân sự phải chủ động bổ sung vào Sheet Kho sản phẩm.',
    },
    {
      num: '02',
      title: 'Chất lượng nội dung phụ thuộc dữ liệu đầu vào và Prompt',
      desc: 'Nếu dữ liệu sản phẩm thiếu, kế hoạch chưa rõ hoặc Prompt chưa cụ thể, bài viết do Gemini AI tạo có thể chưa sát mục tiêu truyền thông của thương hiệu.',
    },
    {
      num: '03',
      title: 'Thông số kỹ thuật & hình ảnh vẫn cần người kiểm tra',
      desc: 'Kết quả thiết kế từ Gemini và Canva đôi khi chưa thể hiện chính xác sản phẩm LED thật hoặc bố cục mong muốn; luôn cần rà soát trước khi đăng tải.',
    },
    {
      num: '04',
      title: 'AI chưa thể thay thế hoàn toàn nhân sự Marketing',
      desc: 'Phạm vi 15 tuần cũng chưa đủ để đo lường định lượng đầy đủ thời gian tiết kiệm hay tác động trực tiếp đến doanh thu của doanh nghiệp.',
    },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        sectionTag="Kết quả"
        title="Hạn chế và những vấn đề còn tồn tại"
        lead="Nhìn nhận khách quan 4 điểm hạn chế thực tế trong quá trình triển khai để làm cơ sở xây dựng các giải pháp đề xuất."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.num} className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6">
            <div className="flex items-center justify-between">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              <span className="font-mono text-sm font-bold text-amber-700/70 tabular-nums">
                {item.num}
              </span>
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy-900 p-6 text-white">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" />
          <p className="max-w-3xl text-sm text-slate-200">
            Từ các hạn chế trên, báo cáo đề xuất <strong>3 nhóm giải pháp</strong> trọng tâm nhằm giúp LED Hiệp Tân vận hành quy trình bền vững và đồng bộ hơn.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('proposals')}
          className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-semibold text-white hover:bg-orange-400 whitespace-nowrap"
        >
          Xem đề xuất giải pháp
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <SourceCaption>
        Nguồn: Mục 3.3.4 – Những vấn đề còn tồn tại khi triển khai (tr. 63–64, Báo cáo thực tập tốt nghiệp, 2026).
      </SourceCaption>
    </div>
  );
};

export const ProposalsView: React.FC<SectionProps> = ({ onZoom, onNavigate }) => {
  const pillars = [
    {
      num: '01',
      icon: BookOpen,
      color: 'bg-blue-50 text-blue-700',
      title: 'Chuẩn hóa quy trình & nâng cao kỹ năng AI',
      points: [
        'Xây dựng tài liệu hướng dẫn chuẩn (SOP) cho bộ công cụ Make, Gemini và Canva.',
        'Đào tạo cách viết Prompt bám sát thông số sản phẩm LED và kiểm tra đầu ra trước khi gửi duyệt.',
        'Duy trì cổng kiểm duyệt của con người cả về nội dung lẫn hình ảnh trước khi đăng Fanpage.',
      ],
    },
    {
      num: '02',
      icon: FolderKanban,
      color: 'bg-emerald-50 text-emerald-700',
      title: 'Xây dựng thư viện dữ liệu sản phẩm & hình ảnh',
      points: [
        'Cập nhật định kỳ 4 bảng Google Sheets (mã SP, công suất, đặc điểm, ứng dụng, link ảnh) khi nhập hàng mới.',
        'Phân thư mục Google Drive theo nhóm: đèn pha, LED dây, màn hình LED, module, thiết bị điều khiển.',
        'Thiết lập kho mẫu Canva tái sử dụng cho bài giới thiệu, kỹ thuật, hướng dẫn và dịp lễ, Tết.',
      ],
    },
    {
      num: '03',
      icon: Layers,
      color: 'bg-orange-50 text-orange-600',
      title: 'Hoàn thiện & mở rộng hệ thống Make AI',
      points: [
        'Rà soát Prompt định kỳ và đối chiếu Sheet Lịch sử bài viết để hạn chế trùng lặp góc khai thác.',
        'Bổ sung cột ghi chú lý do từ chối / yêu cầu chỉnh sửa ngay trong Sheet Lịch sử bài viết.',
        'Theo dõi chỉ số vận hành (bài tạo, duyệt, từ chối, chỉnh sửa) trước khi mở rộng quy mô.',
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        sectionTag="Đề xuất"
        title="Đề xuất giải pháp hoàn thiện & vận hành bền vững"
        lead="Gom gọn 3 nhóm giải pháp trọng tâm giúp Công ty TNHH Thiết bị điện Ngọc Anh chuẩn hóa dữ liệu, kỹ năng nhân sự và tối ưu chi phí vận hành trên nền tảng Make."
      />

      {/* 3 Compact Pillar Cards */}
      <div className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.num} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${p.color}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-sm font-bold text-slate-400 tabular-nums">
                  {p.num}
                </span>
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-900 leading-snug">
                {p.title}
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Real visual evidence pair: tools & Drive library */}
      <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <ZoomableImage
            src="/assets/report/proposal-tools.jpg"
            alt="Các công cụ hỗ trợ quy trình Marketing: Canva, Make, Gemini"
            caption="Hình 49 – Các công cụ hỗ trợ quy trình Marketing (tr. 65)"
            aspectClass="aspect-[16/10]"
            onZoom={onZoom}
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <ZoomableImage
            src="/assets/report/proposal-drive.jpg"
            alt="Thư viện dữ liệu sản phẩm được quản lý trên Google Drive"
            caption="Hình 50 – Thư viện dữ liệu sản phẩm quản lý trên Google Drive (tr. 67)"
            aspectClass="aspect-[16/10]"
            onZoom={onZoom}
          />
        </div>
      </div>

      {/* Make Core upgrade recommendation + Mục 4.4 lesson */}
      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div>
            <div className="text-xs font-semibold text-blue-700">
              Đề xuất nâng cấp hạn mức vận hành
            </div>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
              Gói Make Core – 10.000 credits/tháng
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Gói miễn phí giới hạn <strong>1.000 credits/tháng</strong>; mỗi thao tác đọc/ghi Sheets hoặc gửi Email đều tiêu hao credits và có thể khiến Scenario tạm ngưng khi chạm trần.
            </p>
            <div className="mt-3.5 rounded-xl border border-blue-200 bg-blue-50 p-3.5 text-xs leading-relaxed text-blue-950">
              <strong>Giá tham khảo trong báo cáo (tr. 68–69):</strong> Make Core ~16 USD/tháng (trả tháng) hoặc ~12 USD/tháng (trả năm) để mở rộng không giới hạn Scenario và lịch chạy linh hoạt.
              <div className="mt-1 text-[11px] text-blue-800/80">
                *Hình 52 chụp Make.com hiển thị 9 USD/tháng (trả năm) tại thời điểm chụp. Nên đối chiếu biểu giá hiện hành trước khi đăng ký.
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
            <div className="flex items-center gap-1.5 font-semibold text-slate-900">
              <Wrench className="h-3.5 w-3.5 text-orange-600" />
              Bài học kỹ thuật thực tế (Mục 4.4)
            </div>
            <p className="mt-1">
              Khi thử nghiệm module <em>Update a Row</em>, hệ thống từng lỗi chưa nhận đúng số dòng; đã khắc phục bằng cách rà soát bộ lọc theo Mã bài và ánh xạ chính xác số dòng trả về từ bước tìm kiếm.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
          <ZoomableImage
            src="/assets/report/make-pricing.jpg"
            alt="Bảng giá các gói dịch vụ của nền tảng Make"
            caption="Hình 52 – Bảng giá các gói dịch vụ của nền tảng Make (Make.com, 2026, tr. 69)"
            aspectClass="aspect-[16/9]"
            onZoom={onZoom}
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate('conclusion')}
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
            >
              Chuyển sang Kết luận
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <SourceCaption>
        Nguồn: Chương 4 – Đề xuất và triển khai giải pháp, Hình 49–52 (tr. 65–70, Báo cáo thực tập tốt nghiệp, 2026).
      </SourceCaption>
    </div>
  );
};

export const ConclusionView: React.FC<SectionProps> = ({ onNavigate }) => {
  const highlights = [
    {
      label: 'Mục tiêu 1 · Tạo bài tự động',
      text: 'Xây dựng Scenario trên Make kết nối Google Sheets với Gemini AI để tiếp nhận kế hoạch, truy xuất sản phẩm, tham khảo lịch sử, tạo bài viết, lưu trữ và gửi Email chờ kiểm tra.',
    },
    {
      label: 'Mục tiêu 2 · Thiết kế hình ảnh',
      text: 'Kết hợp Gemini và Canva để thiết kế hình ảnh quảng bá phù hợp nội dung; hoàn thành 16 bài viết Marketing và 16 hình ảnh minh họa cho thương hiệu LED Hiệp Tân.',
    },
    {
      label: 'Mục tiêu 3 · Phê duyệt qua Email',
      text: 'Xây dựng Scenario tiếp nhận phản hồi Email, phân tích kết quả và cập nhật trạng thái Đã duyệt hoặc Từ chối trực tiếp trên Google Sheets trước khi đăng Facebook.',
    },
    {
      label: 'Đánh giá chung',
      text: 'Ba mục tiêu đề ra đều đã được triển khai thực tế. Dù vẫn cần con người kiểm tra nội dung và hình ảnh trước khi đăng tải, đề tài giúp hiểu rõ ứng dụng AI/tự động hóa và củng cố kiến thức Thương mại điện tử.',
    },
  ];

  return (
    <div className="mx-auto max-w-5xl">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:p-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.08),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(249,115,22,0.07),_transparent_50%)]" />
        <div className="pointer-events-none absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-navy-900 via-blue-600 to-orange-500" />

        <div className="relative z-10">
          <div className="mb-3 text-xs font-bold tracking-wider text-orange-600 uppercase">
            Kết luận báo cáo thực tập tốt nghiệp
          </div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-5xl [text-wrap:balance]">
            Tổng kết 15 tuần triển khai tại{' '}
            <span className="text-orange-600">LED Hiệp Tân</span>
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
            Thực hiện đề tài tại <strong>{PROJECT_INFO.company}</strong> — đạt được các kết quả gắn với 3 mục tiêu đề ra ban đầu:
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {highlights.map((item, idx) => (
              <div
                key={item.label}
                className={`flex items-start gap-3 rounded-2xl border p-4 ${
                  idx === 3
                    ? 'md:col-span-2 border-orange-200 bg-orange-50/70'
                    : 'border-slate-200 bg-slate-50/70'
                }`}
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                <div>
                  <div className="text-xs font-bold text-navy-900">{item.label}</div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-50/80 px-6 py-10 text-center">
            <div className="font-display text-3xl font-extrabold tracking-wide text-navy-900 sm:text-5xl">
              XIN CHÂN THÀNH <span className="text-orange-600">CẢM ƠN!</span>
            </div>
            <p className="mt-4 text-sm font-bold text-slate-900">
              {PROJECT_INFO.appName}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              MSSV: {PROJECT_INFO.studentId} · {PROJECT_INFO.university} · {PROJECT_INFO.major} ({PROJECT_INFO.semester})
            </p>
            <p className="mt-1 text-xs text-slate-600">
              GVHD: {PROJECT_INFO.mentorFaculty} · Doanh nghiệp hướng dẫn: {PROJECT_INFO.mentorCompany} ({PROJECT_INFO.company})
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
              >
                <RotateCcw className="h-4 w-4" />
                Trình chiếu từ đầu
              </button>
              <button
                type="button"
                onClick={() => onNavigate('references')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-100"
              >
                Xem Nguồn &amp; Tài liệu tham khảo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ReferencesView: React.FC = () => {
  const sheetFiles = [
    {
      name: 'KẾ HOẠCH BÀI VIẾT - LED HIỆP TÂN',
      rows: `${SHEETS_DATA.keHoach.length} dòng chủ đề (BV01–BV30)`,
      desc: 'Mã bài, chủ đề, mục tiêu, đối tượng, thông điệp, định dạng, CTA, trạng thái.',
      url: SHEET_DOWNLOAD_URLS.keHoach,
      fileName: 'KE_HOACH_BAI_VIET_LED_HIEP_TAN.csv',
    },
    {
      name: 'KHO SẢN PHẨM - LED HIỆP TÂN',
      rows: `${SHEETS_DATA.khoSp.length} sản phẩm`,
      desc: 'Mã SP, tên, nhóm, đặc điểm, ứng dụng, link hình ảnh và link ledhieptan.com.',
      url: SHEET_DOWNLOAD_URLS.khoSp,
      fileName: 'KHO_SAN_PHAM_LED_HIEP_TAN.csv',
    },
    {
      name: 'SẢN PHẨM THEO CHỦ ĐỀ - LED HIỆP TÂN',
      rows: `${SHEETS_DATA.spChuDe.length} liên kết`,
      desc: 'Bảng ánh xạ giữa Mã bài (BV01–BV30) và Mã sản phẩm cùng vai trò chính/phụ.',
      url: SHEET_DOWNLOAD_URLS.spChuDe,
      fileName: 'SAN_PHAM_THEO_CHU_DE_LED_HIEP_TAN.csv',
    },
    {
      name: 'LỊCH SỬ BÀI VIẾT - LED HIỆP TÂN',
      rows: `${SHEETS_DATA.lichSu.length} bài (16 đã duyệt · 14 không duyệt)`,
      desc: 'Toàn bộ tiêu đề, góc khai thác, nội dung bài viết BV01–BV30 và trạng thái kiểm duyệt.',
      url: SHEET_DOWNLOAD_URLS.lichSu,
      fileName: 'LICH_SU_BAI_VIET_LED_HIEP_TAN.csv',
    },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        sectionTag="Tài liệu tham khảo"
        title="Nguồn dữ liệu thực tế & Tài liệu tham khảo"
        lead="Tổng hợp đầy đủ 4 tệp Google Sheets gốc, dữ liệu doanh nghiệp, nguồn hình ảnh sản phẩm chính thức và danh mục tài liệu học thuật trích dẫn trong báo cáo (tr. 72–73)."
      />

      {/* Primary Data Sources & 4 Google Sheets */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-emerald-600" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              4 tệp dữ liệu Google Sheets gốc (Đính kèm)
            </h2>
          </div>
          <span className="text-xs text-slate-500">Định dạng CSV · Tải trực tiếp</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {sheetFiles.map((file) => (
            <div
              key={file.name}
              className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <div className="min-w-0">
                <div className="font-display text-sm font-bold text-slate-900">
                  {file.name}
                </div>
                <div className="mt-0.5 font-mono text-[11px] font-semibold text-emerald-700 tabular-nums">
                  {file.rows}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {file.desc}
                </p>
              </div>
              <a
                href={file.url}
                download={file.fileName}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-500 hover:text-emerald-700"
              >
                <Download className="h-3.5 w-3.5" />
                Tải CSV
              </a>
            </div>
          ))}
        </div>

        {/* Company & Website source strip */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <Globe className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
            <div className="min-w-0">
              <div className="text-xs font-semibold text-slate-900">
                Hình ảnh &amp; Danh mục sản phẩm chính thức
              </div>
              <a
                href={PRODUCT_CATALOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 break-all text-xs font-medium text-blue-700 hover:underline"
              >
                {PRODUCT_CATALOG_URL}
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
            <div>
              <div className="text-xs font-semibold text-slate-900">
                Nguồn dữ liệu nội bộ doanh nghiệp
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {PROJECT_INFO.company} – Thương hiệu {PROJECT_INFO.brand} (2026). Bao gồm báo cáo tài chính ước tính 2024–2026, thông tin pháp lý, kế hoạch nội dung và phản hồi kiểm duyệt.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Academic References from PDF pp. 72-73 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-blue-700" />
          <h2 className="font-display text-lg font-bold text-slate-900">
            Danh mục tài liệu tham khảo (Theo báo cáo gốc, tr. 72–73)
          </h2>
        </div>

        <ol className="divide-y divide-slate-100">
          {ACADEMIC_REFERENCES.map((ref, idx) => (
            <li key={ref.id} className="flex gap-4 py-4 first:pt-1 last:pb-1">
              <span className="font-mono text-xs font-bold text-slate-400 tabular-nums pt-0.5">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1 text-sm leading-relaxed">
                <span className="font-semibold text-slate-900">{ref.authorYear}</span>{' '}
                <em className="text-slate-800">{ref.title}</em>.{' '}
                <span className="text-slate-600">{ref.source}</span>
                {ref.url && (
                  <div className="mt-1">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 break-all text-xs font-medium text-blue-700 hover:text-orange-600 hover:underline"
                    >
                      {ref.url}
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <SourceCaption>
        Nguồn: Tài liệu tham khảo (tr. 72–73, Báo cáo thực tập tốt nghiệp, 2026), 4 tệp Google Sheets đính kèm và website ledhieptan.com.
      </SourceCaption>
    </div>
  );
};
