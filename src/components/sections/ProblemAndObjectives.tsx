import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Database,
  FileText,
  Layers,
  MailCheck,
  Palette,
  RefreshCw,
  Search,
  Sparkles,
} from 'lucide-react';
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

export const InternshipWorkView: React.FC<SectionProps> = ({ onZoom }) => {
  const tasks = [
    {
      icon: FileText,
      title: 'Viết bài truyền thông',
      desc: 'Lựa chọn chủ đề, biên soạn nội dung giới thiệu sản phẩm đèn LED và kiến thức kỹ thuật đăng Fanpage.',
    },
    {
      icon: Palette,
      title: 'Thiết kế hình ảnh',
      desc: 'Phối hợp Gemini & Canva thiết kế ấn phẩm trực quan đúng thông số và nhận diện LED Hiệp Tân.',
    },
    {
      icon: MailCheck,
      title: 'Gửi Email kiểm duyệt',
      desc: 'Gửi bài viết và hình ảnh cho người phụ trách duyệt, chỉnh sửa theo phản hồi trước khi đăng tải.',
    },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        sectionTag="Doanh nghiệp"
        title="Công việc thực tập"
        lead="Tóm tắt ngắn gọn nhiệm vụ tại vị trí Thực tập sinh Marketing (Phòng Kinh doanh) trong 15 tuần tại LED Hiệp Tân."
      />

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {tasks.map((t) => {
          const Icon = t.icon;
          return (
            <div key={t.title} className="rounded-2xl border border-slate-200 bg-white p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-3 font-display text-base font-bold text-slate-900">
                {t.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
          <ZoomableImage
            src="/assets/report/drive-articles-1.jpg"
            alt="Google Drive lưu bài viết"
            caption="Hình 9 – Drive bài viết (tr. 18)"
            aspectClass="aspect-[16/10]"
            onZoom={onZoom}
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
          <ZoomableImage
            src="/assets/report/canva-designs-grid.jpg"
            alt="Thiết kế hình ảnh sản phẩm"
            caption="Hình 10 – Thiết kế hình ảnh (tr. 19)"
            aspectClass="aspect-[16/10]"
            onZoom={onZoom}
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
          <ZoomableImage
            src="/assets/report/gmail-sent-pending.png"
            alt="Email chờ phê duyệt"
            caption="Hình 11 – Email chờ duyệt (tr. 20)"
            aspectClass="aspect-[16/10]"
            onZoom={onZoom}
          />
        </div>
      </div>

      <SourceCaption>Nguồn: Mục 1.5 – Mô tả công việc thực tập, Hình 9–11 (tr. 16–20).</SourceCaption>
    </div>
  );
};

export const ProblemRationaleView: React.FC<SectionProps> = ({ onNavigate }) => {
  const [mode, setMode] = useState<'both' | 'before' | 'after'>('both');

  const beforeSteps = [
    { icon: ClipboardList, label: 'Chủ đề' },
    { icon: Search, label: 'Tra cứu SP' },
    { icon: FileText, label: 'Viết bài' },
    { icon: Palette, label: 'Thiết kế ảnh' },
    { icon: MailCheck, label: 'Gửi duyệt' },
    { icon: RefreshCw, label: 'Chỉnh sửa' },
  ];

  const afterSteps = [
    { icon: Database, label: 'Google Sheets' },
    { icon: Layers, label: 'Make' },
    { icon: Sparkles, label: 'Gemini AI' },
    { icon: Database, label: 'Lưu Lịch sử' },
    { icon: MailCheck, label: 'Gmail duyệt' },
    { icon: CheckCircle2, label: 'Cập nhật TT' },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        sectionTag="Vấn đề & Mục tiêu"
        title="Vấn đề đặt ra & Lý do chọn đề tài"
        lead="Tổng hợp ngắn gọn các điểm nghẽn thực tế và lý do ứng dụng Make AI cho hoạt động Marketing tại LED Hiệp Tân."
      />

      {/* Condensed 2-column core bullets */}
      <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-6">
          <h2 className="font-display text-lg font-bold text-rose-900">Vấn đề thực tế</h2>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-800">
            <li>• Làm bài viết & hình ảnh còn nhiều thao tác thủ công lặp lại.</li>
            <li>• Cần phối hợp nhiều khâu từ tra cứu thông số đến gửi duyệt.</li>
            <li>• Dữ liệu sản phẩm cần tổng hợp tập trung để tránh sai sót.</li>
            <li>• Luôn cần kiểm duyệt kỹ trước khi đăng tải lên Fanpage.</li>
          </ul>
        </div>

        <div className="rounded-2xl bg-navy-900 p-6 text-white">
          <h2 className="font-display text-lg font-bold text-orange-400">Lý do chọn đề tài</h2>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
            <li>• Sản phẩm đèn LED đa dạng mã & thông số → cần chuẩn hóa nội dung.</li>
            <li>• Make, Gemini & Canva dễ liên kết với Google Sheets, không cần code.</li>
            <li>• Gắn trực tiếp kiến thức ngành Thương mại điện tử vào thực tiễn DN.</li>
            <li>• Hỗ trợ tăng tốc độ sản xuất nội dung nhưng vẫn giữ khâu duyệt người.</li>
          </ul>
        </div>
      </div>

      {/* Interactive BEFORE - AFTER strip */}
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="font-display text-base font-bold text-slate-900">
          Chuyển đổi quy trình: BEFORE → AFTER
        </h3>
        <div className="flex items-center gap-1 rounded-xl bg-slate-200/70 p-1">
          {[
            { id: 'both', label: 'Cả hai' },
            { id: 'before', label: 'BEFORE' },
            { id: 'after', label: 'AFTER' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id as 'both' | 'before' | 'after')}
              className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                mode === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {(mode === 'both' || mode === 'before') && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 text-xs font-bold text-rose-600 uppercase">
              BEFORE · Quy trình thủ công (~1 bài/ngày ước tính)
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {beforeSteps.map((s, idx) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="relative flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
                    <Icon className="h-5 w-5 text-slate-600" />
                    <span className="mt-1.5 text-xs font-semibold text-slate-800">{s.label}</span>
                    {idx < beforeSteps.length - 1 && (
                      <ArrowRight className="hidden h-3.5 w-3.5 text-slate-400 lg:absolute lg:-right-2.5 lg:top-1/2 lg:block lg:-translate-y-1/2" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {(mode === 'both' || mode === 'after') && (
          <div className="rounded-2xl bg-navy-900 p-5 text-white">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-orange-400 uppercase">
                AFTER · Tự động hóa Make AI (~3 bài/ngày ước tính)
              </span>
              <button
                type="button"
                onClick={() => onNavigate('workflow-make')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-sky-200"
              >
                Xem chi tiết <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {afterSteps.map((s, idx) => {
                const Icon = s.icon;
                return (
                  <div key={`${s.label}-${idx}`} className="relative flex flex-col items-center rounded-xl border border-white/15 bg-white/5 p-3 text-center">
                    <Icon className="h-5 w-5 text-orange-400" />
                    <span className="mt-1.5 text-xs font-semibold text-white">{s.label}</span>
                    {idx < afterSteps.length - 1 && (
                      <ArrowRight className="hidden h-3.5 w-3.5 text-orange-400 lg:absolute lg:-right-2.5 lg:top-1/2 lg:block lg:-translate-y-1/2" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <SourceCaption>Nguồn: Nhập đề (tr. 1) & Chương 3 – Báo cáo thực tập tốt nghiệp (2026). Năng suất là mức ước tính trong Bảng 5.</SourceCaption>
    </div>
  );
};

export const ObjectivesView: React.FC<SectionProps> = ({ onNavigate }) => {
  const goals = [
    {
      num: '01',
      title: 'Tự động tiếp nhận dữ liệu & tạo bài viết Marketing',
      desc: 'Thiết lập quy trình Make kết nối 4 bảng Google Sheets và Gemini AI để tự động xử lý dữ liệu và soạn bài đăng Facebook.',
      target: 'workflow-make',
      action: 'Xem Scenario 1',
    },
    {
      num: '02',
      title: 'Ứng dụng Gemini & Canva thiết kế hình ảnh sản phẩm',
      desc: 'Hỗ trợ xây dựng ý tưởng bố cục và hoàn thiện hình ảnh quảng bá sản phẩm đèn LED sát thực tế.',
      target: 'design-gemini-canva',
      action: 'Xem thiết kế',
    },
    {
      num: '03',
      title: 'Tự động gửi Email duyệt & cập nhật trạng thái',
      desc: 'Gửi bài qua Gmail, nhận cú pháp phản hồi duyệt/từ chối và tự động cập nhật trạng thái lên Google Sheets.',
      target: 'workflow-email',
      action: 'Xem Scenario 2',
    },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        sectionTag="Vấn đề & Mục tiêu"
        title="Mục tiêu thực hiện và phạm vi đề tài"
        lead="Ba mục tiêu trọng tâm trong 15 tuần thực tập cùng ranh giới phạm vi rõ ràng."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {goals.map((g) => (
          <div key={g.num} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6">
            <div>
              <div className="font-mono text-4xl font-bold text-orange-500 tabular-nums">{g.num}</div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-900 leading-snug">{g.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{g.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(g.target)}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-orange-600"
            >
              {g.action} <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-2">
        <div>
          <h3 className="font-display text-sm font-bold text-emerald-700 uppercase">Trong phạm vi</h3>
          <p className="mt-2 text-sm text-slate-700 leading-relaxed">
            Hoạt động Marketing trực tuyến trên Facebook cho LED Hiệp Tân · Xây dựng và thử nghiệm quy trình tạo bài, thiết kế hình ảnh và phê duyệt qua Email.
          </p>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold text-slate-500 uppercase">Ngoài phạm vi</h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Không triển khai quảng cáo trả phí (Paid Ads), không quản lý đơn hàng và không đo lường doanh thu trực tiếp.
          </p>
        </div>
      </div>

      <SourceCaption>Nguồn: Nhập đề (tr. 1, Báo cáo thực tập tốt nghiệp, 2026).</SourceCaption>
    </div>
  );
};
