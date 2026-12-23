import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ExternalLink,
  Globe,
  Layers,
  Lightbulb,
  MapPin,
  Phone,
  PlayCircle,
  Search,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  FINANCIAL_DATA,
  HISTORY_MILESTONES,
  ORG_DEPARTMENTS,
  PROJECT_INFO,
  SWOT_DATA,
} from '../../data/reportData';
import { PRODUCT_CATALOG_URL, SHEETS_DATA } from '../../data/sheets';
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

export const HomeView: React.FC<SectionProps> = ({ onNavigate, onZoom }) => (
  <div className="mx-auto max-w-6xl">
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:p-12">
      {/* Subtle bright ambient tint for depth on projectors */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.08),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(249,115,22,0.07),_transparent_50%)]" />
      <div className="pointer-events-none absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-navy-900 via-blue-600 to-orange-500" />

      <div className="relative z-10 flex flex-col gap-10">
        {/* Institutional logos */}
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-slate-200 pb-6">
          <div className="flex items-center gap-4">
            <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 shadow-xs">
              <img
                src="/assets/report/hsu-logo.png"
                alt="Logo Trường Đại học Hoa Sen"
                className="h-9 w-auto object-contain sm:h-10"
              />
            </div>
            <div className="hidden h-8 w-px bg-slate-200 sm:block" />
            <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 shadow-xs">
              <img
                src="/assets/report/led-hiep-tan-logo.png"
                alt="Logo thương hiệu LED Hiệp Tân"
                className="h-9 w-auto object-contain sm:h-10"
              />
            </div>
          </div>
          <div className="text-xs font-semibold text-slate-600">
            {PROJECT_INFO.university} · {PROJECT_INFO.faculty}
          </div>
        </div>

        {/* Main split hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div>
              <p className="text-xs font-bold tracking-wider text-orange-600 uppercase">
                Ngành {PROJECT_INFO.major} · {PROJECT_INFO.semester}
              </p>
              <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-5xl">
                {PROJECT_INFO.appName}
              </h1>
              <h2 className="mt-4 font-display text-xl font-semibold leading-snug text-blue-800 sm:text-2xl [text-wrap:balance]">
                {PROJECT_INFO.title}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Đơn vị thực tập: <strong className="text-slate-900">{PROJECT_INFO.company}</strong> · Thương hiệu{' '}
                <strong className="text-slate-900">{PROJECT_INFO.brand}</strong> · Thời gian: {PROJECT_INFO.duration} ({PROJECT_INFO.period}).
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('overview')}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 whitespace-nowrap"
                >
                  Khám phá báo cáo
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('workflow-make')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-blue-400 hover:bg-blue-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap"
                >
                  Xem demo Make AI
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3 text-xs">
              <div>
                <div className="font-medium text-slate-500">Sinh viên · MSSV</div>
                <div className="mt-1 font-display text-sm font-bold text-slate-900">
                  {PROJECT_INFO.student}
                </div>
                <div className="font-mono text-slate-600 tabular-nums">{PROJECT_INFO.studentId}</div>
              </div>
              <div>
                <div className="font-medium text-slate-500">Giảng viên hướng dẫn</div>
                <div className="mt-1 font-display text-sm font-bold text-slate-900">
                  {PROJECT_INFO.mentorFaculty}
                </div>
                <div className="text-slate-600">{PROJECT_INFO.classCode}</div>
              </div>
              <div>
                <div className="font-medium text-slate-500">Người hướng dẫn DN</div>
                <div className="mt-1 font-display text-sm font-bold text-slate-900">
                  {PROJECT_INFO.mentorCompany}
                </div>
                <div className="text-slate-600">{PROJECT_INFO.company}</div>
              </div>
            </div>
          </div>

          {/* Real visual preview */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/80 p-3 shadow-sm">
              <button
                type="button"
                onClick={() =>
                  onZoom({
                    src: '/assets/report/post-thanh-duong-tuyet.jpg',
                    title: 'Bài đăng thực tế trên Fanpage LED Hiệp Tân',
                    caption: 'Hình 44 – Sản phẩm kết hợp nội dung AI đã hiệu chỉnh và thiết kế hình ảnh (tr. 56)',
                  })
                }
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <img
                  src="/assets/report/post-thanh-duong-tuyet.jpg"
                  alt="Bài đăng LED Hiệp Tân thực tế"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-4 text-left">
                  <div className="text-[11px] font-medium text-orange-300">
                    Minh chứng triển khai thực tế
                  </div>
                  <div className="mt-0.5 font-display text-sm font-semibold text-white">
                    Fanpage LED Hiệp Tân · Hình 44
                  </div>
                </div>
              </button>

              <div className="mt-3 grid grid-cols-3 divide-x divide-slate-200 rounded-xl border border-slate-200 bg-white py-2 text-center">
                <div className="px-2 py-1.5">
                  <div className="font-mono text-xl font-bold text-orange-600 tabular-nums">15</div>
                  <div className="text-[11px] font-medium text-slate-600">Tuần thực tập</div>
                </div>
                <div className="px-2 py-1.5">
                  <div className="font-mono text-xl font-bold text-blue-700 tabular-nums">30</div>
                  <div className="text-[11px] font-medium text-slate-600">Bài thử nghiệm</div>
                </div>
                <div className="px-2 py-1.5">
                  <div className="font-mono text-xl font-bold text-emerald-700 tabular-nums">16</div>
                  <div className="text-[11px] font-medium text-slate-600">Bài &amp; hình duyệt</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const ExecutiveOverviewView: React.FC<SectionProps> = ({ onNavigate }) => {
  const pillars = [
    {
      num: '01',
      label: 'Bối cảnh',
      icon: Building2,
      color: 'text-blue-700 bg-blue-50',
      summary: 'Thực tập 15 tuần tại Bộ phận Marketing – Công ty TNHH Thiết bị điện Ngọc Anh (thương hiệu LED Hiệp Tân, chuyên thiết bị điện & LED quảng cáo, chiếu sáng).',
      target: 'company-overview',
      cta: 'Xem doanh nghiệp',
    },
    {
      num: '02',
      label: 'Vấn đề',
      icon: Target,
      color: 'text-rose-700 bg-rose-50',
      summary: 'Quy trình làm bài viết, thiết kế hình ảnh và kiểm duyệt nội dung đèn LED còn nhiều bước thủ công, dễ mất thời gian tra cứu và lặp chủ đề.',
      target: 'problem-rationale',
      cta: 'Xem vấn đề & lý do',
    },
    {
      num: '03',
      label: 'Giải pháp',
      icon: Lightbulb,
      color: 'text-orange-700 bg-orange-50',
      summary: 'Kết nối 4 bảng Google Sheets với Make, Gemini AI và Gmail để tự động soạn bài và phê duyệt; kết hợp Gemini + Canva hoàn thiện hình ảnh sản phẩm.',
      target: 'model-overview',
      cta: 'Xem mô hình dữ liệu',
    },
    {
      num: '04',
      label: 'Demo',
      icon: PlayCircle,
      color: 'text-violet-700 bg-violet-50',
      summary: 'Triển khai 2 Scenario thực tế trên Make: tạo bài viết + gửi Email duyệt (10 module) và nhận Email phản hồi + cập nhật trạng thái (5 module).',
      target: 'workflow-make',
      cta: 'Mở quy trình Make AI',
    },
    {
      num: '05',
      label: 'Đánh giá',
      icon: CheckCircle2,
      color: 'text-emerald-700 bg-emerald-50',
      summary: 'Tạo 30 bài thử nghiệm, đạt 16 bài phê duyệt (53,33%) và 16 hình ảnh; năng suất ước tính tăng ~1 lên ~3 bài/ngày nhưng vẫn cần con người kiểm duyệt.',
      target: 'results-metrics',
      cta: 'Xem số liệu đánh giá',
    },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        sectionTag="Tổng quan"
        title="Sơ lược báo cáo theo 5 bước trọng tâm"
        lead="Toàn bộ hành trình thực hiện đề tài từ bối cảnh doanh nghiệp, vấn đề thực tiễn, giải pháp công nghệ, demo hệ thống đến đánh giá kết quả."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.num}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${p.color}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-400 tabular-nums">
                    {p.num}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {p.label}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {p.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(p.target)}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-orange-600"
              >
                {p.cta}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Compact key figures strip */}
      <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl bg-navy-900 p-6 text-white sm:grid-cols-4">
        <div>
          <div className="font-mono text-3xl font-bold text-orange-400 tabular-nums">4</div>
          <div className="mt-1 text-xs text-slate-300">Bảng Google Sheets liên kết</div>
        </div>
        <div>
          <div className="font-mono text-3xl font-bold text-sky-400 tabular-nums">2</div>
          <div className="mt-1 text-xs text-slate-300">Scenario tự động trên Make</div>
        </div>
        <div>
          <div className="font-mono text-3xl font-bold text-emerald-400 tabular-nums">30</div>
          <div className="mt-1 text-xs text-slate-300">Sản phẩm LED thật trong kho dữ liệu</div>
        </div>
        <div>
          <div className="font-mono text-3xl font-bold text-white tabular-nums">16 / 30</div>
          <div className="mt-1 text-xs text-slate-300">Bài duyệt (53,33%) · 16 hình</div>
        </div>
      </div>

      <SourceCaption>
        Nguồn: Tổng hợp từ Báo cáo thực tập tốt nghiệp, Phạm Tuyết Nhi (2026) và 4 tệp Google Sheets đính kèm.
      </SourceCaption>
    </div>
  );
};

export const CompanyOverviewView: React.FC<SectionProps> = ({ onZoom }) => {
  const [groupFilter, setGroupFilter] = useState<string>('Tất cả');
  const [search, setSearch] = useState('');

  const groups = useMemo(() => {
    const uniq = Array.from(new Set(SHEETS_DATA.khoSp.map((p) => p['Nhóm SP'])));
    return ['Tất cả', ...uniq];
  }, []);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SHEETS_DATA.khoSp.filter((p) => {
      const matchGroup = groupFilter === 'Tất cả' || p['Nhóm SP'] === groupFilter;
      const matchSearch =
        !q ||
        p['Mã SP'].toLowerCase().includes(q) ||
        p['Tên SP'].toLowerCase().includes(q) ||
        p['Đặc điểm'].toLowerCase().includes(q);
      return matchGroup && matchSearch;
    });
  }, [groupFilter, search]);

  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        sectionTag="Doanh nghiệp"
        title="Tổng quan & Danh mục sản phẩm LED Hiệp Tân"
        lead="Thông tin nhận diện cơ bản của Công ty TNHH Thiết bị điện Ngọc Anh cùng 30 hình ảnh sản phẩm thực tế lấy trực tiếp từ website ledhieptan.com/san-pham.html."
      />

      {/* Compact identity card */}
      <div className="mb-8 grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col items-center justify-center gap-2 lg:col-span-3">
          <button
            type="button"
            onClick={() =>
              onZoom({
                src: '/assets/report/led-hiep-tan-logo.png',
                title: 'Logo thương hiệu LED Hiệp Tân',
                caption: 'Hình 1 – Logo LED Hiệp Tân (Nguồn: Doanh nghiệp cung cấp, 2026)',
              })
            }
            className="rounded-xl border border-slate-200 bg-white p-3 transition-shadow hover:shadow-md"
          >
            <img
              src="/assets/report/led-hiep-tan-logo.png"
              alt="Logo LED Hiệp Tân"
              className="h-20 w-auto object-contain"
            />
          </button>
          <span className="text-center text-[11px] font-medium text-slate-500 tabular-nums">
            MST: {PROJECT_INFO.taxId}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:col-span-9">
          <div className="flex items-start gap-3">
            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
            <div>
              <div className="text-[11px] text-slate-500">Thành lập & Thương hiệu</div>
              <div className="text-sm font-semibold text-slate-900">
                {PROJECT_INFO.company} (năm 2021)
              </div>
              <div className="text-xs text-slate-600">
                Thương hiệu LED Hiệp Tân hoạt động từ 12/08/2013
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
            <div>
              <div className="text-[11px] text-slate-500">Địa chỉ</div>
              <div className="text-sm font-medium text-slate-900">{PROJECT_INFO.address}</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Globe className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
            <div>
              <div className="text-[11px] text-slate-500">Website sản phẩm chính thức</div>
              <a
                href={PRODUCT_CATALOG_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-orange-600"
              >
                ledhieptan.com/san-pham.html
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
            <div>
              <div className="text-[11px] text-slate-500">Liên hệ & Giá trị cốt lõi</div>
              <div className="text-sm font-medium text-slate-900 tabular-nums">
                {PROJECT_INFO.hotline} · {PROJECT_INFO.email}
              </div>
              <div className="text-xs text-slate-600">Giá trị: “Trung thực – Trách nhiệm”</div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Timeline strip */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wider">
            Cột mốc phát triển chính
          </h2>
          <span className="text-xs text-slate-500">2013 → 2030</span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {HISTORY_MILESTONES.map((m) => (
            <div
              key={m.year}
              className="rounded-xl border border-slate-100 bg-slate-50 p-3"
              title={m.summary}
            >
              <div className="font-mono text-xs font-bold text-orange-600 tabular-nums">
                {m.year}
              </div>
              <div className="mt-1 text-[11px] font-medium text-slate-700 leading-snug">
                {m.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real product catalog pulled directly from ledhieptan.com via Kho sản phẩm - TTTN */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Sản phẩm đang kinh doanh (30 mã từ ledhieptan.com)
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Hình ảnh và đường dẫn lấy trực tiếp từ dữ liệu Kho sản phẩm liên kết với{' '}
              <a
                href={PRODUCT_CATALOG_URL}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-blue-700 underline hover:text-orange-600"
              >
                https://ledhieptan.com/san-pham.html
              </a>
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm mã hoặc tên sản phẩm..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-xs focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Filter chips for 9 product groups */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {groups.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGroupFilter(g)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                groupFilter === g
                  ? 'bg-navy-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Product cards grid */}
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {filteredProducts.map((p) => (
            <ProductCard key={p['Mã SP']} product={p} onZoom={onZoom} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-10 text-center text-sm text-slate-500">
            Không tìm thấy sản phẩm khớp với từ khóa “{search}”.
          </div>
        )}
      </div>

      <SourceCaption>
        Nguồn: Bảng 1–2, Mục 1.1 (tr. 2–5), Kho sản phẩm - TTTN và website chính thức https://ledhieptan.com/san-pham.html.
      </SourceCaption>
    </div>
  );
};

const ProductCard: React.FC<{
  product: (typeof SHEETS_DATA.khoSp)[number];
  onZoom: (payload: LightboxPayload) => void;
}> = ({ product, onZoom }) => {
  const [imgErr, setImgErr] = useState(false);

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md">
      <button
        type="button"
        onClick={() =>
          !imgErr &&
          onZoom({
            src: product['Hình ảnh'],
            title: `${product['Mã SP']} – ${product['Tên SP']}`,
            caption: `${product['Nhóm SP']} · ${product['Đặc điểm']}`,
          })
        }
        className="relative aspect-square w-full overflow-hidden bg-slate-50 focus-visible:outline-none"
      >
        {imgErr ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-3 text-slate-400">
            <Layers className="h-6 w-6" />
            <span className="font-mono text-[10px] font-semibold">{product['Mã SP']}</span>
          </div>
        ) : (
          <img
            src={product['Hình ảnh']}
            alt={product['Tên SP']}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgErr(true)}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        )}
      </button>

      <div className="flex flex-1 flex-col justify-between p-3">
        <div>
          <div className="flex items-center justify-between gap-1">
            <span className="font-mono text-[10px] font-semibold text-blue-700">
              {product['Mã SP']}
            </span>
          </div>
          <h3 className="mt-1 line-clamp-2 font-display text-xs font-bold text-slate-900 leading-snug">
            {product['Tên SP']}
          </h3>
          <div className="mt-1 truncate text-[10px] text-slate-500">
            {product['Nhóm SP']}
          </div>
        </div>

        <a
          href={product['Link SP']}
          target="_blank"
          rel="noreferrer"
          className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-orange-600 hover:text-orange-700"
        >
          Chi tiết SP <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </article>
  );
};

export const CompanyBusinessView: React.FC<SectionProps> = ({ onZoom }) => {
  const [selectedDeptId, setSelectedDeptId] = useState<string>('marketing');
  const activeDept =
    ORG_DEPARTMENTS.find((d) => d.id === selectedDeptId) ?? ORG_DEPARTMENTS[0];

  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        sectionTag="Doanh nghiệp"
        title="Kinh doanh, Cơ cấu tổ chức & Phân khúc thị trường"
        lead="Tình hình tài chính 2024–2026, sơ đồ bộ máy Công ty TNHH Thiết bị điện Ngọc Anh, phân khúc khách hàng mục tiêu và mạng lưới đối thủ – đối tác – nhà cung cấp."
      />

      {/* Row 1: Revenue & Profit Chart + Table 3 */}
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Doanh thu và Lợi nhuận sau thuế (2024 – 2026)
              </h2>
              <p className="text-xs text-slate-500">
                Đơn vị tính: Tỷ đồng · *Số liệu năm 2026 là ước tính
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <TrendingUp className="h-4 w-4" />
              Tăng trưởng ổn định qua từng năm
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={FINANCIAL_DATA} margin={{ top: 10, right: 16, left: -8, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: '#334155', fontSize: 13, fontWeight: 600 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} unit=" tỷ" />
                <Tooltip
                  cursor={{ fill: '#F1F5F9' }}
                  contentStyle={{ backgroundColor: '#0F172A', border: 'none', borderRadius: '10px', color: '#fff', fontSize: '12px' }}
                  formatter={(value, name) => [`~${String(value ?? '').replace('.', ',')} tỷ đồng`, String(name ?? '')]}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                <Bar dataKey="revenue" name="Doanh thu" fill="#1D4ED8" radius={[8, 8, 0, 0]} maxBarSize={56} />
                <Bar dataKey="profit" name="LNST" fill="#F97316" radius={[8, 8, 0, 0]} maxBarSize={56} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-4">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900">
              Bảng 3 – Số liệu doanh nghiệp cung cấp
            </h3>
            <table className="mt-4 w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2 text-left">Năm</th>
                  <th className="py-2 text-right">Doanh thu</th>
                  <th className="py-2 text-right">LNST</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums font-mono">
                <tr>
                  <td className="py-3 font-sans font-semibold text-slate-900">2024</td>
                  <td className="py-3 text-right text-slate-700">~100 tỷ</td>
                  <td className="py-3 text-right text-orange-600">~8,5 tỷ</td>
                </tr>
                <tr>
                  <td className="py-3 font-sans font-semibold text-slate-900">2025</td>
                  <td className="py-3 text-right text-slate-700">~150 tỷ</td>
                  <td className="py-3 text-right text-orange-600">~13 tỷ</td>
                </tr>
                <tr>
                  <td className="py-3 font-sans font-semibold text-slate-900">2026*</td>
                  <td className="py-3 text-right font-semibold text-blue-700">~175 tỷ</td>
                  <td className="py-3 text-right font-semibold text-orange-600">~15,5 tỷ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-900 border border-amber-200/70">
            Số liệu do Công ty TNHH Thiết bị điện Ngọc Anh cung cấp; năm 2026 là ước tính.
          </p>
        </div>
      </div>

      {/* Row 2: Phân khúc thị trường (B2C / B2B) */}
      <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl bg-navy-900 p-6 text-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider text-orange-400 uppercase">
              Phân khúc chính hiện tại · B2C
            </span>
            <span className="font-mono text-2xl font-bold text-orange-400 tabular-nums">&gt;70%</span>
          </div>
          <h3 className="mt-2 font-display text-lg font-bold">Khách hàng cá nhân & cửa hàng nhỏ</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Gồm người tiêu dùng cá nhân, hộ kinh doanh, cửa hàng thiết bị điện nhỏ lẻ và thợ thi công quảng cáo. Đóng góp hơn 70% doanh thu hiện tại của LED Hiệp Tân.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Phân khúc mở rộng mục tiêu · B2B
            </span>
            <Users className="h-5 w-5 text-blue-600" />
          </div>
          <h3 className="mt-2 font-display text-lg font-bold text-slate-900">Đại lý, nhà thầu & đơn vị dự án</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Chưa được khai thác rộng; công ty định hướng mở rộng hợp tác với đại lý phân phối, nhà thầu điện và doanh nghiệp thi công công trình có quy mô lớn hơn.
          </p>
        </div>
      </div>

      {/* Row 3: Interactive Org Chart */}
      <div className="mb-8 grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="mb-3 font-display text-lg font-semibold text-slate-900">
            Sơ đồ cơ cấu tổ chức
          </h2>
          <ZoomableImage
            src="/assets/report/org-chart.jpg"
            alt="Sơ đồ tổ chức Công ty TNHH Thiết bị điện Ngọc Anh"
            caption="Hình 2 – Sơ đồ tổ chức công ty (tr. 6)"
            aspectClass="aspect-[16/9]"
            onZoom={onZoom}
            bgClass="bg-white"
          />
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div>
            <div className="grid grid-cols-2 gap-1.5">
              {ORG_DEPARTMENTS.map((dept) => {
                const isSelected = dept.id === selectedDeptId;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setSelectedDeptId(dept.id)}
                    className={`rounded-lg border px-2.5 py-2 text-left text-[11px] font-semibold transition-colors ${
                      isSelected
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : dept.highlight
                        ? 'border-orange-300 bg-orange-50 text-orange-900'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                    }`}
                  >
                    {dept.name}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-4 border border-slate-200">
              <div className="text-[11px] font-semibold text-orange-600">{activeDept.parent}</div>
              <div className="mt-0.5 font-display text-base font-bold text-slate-900">
                {activeDept.name}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{activeDept.role}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: Ecosystem trio */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-semibold text-slate-500 uppercase">Đối thủ cạnh tranh</div>
          <div className="mt-3 flex items-center gap-3">
            <img src="/assets/report/comp-bao-binh.png" alt="LED Bảo Bình" className="h-9 w-auto rounded bg-slate-50 p-1 object-contain" />
            <img src="/assets/report/comp-ngoc-bao-long.png" alt="LED Ngọc Bảo Long" className="h-9 w-auto rounded bg-slate-50 p-1 object-contain" />
          </div>
          <p className="mt-2.5 text-xs text-slate-600">LED Bảo Bình & LED Ngọc Bảo Long cạnh tranh ở nhóm vật tư LED quảng cáo và linh kiện.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-semibold text-slate-500 uppercase">Đối tác trung gian</div>
          <div className="mt-3 flex items-center gap-3">
            <img src="/assets/report/partner-hiep-thanh.png" alt="LED Hiệp Thành" className="h-8 w-auto rounded bg-slate-50 p-1 object-contain" />
            <img src="/assets/report/partner-kirin.png" alt="Kirin" className="h-8 w-auto rounded bg-slate-50 p-1 object-contain" />
          </div>
          <p className="mt-2.5 text-xs text-slate-600">LED Hiệp Thành & Kirin hỗ trợ mở rộng kênh liên kết phân phối trong ngành.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-semibold text-slate-500 uppercase">4 Nhà cung cấp nhập khẩu</div>
          <div className="mt-2">
            <ZoomableImage
              src="/assets/report/suppliers-4.png"
              alt="4 nhà cung cấp nhập khẩu"
              aspectClass="aspect-[16/6]"
              onZoom={onZoom}
              bgClass="bg-white"
            />
          </div>
          <p className="mt-2 text-xs text-slate-600">Linsn, GKGD, Huidu, Chengliang & LISTEN VISION.</p>
        </div>
      </div>

      <SourceCaption>
        Nguồn: Mục 1.2–1.3, Bảng 3, Hình 2–8 (tr. 5–14, Báo cáo thực tập tốt nghiệp, 2026).
      </SourceCaption>
    </div>
  );
};

export const CompanySwotView: React.FC = () => {
  const [focusMarketing, setFocusMarketing] = useState(false);

  const quadrants = [
    { data: SWOT_DATA.strengths, bg: 'bg-emerald-50/70', border: 'border-emerald-200', badge: 'bg-emerald-600 text-white', heading: 'text-emerald-900' },
    { data: SWOT_DATA.weaknesses, bg: 'bg-amber-50/70', border: 'border-amber-200', badge: 'bg-amber-500 text-white', heading: 'text-amber-900' },
    { data: SWOT_DATA.opportunities, bg: 'bg-blue-50/70', border: 'border-blue-200', badge: 'bg-blue-600 text-white', heading: 'text-blue-900' },
    { data: SWOT_DATA.threats, bg: 'bg-rose-50/70', border: 'border-rose-200', badge: 'bg-rose-600 text-white', heading: 'text-rose-900' },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader
          sectionTag="Doanh nghiệp"
          title="Phân tích ma trận SWOT"
          lead="Tổng hợp chính xác từ Bảng 4 trong báo cáo, làm nổi bật các yếu tố tác động trực tiếp đến hoạt động Marketing."
        />
        <div className="mb-8 flex items-center gap-1 rounded-xl bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setFocusMarketing(false)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              !focusMarketing ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Xem toàn bộ
          </button>
          <button
            type="button"
            onClick={() => setFocusMarketing(true)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              focusMarketing ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Nhấn mạnh Marketing & AI
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {quadrants.map(({ data, bg, border, badge, heading }) => (
          <div key={data.key} className={`flex flex-col justify-between rounded-2xl border p-6 ${bg} ${border}`}>
            <div>
              <div className="flex items-center gap-3">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-lg font-extrabold ${badge}`}>
                  {data.key}
                </span>
                <h2 className={`font-display text-lg font-bold ${heading}`}>{data.title}</h2>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed">
                {data.items.map((item) => {
                  const dimmed = focusMarketing && !item.marketingFocus;
                  const highlighted = focusMarketing && item.marketingFocus;
                  return (
                    <li
                      key={item.text}
                      className={`rounded-xl px-3 py-2 transition-all ${
                        highlighted
                          ? 'bg-white font-semibold text-slate-900 ring-1 ring-orange-400 shadow-sm'
                          : dimmed
                          ? 'text-slate-400 opacity-50'
                          : 'bg-white/60 text-slate-800'
                      }`}
                    >
                      {item.text}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="mt-4 border-t border-black/10 pt-3 text-xs leading-relaxed text-slate-700">
              <strong>Trọng tâm:</strong> {data.insight}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs text-slate-700">
        <Award className="h-4 w-4 shrink-0 text-orange-500" />
        <span>B2C ổn định chiếm hơn <strong>70% doanh thu</strong> — nền tảng để đẩy mạnh AI Marketing mở rộng tệp khách hàng B2B.</span>
      </div>

      <SourceCaption>Nguồn: Bảng 4 – Phân tích SWOT (tr. 15–16, Báo cáo thực tập tốt nghiệp, 2026).</SourceCaption>
    </div>
  );
};
