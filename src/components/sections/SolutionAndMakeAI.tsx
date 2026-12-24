import React, { useState } from 'react';
import {
  ArrowRight,
  Braces,
  CheckCircle2,
  Database,
  FileSearch,
  GitFork,
  Mail,
  Maximize2,
  Palette,
  Play,
  Settings2,
  Sparkles,
  Wrench,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import {
  SCENARIO_1_STEPS,
  SCENARIO_2_STEPS,
  WorkflowStep,
} from '../../data/reportData';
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

const getStepVisual = (cat: WorkflowStep['category']) => {
  switch (cat) {
    case 'sheets':
      return { icon: Database, bg: 'bg-emerald-600', soft: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    case 'tools':
      return { icon: Wrench, bg: 'bg-violet-600', soft: 'bg-violet-50 text-violet-700 border-violet-200' };
    case 'ai':
      return { icon: Sparkles, bg: 'bg-blue-600', soft: 'bg-blue-50 text-blue-700 border-blue-200' };
    case 'json':
      return { icon: Braces, bg: 'bg-indigo-600', soft: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
    case 'gmail':
      return { icon: Mail, bg: 'bg-rose-600', soft: 'bg-rose-50 text-rose-700 border-rose-200' };
    case 'parser':
      return { icon: FileSearch, bg: 'bg-orange-500', soft: 'bg-orange-50 text-orange-700 border-orange-200' };
    case 'router':
      return { icon: GitFork, bg: 'bg-lime-600', soft: 'bg-lime-50 text-lime-700 border-lime-200' };
  }
};

export const WorkflowMakeView: React.FC<SectionProps> = ({ onZoom, onNavigate }) => {
  const [selectedStep, setSelectedStep] = useState<number>(7);
  const [diagramMode, setDiagramMode] = useState<'split' | 'full'>('split');
  const current = SCENARIO_1_STEPS.find((s) => s.step === selectedStep) ?? SCENARIO_1_STEPS[0];
  const CurrentVisual = getStepVisual(current.category);
  const CurrentIcon = CurrentVisual.icon;

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader
          sectionTag="Giải pháp · Scenario 1"
          title="Quy trình tự động tạo bài viết & gửi Email trên Make AI"
          lead="Mô hình Scenario 1 thực tế gồm 10 module nối tiếp nhau. Nhấn vào từng bước trên sơ đồ bên dưới để xem vai trò, cấu hình và ảnh chụp màn hình thật từ hệ thống Make."
        />
        <div className="mb-8 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedStep((p) => (p <= 1 ? 10 : p - 1))}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Bước trước
          </button>
          <button
            type="button"
            onClick={() => setSelectedStep((p) => (p >= 10 ? 1 : p + 1))}
            className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-orange-600"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Bước tiếp ({selectedStep}/10)
          </button>
        </div>
      </div>

      {/* Real Make Scenario 1 screenshot — cropped & zoomable for projector readability */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold tracking-wider text-orange-600 uppercase">
              Ảnh chụp thực tế Scenario 1 trên nền tảng Make
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Đã cắt bỏ thanh menu thừa và phóng to cụm module để chữ rõ khi trình chiếu · Nhấn vào ảnh để xem bản gốc
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-0.5">
            <button
              type="button"
              onClick={() => setDiagramMode('split')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                diagramMode === 'split'
                  ? 'bg-white text-navy-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ZoomIn className="h-3.5 w-3.5" />
              Phóng to (2 cụm)
            </button>
            <button
              type="button"
              onClick={() => setDiagramMode('full')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                diagramMode === 'full'
                  ? 'bg-white text-navy-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Toàn cảnh
            </button>
          </div>
        </div>

        {diagramMode === 'split' ? (
          <div className="space-y-3">
            {/* Cluster 1: Steps 1–6 (Google Sheets -> Tools) */}
            <button
              type="button"
              onClick={() =>
                onZoom({
                  src: '/assets/aistudio/image_dff1f47c.png',
                  title: 'Hình 34 – Sơ đồ quy trình tạo bài viết Facebook tự động (Bản gốc 10 module)',
                  caption: 'Quy trình tạo bài viết LED Hiệp Tân trên nền tảng Make (Nguồn: Tự tổng hợp, 2026)',
                })
              }
              className="group block w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              aria-label="Phóng to ảnh sơ đồ bước 1 đến 6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-3 py-1.5 text-[11px]">
                <span className="font-semibold text-slate-700">
                  Cụm 1 · Bước 1–6: Google Sheets → Tools Text Aggregator (lấy kế hoạch, sản phẩm &amp; lịch sử)
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-blue-700 group-hover:text-orange-600">
                  <Maximize2 className="h-3 w-3" />
                  Xem bản gốc
                </span>
              </div>
              <div className="relative aspect-[4.2/1] w-full overflow-hidden bg-white">
                <img
                  src="/assets/aistudio/image_dff1f47c.png"
                  alt="Phóng to cụm bước 1 đến 6 của Scenario 1 trên Make"
                  className="pointer-events-none absolute bottom-0 left-0 h-auto w-[173%] max-w-none"
                />
              </div>
            </button>

            {/* Cluster 2: Steps 6–10 (Tools -> Gemini AI -> JSON -> Add a Row -> Gmail) */}
            <button
              type="button"
              onClick={() =>
                onZoom({
                  src: '/assets/aistudio/image_dff1f47c.png',
                  title: 'Hình 34 – Sơ đồ quy trình tạo bài viết Facebook tự động (Bản gốc 10 module)',
                  caption: 'Quy trình tạo bài viết LED Hiệp Tân trên nền tảng Make (Nguồn: Tự tổng hợp, 2026)',
                })
              }
              className="group block w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              aria-label="Phóng to ảnh sơ đồ bước 6 đến 10"
            >
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-3 py-1.5 text-[11px]">
                <span className="font-semibold text-slate-700">
                  Cụm 2 · Bước 6–10: Tools → Gemini AI → Parse JSON → Google Sheets (Add a Row) → Gmail
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-blue-700 group-hover:text-orange-600">
                  <Maximize2 className="h-3 w-3" />
                  Xem bản gốc
                </span>
              </div>
              <div className="relative aspect-[3.8/1] w-full overflow-hidden bg-white">
                <img
                  src="/assets/aistudio/image_dff1f47c.png"
                  alt="Phóng to cụm bước 6 đến 10 của Scenario 1 trên Make"
                  className="pointer-events-none absolute right-0 bottom-0 h-auto w-[195%] max-w-none"
                />
              </div>
            </button>
          </div>
        ) : (
          <ZoomableImage
            src="/assets/aistudio/image_dff1f47c.png"
            alt="Sơ đồ Scenario 1 thực tế trên Make: Quy trình tạo bài viết LED Hiệp Tân"
            caption="Hình 34 – Sơ đồ quy trình tạo bài viết Facebook tự động bằng Make AI cho thương hiệu LED Hiệp Tân (Nguồn: Tự tổng hợp, 2026)"
            aspectClass="aspect-[3.25/1]"
            onZoom={onZoom}
            bgClass="bg-white"
          />
        )}
      </div>

      {/* Interactive 10-step flow map */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wider">
            Sơ đồ tương tác 10 module (Chọn để xem chi tiết)
          </h2>
          <span className="text-xs text-slate-500">
            Đang xem: Bước {selectedStep} / 10
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {SCENARIO_1_STEPS.map((s) => {
            const vis = getStepVisual(s.category);
            const Icon = vis.icon;
            const active = s.step === selectedStep;
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => setSelectedStep(s.step)}
                className={`relative flex flex-col items-start rounded-xl border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                  active
                    ? 'border-orange-500 bg-orange-50/70 shadow-sm ring-1 ring-orange-400'
                    : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white ${vis.bg}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-400 tabular-nums">
                    {String(s.step).padStart(2, '0')}
                  </span>
                </div>
                <div className="mt-2.5 text-[11px] font-semibold text-slate-500">
                  {s.tool}
                </div>
                <div className="text-xs font-bold text-slate-900 leading-snug">
                  {s.shortDesc}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active step inspector */}
      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-5 lg:col-span-5">
          <div>
            <div className="flex items-center gap-3">
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${CurrentVisual.bg}`}>
                <CurrentIcon className="h-5 w-5" />
              </span>
              <div>
                <div className="font-mono text-xs font-semibold text-orange-600 tabular-nums">
                  Bước {current.step} / 10 · {current.tool}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 leading-tight">
                  {current.module}
                </h3>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              {current.detail}
            </p>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <Settings2 className="h-3.5 w-3.5" />
                Thông số / Ánh xạ chính
              </div>
              <div className="mt-1.5 font-mono text-xs text-slate-800 leading-relaxed">
                {current.keyConfig}
              </div>
            </div>

            {/* Extra Prompt & JSON context on steps 7 & 8 */}
            {current.step === 7 && (
              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs text-slate-700">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-bold text-blue-900">Tham khảo Prompt tối ưu</span>
                  <button
                    type="button"
                    onClick={() =>
                      onZoom({
                        src: '/assets/report/s1-step7-claude-prompt.jpg',
                        title: 'Hình 26 – Prompt được xây dựng bằng Claude để tạo nội dung bài viết (tr. 39)',
                        caption: 'Nguồn: Tự tổng hợp từ báo cáo thực tập tốt nghiệp, 2026',
                      })
                    }
                    className="text-[11px] font-semibold text-orange-600 underline hover:text-orange-700"
                  >
                    Xem Hình 26 (Prompt)
                  </button>
                </div>
                <p className="leading-relaxed text-slate-700">
                  Prompt quy định rõ: đóng vai Content Marketing LED Hiệp Tân, chỉ dùng
                  dữ liệu sản phẩm đầu vào (không tự suy đoán), đối chiếu lịch sử để
                  tránh trùng lặp, giữ cố định Hotline 08.9990.9992 &amp; website ledhieptan.com.
                </p>
              </div>
            )}

            {current.step === 8 && (
              <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-950 p-4 font-mono text-[11px] leading-relaxed text-sky-300">
{`{
  "goc_khai_thac": "Góc tiếp cận nội dung bài viết",
  "tieu_de": "TIÊU ĐỀ BÀI ĐĂNG FACEBOOK...",
  "noi_dung": "Mở đầu, ý chính, sản phẩm, CTA, liên hệ & hashtag"
}`}
              </pre>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <span className="text-xs text-slate-500">Tiếp theo: Xử lý phản hồi duyệt bài</span>
            <button
              type="button"
              onClick={() => onNavigate('workflow-email')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-orange-600"
            >
              Sang Scenario 2 (Email)
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ZoomableImage
            src={current.image}
            alt={`Cấu hình Bước ${current.step} – ${current.tool} ${current.module}`}
            caption={`${current.figLabel} · Nhấn vào ảnh để phóng to toàn màn hình`}
            aspectClass="aspect-[4/3]"
            onZoom={onZoom}
            bgClass="bg-white"
          />
        </div>
      </div>

      <SourceCaption>
        Nguồn: Mục 3.1.2 – Thiết lập quy trình tạo bài viết tự động trên Make AI, Hình 20–30, Hình 34 và Phụ lục C (tr. 32–46, 77–79).
      </SourceCaption>
    </div>
  );
};

export const WorkflowEmailView: React.FC<SectionProps> = ({ onZoom, onNavigate }) => {
  const [selectedStep, setSelectedStep] = useState<number>(4);
  const [branch, setBranch] = useState<'approved' | 'rejected'>('approved');
  const [s2ZoomMode, setS2ZoomMode] = useState<'full' | 'router'>('full');
  const current = SCENARIO_2_STEPS.find((s) => s.step === selectedStep) ?? SCENARIO_2_STEPS[0];

  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        sectionTag="Giải pháp · Scenario 2"
        title="Quy trình tiếp nhận Email & cập nhật trạng thái phê duyệt"
        lead="Scenario 2 tự động đọc phản hồi Email từ người phụ trách doanh nghiệp, trích xuất mã bài bằng Text Parser, phân luồng qua Router và cập nhật trạng thái trên Google Sheets."
      />

      {/* Real Make Scenario 2 screenshot — light projector card with zoom toggle */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold tracking-wider text-orange-600 uppercase">
              Ảnh chụp thực tế Scenario 2 trên Make – Phê duyệt bài viết qua Email
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Hình 35 (tr. 47) · Nhấn vào ảnh để phóng to toàn màn hình
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-0.5">
            <button
              type="button"
              onClick={() => setS2ZoomMode('full')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                s2ZoomMode === 'full'
                  ? 'bg-white text-navy-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Toàn cảnh
            </button>
            <button
              type="button"
              onClick={() => setS2ZoomMode('router')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                s2ZoomMode === 'router'
                  ? 'bg-white text-navy-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ZoomIn className="h-3.5 w-3.5" />
              Phóng to Router
            </button>
          </div>
        </div>
        {s2ZoomMode === 'full' ? (
          <ZoomableImage
            src="/assets/report/make-scenario-2.jpg"
            alt="Sơ đồ Scenario 2 tiếp nhận Email phản hồi và cập nhật trạng thái"
            caption="Hình 35 – Sơ đồ quy trình tiếp nhận Email phản hồi và cập nhật trạng thái bài viết trên Make (Nguồn: Tự tổng hợp, 2026)"
            aspectClass="aspect-[16/9]"
            onZoom={onZoom}
            bgClass="bg-white"
          />
        ) : (
          <ZoomableImage
            src="/assets/report/s2-step4-router.png"
            alt="Phóng to nhánh Router phân luồng ĐÃ DUYỆT và TỪ CHỐI trên Make"
            caption="Hình 39 – Phóng to phân luồng kết quả kiểm duyệt bằng Router và cập nhật Google Sheets (Nguồn: Tự tổng hợp, 2026)"
            aspectClass="aspect-[16/10]"
            onZoom={onZoom}
            bgClass="bg-white"
          />
        )}
      </div>

      {/* Interactive 5-step + Router branching diagram */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-5 md:items-center">
          {SCENARIO_2_STEPS.slice(0, 4).map((s) => {
            const vis = getStepVisual(s.category);
            const Icon = vis.icon;
            const active = selectedStep === s.step;
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => setSelectedStep(s.step)}
                className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${
                  active
                    ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-500 shadow-sm'
                    : 'border-slate-200 bg-slate-50 hover:bg-white'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-white ${vis.bg}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-400">0{s.step}</span>
                </div>
                <div className="mt-2.5 text-[11px] font-semibold text-slate-500">{s.tool}</div>
                <div className="text-xs font-bold text-slate-900 leading-snug">{s.shortDesc}</div>
              </button>
            );
          })}

          {/* Step 5 Dual Branch */}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedStep(5);
                setBranch('approved');
              }}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-all ${
                branch === 'approved' && selectedStep === 5
                  ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>ĐÃ DUYỆT</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedStep(5);
                setBranch('rejected');
              }}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-all ${
                branch === 'rejected' && selectedStep === 5
                  ? 'border-rose-600 bg-rose-600 text-white shadow-sm'
                  : 'border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100'
              }`}
            >
              <XCircle className="h-4 w-4 shrink-0" />
              <span>KHÔNG DUYỆT</span>
            </button>
          </div>
        </div>

        {/* Exact Email Reply Syntax Strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold text-slate-700">Cú pháp phản hồi Email quy định:</span>
            <code className="rounded-md bg-emerald-50 px-2.5 py-1 font-mono font-semibold text-emerald-800 border border-emerald-200">
              ĐÃ DUYỆT [Mã bài]
            </code>
            <code className="rounded-md bg-rose-50 px-2.5 py-1 font-mono font-semibold text-rose-800 border border-rose-200">
              TỪ CHỐI [Mã bài]
            </code>
          </div>
        </div>
      </div>

      {/* Step detail + real Email content preview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6">
          <div className="font-mono text-xs font-semibold text-orange-600">
            Bước {current.step} / 5 · {current.tool}
          </div>
          <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
            {current.module}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{current.detail}</p>
          <div className="mt-3 mb-4 rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs text-slate-800 border border-slate-200">
            {current.keyConfig}
          </div>
          <ZoomableImage
            key={selectedStep === 5 ? `step5-${branch}` : `step-${current.step}`}
            src={
              selectedStep === 5
                ? branch === 'approved'
                  ? '/assets/aistudio/image_2cc77c47.png'
                  : '/assets/aistudio/image_10d4642d.png'
                : current.image
            }
            alt={
              selectedStep === 5
                ? branch === 'approved'
                  ? 'Cập nhật trạng thái ĐÃ DUYỆT trên Google Sheets'
                  : 'Cập nhật trạng thái KHÔNG DUYỆT trên Google Sheets'
                : current.figLabel
            }
            caption={
              selectedStep === 5
                ? branch === 'approved'
                  ? 'Lịch sử bài viết – Trạng thái ĐÃ DUYỆT sau khi Update a Row'
                  : 'Lịch sử bài viết – Trạng thái KHÔNG DUYỆT sau khi Update a Row'
                : current.figLabel
            }
            aspectClass="aspect-[16/10]"
            onZoom={onZoom}
          />
        </div>

        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="mb-3 font-display text-base font-semibold text-slate-900">
              Email tự động gửi tới người phụ trách
            </h3>
            <ZoomableImage
              src="/assets/report/email-content-bv07.png"
              alt="Nội dung Email phê duyệt mã bài BV07"
              caption="Hình 32 – Nội dung Email thực tế (Mã bài BV07 – Thay card màn hình LED khác model, tr. 45)"
              aspectClass="aspect-[16/7]"
              onZoom={onZoom}
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="mb-3 font-display text-base font-semibold text-slate-900">
              Email phản hồi kết quả kiểm duyệt từ doanh nghiệp
            </h3>
            <ZoomableImage
              src="/assets/report/gmail-replies.jpg"
              alt="Danh sách Email phản hồi duyệt và từ chối bài viết từ doanh nghiệp"
              caption="Hình 33 – Email phản hồi kết quả kiểm duyệt từ Công ty TNHH Thiết bị điện Ngọc Anh (tr. 46)"
              aspectClass="aspect-[16/9]"
              onZoom={onZoom}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={() => onNavigate('design-gemini-canva')}
          className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
        >
          Tiếp theo: Thiết kế hình ảnh bằng Gemini & Canva
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <SourceCaption>
        Nguồn: Mục 3.1.3, Hình 31–33, Hình 35–40 và Phụ lục A (tr. 44–52, 74–75, Báo cáo thực tập tốt nghiệp, 2026).
      </SourceCaption>
    </div>
  );
};

export const DesignGeminiCanvaView: React.FC<SectionProps> = ({ onZoom }) => {
  const steps = [
    {
      num: '01',
      title: 'Chuẩn bị nội dung & hình ảnh sản phẩm',
      desc: 'Sau khi bài viết được công ty kiểm duyệt, xác định thông điệp chính, tên sản phẩm, đặc điểm nổi bật và chọn ảnh sản phẩm thực tế từ dữ liệu LED Hiệp Tân.',
      image: '/assets/report/drive-articles-2.jpg',
      caption: 'Hình 41 – Bài viết hoàn chỉnh sau khi được phản hồi (tr. 53)',
    },
    {
      num: '02',
      title: 'Sử dụng Gemini hỗ trợ tạo hình ảnh',
      desc: 'Cung cấp nội dung bài đăng, ảnh sản phẩm thật (từ website ledhieptan.com) và yêu cầu bố cục để Gemini kết hợp Canva tạo thiết kế ban đầu.',
      image: '/assets/report/design-gemini-step.jpg',
      caption: 'Hình 42 – Tạo hình ảnh từ bài viết hoàn chỉnh bằng Gemini Canva (tr. 54)',
    },
    {
      num: '03',
      title: 'Hoàn thiện chi tiết trên Canva',
      desc: 'Chủ động chỉnh sửa kích thước, vị trí sản phẩm, màu sắc, kiểu chữ, logo LED Hiệp Tân và mã QR để đảm bảo rõ ràng, đồng bộ nhận diện thương hiệu.',
      image: '/assets/report/design-canva-edit.jpg',
      caption: 'Hình 43 – Chỉnh chi tiết hình ảnh bài đăng bằng ứng dụng Canva (tr. 55)',
    },
    {
      num: '04',
      title: 'Kiểm tra & gửi doanh nghiệp phê duyệt cuối',
      desc: 'Rà soát chính tả, tên sản phẩm, thông số kỹ thuật và gửi bản hoàn thiện cho người phụ trách phê duyệt trước khi đăng lên Fanpage LED Hiệp Tân.',
      image: '/assets/report/post-thanh-duong-tuyet.jpg',
      caption: 'Hình 44 – Bài đăng sản phẩm trên Fanpage LED Hiệp Tân (tr. 56)',
    },
  ];

  const [activeIdx, setActiveIdx] = useState(1);
  const current = steps[activeIdx];

  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        sectionTag="Giải pháp · Thiết kế hình ảnh"
        title="Quy trình thiết kế hình ảnh bằng Gemini và Canva"
        lead="Ví dụ thực tế từ bài đăng “Thánh Đường Tuyết” minh họa cách kết hợp AI phác thảo bố cục với tinh chỉnh thủ công trên Canva để giữ đúng hình ảnh sản phẩm thật của LED Hiệp Tân."
      />

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`rounded-2xl border p-4 text-left transition-all ${
                active
                  ? 'border-orange-500 bg-navy-900 text-white shadow-md'
                  : 'border-slate-200 bg-white text-slate-900 hover:border-orange-300'
              }`}
            >
              <div className={`font-mono text-xs font-bold ${active ? 'text-orange-400' : 'text-orange-600'}`}>
                Bước {s.num}
              </div>
              <div className="mt-1 font-display text-sm font-bold leading-snug">
                {s.title}
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 lg:grid-cols-12">
        <div className="flex flex-col justify-center gap-4 lg:col-span-5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700">
            <Palette className="h-4 w-4" />
            Minh họa thực tế: Chiến dịch “Thánh Đường Tuyết”
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            {current.num}. {current.title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">{current.desc}</p>
          <div className="rounded-xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 border border-amber-200/70">
            <strong>Lưu ý trong báo cáo (Mục 2.3.3):</strong> Công đoạn thiết kế hình ảnh
            bằng Gemini & Canva được thực hiện độc lập, <em>không nằm trong luồng tự động
            hóa bài viết của Make</em>, và vẫn cần kiểm tra kỹ sản phẩm thực tế (LED đúc
            F5/F8, LED bát, LED ruồi) trước khi đăng.
          </div>
        </div>

        <div className="lg:col-span-7">
          <ZoomableImage
            src={current.image}
            alt={current.title}
            caption={current.caption}
            aspectClass="aspect-[16/10]"
            onZoom={onZoom}
          />
        </div>
      </div>

      <SourceCaption>
        Nguồn: Mục 3.2 – Ứng dụng Gemini kết hợp Canva trong thiết kế hình ảnh sản phẩm, Hình 41–44 (tr. 52–56, Báo cáo thực tập tốt nghiệp, 2026).
      </SourceCaption>
    </div>
  );
};
