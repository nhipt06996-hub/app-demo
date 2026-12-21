export interface NavItem {
  id: string;
  label: string;
  group: string;
  shortTitle: string;
}

export interface NavGroup {
  id: string;
  title: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'overview',
    title: 'TỔNG QUAN',
    items: [
      { id: 'home', label: 'Trang chủ', group: 'TỔNG QUAN', shortTitle: 'Trang chủ' },
      { id: 'overview', label: 'Tổng quan', group: 'TỔNG QUAN', shortTitle: 'Tổng quan' },
    ],
  },
  {
    id: 'enterprise',
    title: 'DOANH NGHIỆP',
    items: [
      { id: 'company-overview', label: 'Tổng quan & Sản phẩm', group: 'DOANH NGHIỆP', shortTitle: 'Tổng quan & Sản phẩm' },
      { id: 'company-business', label: 'Kinh doanh & Thực trạng', group: 'DOANH NGHIỆP', shortTitle: 'Kinh doanh & Thực trạng' },
      { id: 'company-swot', label: 'SWOT', group: 'DOANH NGHIỆP', shortTitle: 'Phân tích SWOT' },
      { id: 'internship-work', label: 'Công việc thực tập', group: 'DOANH NGHIỆP', shortTitle: 'Công việc thực tập' },
    ],
  },
  {
    id: 'problem',
    title: 'VẤN ĐỀ & MỤC TIÊU',
    items: [
      { id: 'problem-rationale', label: 'Vấn đề & Lý do chọn đề tài', group: 'VẤN ĐỀ & MỤC TIÊU', shortTitle: 'Vấn đề & Lý do chọn đề tài' },
      { id: 'objectives', label: 'Mục tiêu thực hiện', group: 'VẤN ĐỀ & MỤC TIÊU', shortTitle: 'Mục tiêu thực hiện' },
    ],
  },
  {
    id: 'solution',
    title: 'GIẢI PHÁP',
    items: [
      { id: 'model-overview', label: 'Tổng quan mô hình', group: 'GIẢI PHÁP', shortTitle: 'Tổng quan mô hình' },
      { id: 'workflow-make', label: 'Quy trình Make AI', group: 'GIẢI PHÁP', shortTitle: 'Quy trình Make AI' },
      { id: 'workflow-email', label: 'Phê duyệt qua Email', group: 'GIẢI PHÁP', shortTitle: 'Phê duyệt qua Email' },
      { id: 'design-gemini-canva', label: 'Thiết kế Gemini & Canva', group: 'GIẢI PHÁP', shortTitle: 'Thiết kế Gemini & Canva' },
    ],
  },
  {
    id: 'results',
    title: 'KẾT QUẢ',
    items: [
      { id: 'results-summary', label: 'Kết quả & Gallery', group: 'KẾT QUẢ', shortTitle: 'Kết quả & Gallery' },
      { id: 'results-metrics', label: 'Số liệu đánh giá', group: 'KẾT QUẢ', shortTitle: 'Số liệu đánh giá' },
      { id: 'feedback', label: 'Phản hồi doanh nghiệp', group: 'KẾT QUẢ', shortTitle: 'Phản hồi doanh nghiệp' },
      { id: 'limitations', label: 'Hạn chế', group: 'KẾT QUẢ', shortTitle: 'Hạn chế' },
    ],
  },
  {
    id: 'proposals',
    title: 'ĐỀ XUẤT',
    items: [
      { id: 'proposals', label: 'Đề xuất', group: 'ĐỀ XUẤT', shortTitle: 'Đề xuất' },
      { id: 'conclusion', label: 'Kết luận', group: 'ĐỀ XUẤT', shortTitle: 'Kết luận' },
    ],
  },
  {
    id: 'references',
    title: 'TÀI LIỆU THAM KHẢO',
    items: [
      { id: 'references', label: 'Nguồn & Tài liệu tham khảo', group: 'TÀI LIỆU THAM KHẢO', shortTitle: 'Nguồn & Tài liệu tham khảo' },
    ],
  },
];

export const ALL_SLIDES: NavItem[] = NAV_GROUPS.flatMap((g) => g.items);

export const PROJECT_INFO = {
  appName: 'Phạm Tuyết Nhi - TTTN',
  title: 'Tự động hóa Marketing sản phẩm đèn LED bằng Make AI tại Công ty TNHH Thiết bị điện Ngọc Anh',
  student: 'Phạm Tuyết Nhi',
  studentId: '22106996',
  classCode: 'EC450DV01_0100',
  university: 'Trường Đại học Hoa Sen',
  faculty: 'Khoa Logistics – Thương mại Quốc tế',
  major: 'Thương mại điện tử',
  semester: 'Học kỳ 2631, năm học 2025 – 2026',
  company: 'Công ty TNHH Thiết bị điện Ngọc Anh',
  companyIntl: 'NGOC ANH ELECTRICAL EQUIPMENT COMPANY LIMITED',
  brand: 'LED Hiệp Tân',
  taxId: '0316709949',
  representative: 'Trần Văn Toán',
  foundingDate: '08/02/2021',
  taxOffice: 'Chi cục thuế Quận Tân Phú',
  businessType: 'Công ty trách nhiệm hữu hạn ngoài NN',
  address: '35/17 Nguyễn Hữu Tiến, Tây Thạnh, Tân Phú, Thành phố Hồ Chí Minh',
  email: 'hieptanled@gmail.com',
  hotline: '0899909992',
  website: 'ledhieptan.com',
  productUrl: 'https://ledhieptan.com/san-pham.html',
  youtube: 'Youtube LED Hiệp Tân',
  facebook: 'Facebook LED Hiệp Tân',
  duration: '15 tuần',
  period: '14/09/2026 – 26/12/2026',
  mentorCompany: 'Hồ Thị Phương Thùy',
  mentorFaculty: 'Thầy Nguyễn Quang Minh',
  position: 'Thực tập sinh Marketing (thuộc Phòng Kinh doanh)',
};

export const HISTORY_MILESTONES = [
  {
    year: '12/08/2013',
    title: 'Khởi đầu thương hiệu LED Hiệp Tân',
    summary: 'Mở cửa hàng đầu tiên chuyên kinh doanh các sản phẩm đèn LED và thiết bị chiếu sáng, đặt nền móng cho hệ thống phân phối sau này.',
  },
  {
    year: '2018',
    title: 'Mở rộng tại TP. Hồ Chí Minh',
    summary: 'Hệ thống LED Hiệp Tân phát triển lên 5 chi nhánh tại Thành phố Hồ Chí Minh, gia tăng khả năng tiếp cận khách hàng trực tiếp.',
  },
  {
    year: '2020',
    title: 'Tiến ra các khu vực lân cận',
    summary: 'Hoạt động kinh doanh tiếp tục mở rộng đến Bình Dương, Biên Hòa và Vũng Tàu.',
  },
  {
    year: '2021',
    title: 'Thành lập Công ty TNHH Thiết bị điện Ngọc Anh',
    summary: 'Chính thức thành lập pháp nhân năm 2021 (ngày hoạt động 08/02/2021), đồng thời mở chi nhánh Cần Thơ và phát triển kênh bán hàng trực tuyến.',
  },
  {
    year: '2022',
    title: 'Phủ rộng nhiều tỉnh thành phía Nam',
    summary: 'Mở rộng hệ thống cửa hàng tại Buôn Ma Thuột, Phan Thiết, Rạch Giá, Long Xuyên, Phú Mỹ và Bến Cát.',
  },
  {
    year: '2024',
    title: 'Khai trương chi nhánh Nhật Tảo',
    summary: 'Mở rộng khả năng tiếp cận nhóm khách hàng có nhu cầu thiết bị điện tử và linh kiện LED chuyên sâu.',
  },
  {
    year: '2030',
    title: 'Định hướng tầm nhìn dài hạn',
    summary: 'Hướng đến mục tiêu trở thành một trong những thương hiệu có vị thế nổi bật trong lĩnh vực thiết bị điện, quảng cáo, trang trí và chiếu sáng LED.',
  },
];

export const FINANCIAL_DATA = [
  {
    year: '2024',
    revenue: 100,
    profit: 8.5,
    note: 'Số liệu doanh nghiệp cung cấp (khoảng)',
    margin: '8,5%',
  },
  {
    year: '2025',
    revenue: 150,
    profit: 13,
    note: 'Số liệu doanh nghiệp cung cấp (khoảng)',
    margin: '8,7%',
  },
  {
    year: '2026*',
    revenue: 175,
    profit: 15.5,
    note: 'Ước tính (doanh nghiệp cung cấp)',
    margin: '8,9%',
  },
];

export const ORG_DEPARTMENTS = [
  {
    id: 'bgd',
    name: 'Ban Giám đốc',
    parent: 'Cấp điều hành cao nhất',
    role: 'Định hướng và giám sát toàn bộ hoạt động công ty; xác định mục tiêu kinh doanh, xem xét kế hoạch phát triển và quyết định các vấn đề nhân sự, tài chính.',
    highlight: false,
  },
  {
    id: 'hcns',
    name: 'Phòng Hành chính Nhân sự',
    parent: 'Trực thuộc Ban Giám đốc',
    role: 'Tuyển dụng, hướng dẫn nhân viên mới, quản lý thông tin lao động, chấm công, tiền lương, phúc lợi và thủ tục hành chính.',
    highlight: false,
  },
  {
    id: 'ketoan',
    name: 'Phòng Kế toán',
    parent: 'Trực thuộc Ban Giám đốc',
    role: 'Theo dõi thu chi, quản lý hóa đơn chứng từ, kiểm tra chi phí, thực hiện thủ tục thuế và tổng hợp số liệu báo cáo tài chính.',
    highlight: false,
  },
  {
    id: 'kinhdoanh',
    name: 'Phòng Kinh doanh',
    parent: 'Trực thuộc Ban Giám đốc',
    role: 'Tìm kiếm khách hàng, giới thiệu sản phẩm, tư vấn giải pháp, tiếp nhận đơn hàng và theo dõi doanh số cùng phản hồi khách hàng.',
    highlight: false,
  },
  {
    id: 'marketing',
    name: 'Bộ phận Marketing',
    parent: 'Thuộc Phòng Kinh doanh (vị trí thực tập)',
    role: 'Xây dựng hình ảnh và nội dung truyền thông cho thương hiệu LED Hiệp Tân: lựa chọn chủ đề, biên soạn bài đăng, thiết kế hình ảnh sản phẩm và cập nhật kênh trực tuyến.',
    highlight: true,
  },
  {
    id: 'qlch',
    name: 'Quản lý nhóm cửa hàng',
    parent: 'Thuộc Phòng Kinh doanh',
    role: 'Theo dõi hoạt động và kết quả bán hàng tại các cửa hàng trong hệ thống, tổng hợp khó khăn và báo cáo cấp quản lý.',
    highlight: false,
  },
  {
    id: 'cuahang',
    name: 'Hệ thống Cửa hàng',
    parent: 'Thuộc Quản lý nhóm cửa hàng',
    role: 'Điểm tiếp xúc trực tiếp với người mua; giới thiệu đặc tính kỹ thuật, hỗ trợ chọn sản phẩm, tiếp nhận đơn và phản ánh nhu cầu thị trường.',
    highlight: false,
  },
  {
    id: 'muahang',
    name: 'Phòng Mua hàng',
    parent: 'Trực thuộc Ban Giám đốc',
    role: 'Tìm kiếm nguồn cung, liên hệ nhà cung cấp, tham khảo giá, kiểm tra thông tin sản phẩm, đặt hàng và phối hợp Kho vận hạn chế thiếu hàng.',
    highlight: false,
  },
  {
    id: 'khovan',
    name: 'Kho vận (Kho hàng & Giao nhận)',
    parent: 'Trực thuộc Ban Giám đốc',
    role: 'Điều phối luân chuyển hàng hóa giữa kho hàng, cửa hàng và giao nhận; kiểm soát nhập–xuất–tồn và bàn giao đơn hàng đến khách.',
    highlight: false,
  },
  {
    id: 'kythuat',
    name: 'Phòng Kỹ thuật',
    parent: 'Trực thuộc Ban Giám đốc',
    role: 'Kiểm tra, hướng dẫn sử dụng, bảo trì, khắc phục sự cố thiết bị điện/LED và tư vấn thông số kỹ thuật phù hợp mục đích sử dụng.',
    highlight: false,
  },
];

export const SWOT_DATA = {
  strengths: {
    key: 'S',
    title: 'Strengths – Điểm mạnh',
    tone: 'emerald',
    items: [
      { text: 'Duy trì được tệp khách hàng thường xuyên, đặc biệt là cửa hàng nhỏ và thợ quảng cáo.', marketingFocus: false },
      { text: 'Có quan hệ hợp tác với nhiều đối tác trong quá trình phân phối.', marketingFocus: false },
      { text: 'Kết nối với các nhà cung cấp nước ngoài để bổ sung nguồn hàng.', marketingFocus: false },
      { text: 'Bắt đầu ứng dụng công cụ AI vào công việc Marketing.', marketingFocus: true },
    ],
    insight: 'Theo báo cáo, tệp khách hàng B2C ổn định chiếm hơn 70% doanh thu, tạo nền tảng để đẩy mạnh ứng dụng AI trong xây dựng nội dung truyền thông.',
  },
  weaknesses: {
    key: 'W',
    title: 'Weaknesses – Điểm yếu',
    tone: 'amber',
    items: [
      { text: 'Doanh thu còn phụ thuộc đáng kể vào nhóm khách hàng mua lẻ và hộ kinh doanh.', marketingFocus: false },
      { text: 'Tệp khách hàng doanh nghiệp (B2B) chưa được khai thác rộng.', marketingFocus: true },
      { text: 'Việc thu thập, phân tích thông tin thị trường còn hạn chế.', marketingFocus: true },
      { text: 'Nguồn hàng nhập khẩu chịu ảnh hưởng từ các yếu tố bên ngoài.', marketingFocus: false },
    ],
    insight: 'Hạn chế trong nghiên cứu thị trường và khai thác B2B ảnh hưởng trực tiếp đến việc định hướng nội dung truyền thông phù hợp từng nhóm khách hàng.',
  },
  opportunities: {
    key: 'O',
    title: 'Opportunities – Cơ hội',
    tone: 'blue',
    items: [
      { text: 'Có thể tiếp cận thêm khách hàng dự án, nhà thầu và đại lý phân phối.', marketingFocus: true },
      { text: 'Công nghệ AI tạo điều kiện cải thiện quy trình Marketing và chăm sóc khách hàng.', marketingFocus: true },
    ],
    insight: 'Xu hướng chuyển đổi số và AI giúp LED Hiệp Tân nâng cao tốc độ sản xuất nội dung, mở rộng độ phủ trực tuyến hướng tới phân khúc B2B.',
  },
  threats: {
    key: 'T',
    title: 'Threats – Thách thức',
    tone: 'rose',
    items: [
      { text: 'Tỷ giá thay đổi có thể làm phát sinh thêm chi phí nhập hàng.', marketingFocus: false },
      { text: 'Vận chuyển quốc tế gặp trở ngại có thể ảnh hưởng đến tiến độ cung ứng.', marketingFocus: false },
      { text: 'Các quy định liên quan đến kinh doanh và chất lượng sản phẩm cần được đáp ứng.', marketingFocus: false },
      { text: 'Cạnh tranh về giá và dịch vụ từ những đơn vị cùng ngành ngày càng tạo áp lực.', marketingFocus: true },
    ],
    insight: 'Áp lực cạnh tranh từ các đơn vị cùng ngành (như LED Bảo Bình, LED Ngọc Bảo Long) đòi hỏi nội dung truyền thông phải nhanh chóng, chuẩn xác và nổi bật.',
  },
};

export interface SheetSource {
  id: string;
  name: string;
  purpose: string;
  columns: string[];
  exampleNote: string;
  image: string;
  figLabel: string;
}

export const GOOGLE_SHEETS_SOURCES: SheetSource[] = [
  {
    id: 'ke-hoach',
    name: 'Kế hoạch bài viết',
    purpose: 'Lưu trữ và quản lý kế hoạch nội dung Marketing theo từng mã bài riêng (BV01, BV02, …) làm dữ liệu khởi đầu cho Make.',
    columns: ['Mã Bài', 'Chủ Đề', 'Mục Tiêu', 'Đối Tượng', 'Thông Điệp', 'Định Dạng', 'CTA', 'Trạng Thái'],
    exampleNote: 'Bao gồm các chủ đề giới thiệu sản phẩm, chia sẻ kiến thức, hướng dẫn sử dụng và nội dung theo dịp lễ (Noel, Tết…).',
    image: '/assets/report/sheet-ke-hoach.png',
    figLabel: 'Hình 15 – Sheet Kế hoạch bài viết (tr. 28)',
  },
  {
    id: 'kho-sp',
    name: 'Kho sản phẩm',
    purpose: 'Lưu thông tin chi tiết sản phẩm LED Hiệp Tân để AI viết đúng công suất, đặc điểm và ứng dụng thay vì suy đoán.',
    columns: ['Mã SP', 'Tên SP', 'Nhóm SP', 'Đặc điểm', 'Ứng dụng', 'Hình ảnh', 'Link SP'],
    exampleNote: 'Ví dụ trong báo cáo: NJH476 (Pha 30W), NJH110 (Pha 50W JH trắng), NJH464 (Pha 100W JH trắng), NXR1739-5M, NLIT1531…',
    image: '/assets/report/sheet-kho-sp.png',
    figLabel: 'Hình 16 – Sheet Kho sản phẩm (tr. 29)',
  },
  {
    id: 'sp-chu-de',
    name: 'Sản phẩm theo chủ đề',
    purpose: 'Bảng liên kết (trung gian) giữa Kế hoạch bài viết và Kho sản phẩm, xác định sản phẩm chính / phụ cho từng chủ đề.',
    columns: ['Mã bài', 'Mã SP', 'Vai trò trong bài'],
    exampleNote: 'Ví dụ BV02 gắn với NJH476, NJH110, NJH464 (Sản phẩm chính); BV04 gắn với NLIT1531, NLIT239, LY1636, SM1802.',
    image: '/assets/report/sheet-sp-chu-de.png',
    figLabel: 'Hình 17 – Sheet Sản phẩm theo chủ đề (tr. 30)',
  },
  {
    id: 'lich-su',
    name: 'Lịch sử bài viết',
    purpose: 'Tập hợp toàn bộ nội dung AI đã tạo, theo dõi trạng thái (“ĐÃ DUYỆT”, “KHÔNG DUYỆT”, “BẢN NHÁP – CHƯA DUYỆT”) và làm dữ liệu đối chiếu tránh trùng lặp.',
    columns: ['Mã bài', 'Chủ đề', 'Mã SP', 'Góc khai thác', 'Tiêu đề', 'Nội dung', 'Trạng thái'],
    exampleNote: 'Module Get Range Values đọc lại Sheet này để Gemini tham khảo trước khi tạo bài viết mới.',
    image: '/assets/report/sheet-lich-su.jpg',
    figLabel: 'Hình 18 – Sheet Lịch sử bài viết (tr. 31)',
  },
];

export interface WorkflowStep {
  step: number;
  module: string;
  tool: string;
  category: 'sheets' | 'tools' | 'ai' | 'json' | 'gmail' | 'parser' | 'router';
  shortDesc: string;
  detail: string;
  keyConfig: string;
  image: string;
  figLabel: string;
}

export const SCENARIO_1_STEPS: WorkflowStep[] = [
  {
    step: 1,
    module: 'Watch New Rows',
    tool: 'Google Sheets',
    category: 'sheets',
    shortDesc: 'Tiếp nhận kế hoạch bài viết mới',
    detail: 'Theo dõi và phát hiện các dòng kế hoạch mới thêm vào Sheet “Kế hoạch bài viết - TTTN” để tự động khởi chạy toàn bộ luồng.',
    keyConfig: 'Input: Mã Bài, Chủ Đề, Mục Tiêu, Đối Tượng, Thông Điệp, Định Dạng, CTA',
    image: '/assets/report/s1-step1-watch-rows.png',
    figLabel: 'Hình 20 – Kết nối sheet Kế hoạch bài viết (tr. 33)',
  },
  {
    step: 2,
    module: 'Search Rows',
    tool: 'Google Sheets',
    category: 'sheets',
    shortDesc: 'Tìm sản phẩm phù hợp chủ đề',
    detail: 'Đối chiếu Mã bài trong Sheet “Sản phẩm theo chủ đề - TTTN” để xác định danh sách mã sản phẩm và vai trò (chính/phụ).',
    keyConfig: 'Filter: Mã bài (A) = [1. Mã Bài (A)]',
    image: '/assets/report/s1-step2-search-chude.png',
    figLabel: 'Hình 21 – Kết nối Sheet Sản phẩm theo chủ đề (tr. 34)',
  },
  {
    step: 3,
    module: 'Search Rows',
    tool: 'Google Sheets',
    category: 'sheets',
    shortDesc: 'Truy xuất chi tiết từ Kho SP',
    detail: 'Dựa trên mã sản phẩm tìm được, tra cứu tên gọi, nhóm hàng, đặc điểm, ứng dụng, hình ảnh và link sản phẩm thực tế.',
    keyConfig: 'Sheet: Kho sản phẩm - TTTN · Filter: Mã SP (A)',
    image: '/assets/report/s1-step3-search-kho.png',
    figLabel: 'Hình 22 – Kết nối Sheet Kho sản phẩm (tr. 35)',
  },
  {
    step: 4,
    module: 'Text Aggregator',
    tool: 'Tools',
    category: 'tools',
    shortDesc: 'Tổng hợp thông tin sản phẩm',
    detail: 'Gộp toàn bộ sản phẩm liên quan của một chủ đề thành một khối văn bản có cấu trúc thống nhất để gửi vào Gemini AI trong một lần xử lý.',
    keyConfig: 'Output: {{4.text}} (Mã bài, Mã SP, Vai trò, Tên, Đặc điểm, Ứng dụng, Link)',
    image: '/assets/report/s1-step4-agg-product.png',
    figLabel: 'Hình 23 – Tổng hợp thông tin sản phẩm bằng Text Aggregator (tr. 36)',
  },
  {
    step: 5,
    module: 'Get Range Values',
    tool: 'Google Sheets',
    category: 'sheets',
    shortDesc: 'Đọc lịch sử bài viết cũ',
    detail: 'Truy xuất các bài viết đã lưu trong Sheet “Lịch sử bài viết - TTTN” nhằm kiểm tra góc khai thác, tiêu đề và nội dung đã làm.',
    keyConfig: 'Range: A2:H1000 · Sheet: Lịch sử bài viết - TTTN',
    image: '/assets/report/s1-step5-get-history.png',
    figLabel: 'Hình 24 – Kết nối Sheet Lịch sử bài viết (tr. 37)',
  },
  {
    step: 6,
    module: 'Text Aggregator',
    tool: 'Tools',
    category: 'tools',
    shortDesc: 'Tổng hợp lịch sử tránh trùng lặp',
    detail: 'Sắp xếp dữ liệu lịch sử thành chuỗi văn bản có cấu trúc để AI tham khảo, hạn chế sao chép tiêu đề hoặc lặp ý ở các bài mới.',
    keyConfig: 'Output: {{13.text}} (Mã bài, Chủ đề, Mã SP, Tiêu đề, Góc khai thác, Trạng thái)',
    image: '/assets/report/s1-step6-agg-history.png',
    figLabel: 'Hình 25 – Tổng hợp lịch sử bài viết bằng Text Aggregator (tr. 38)',
  },
  {
    step: 7,
    module: 'Generate a response',
    tool: 'Google Gemini AI',
    category: 'ai',
    shortDesc: 'Tạo nội dung Marketing (JSON)',
    detail: 'Dùng Prompt chuyên biệt (tối ưu bằng Claude ở Hình 26) để đóng vai Content Marketing LED Hiệp Tân, tạo bài đăng Facebook và trả về đúng JSON.',
    keyConfig: 'Schema: { goc_khai_thac, tieu_de, noi_dung } · Không tự suy đoán thông số',
    image: '/assets/report/s1-step7-gemini.png',
    figLabel: 'Hình 27 – Tạo bài viết bằng Gemini AI (tr. 40)',
  },
  {
    step: 8,
    module: 'Parse JSON',
    tool: 'JSON',
    category: 'json',
    shortDesc: 'Phân tách dữ liệu đầu ra',
    detail: 'Tách chuỗi JSON từ Gemini thành 3 trường dữ liệu độc lập: Góc khai thác, Tiêu đề và Nội dung để ánh xạ chính xác vào Sheets & Gmail.',
    keyConfig: 'Data structure: LED_HIEP_TAN (3 trường riêng biệt)',
    image: '/assets/report/s1-step8-parse-json.png',
    figLabel: 'Hình 28 – Tách kết quả bằng JSON – Parse JSON (tr. 41)',
  },
  {
    step: 9,
    module: 'Add a Row',
    tool: 'Google Sheets',
    category: 'sheets',
    shortDesc: 'Lưu bài viết (“Chờ duyệt”)',
    detail: 'Tự động ghi thêm một dòng bài viết mới vào Sheet “Lịch sử bài viết - TTTN” kèm trạng thái ban đầu là “Chờ duyệt”.',
    keyConfig: 'Trạng thái mặc định: Chờ duyệt · Làm dữ liệu tham chiếu cho lần chạy sau',
    image: '/assets/report/s1-step9-add-row.png',
    figLabel: 'Hình 29 – Lưu bài viết vào Google Sheets – Add a Row (tr. 42)',
  },
  {
    step: 10,
    module: 'Send an email',
    tool: 'Gmail',
    category: 'gmail',
    shortDesc: 'Gửi Email yêu cầu phê duyệt',
    detail: 'Gửi email HTML tự động đến người phụ trách công ty (kèm mã bài, góc khai thác, tiêu đề, nội dung) để kiểm tra và phản hồi.',
    keyConfig: 'Subject: [LED HIỆP TÂN] Bài viết mới cần phê duyệt',
    image: '/assets/report/s1-step10-gmail.png',
    figLabel: 'Hình 30 – Gửi Email phê duyệt bằng Gmail (tr. 43)',
  },
];

export const SCENARIO_2_STEPS: WorkflowStep[] = [
  {
    step: 1,
    module: 'Watch emails',
    tool: 'Gmail',
    category: 'gmail',
    shortDesc: 'Tiếp nhận Email phản hồi',
    detail: 'Theo dõi hộp thư để nhận các email phản hồi phê duyệt từ người phụ trách Công ty TNHH Thiết bị điện Ngọc Anh.',
    keyConfig: 'Filter: subject:"Phản hồi duyệt bài" · Mark read: Yes',
    image: '/assets/report/s2-step1-watch-email.png',
    figLabel: 'Hình 36 – Tiếp nhận Email phản hồi (tr. 48)',
  },
  {
    step: 2,
    module: 'Match pattern',
    tool: 'Text parser',
    category: 'parser',
    shortDesc: 'Trích xuất mã bài & quyết định',
    detail: 'Dùng biểu thức chính quy (Regex) nhận diện cú pháp “ĐÃ DUYỆT [Mã bài]” hoặc “TỪ CHỐI [Mã bài]” từ nội dung email.',
    keyConfig: 'Regex: ^\\s*(ĐÃ DUYỆT|TỪ CHỐI)\\s+(BV\\d+)\\s*$',
    image: '/assets/report/s2-step2-text-parser.png',
    figLabel: 'Hình 37 – Phân tích nội dung Email bằng Text parser (tr. 49)',
  },
  {
    step: 3,
    module: 'Search Rows',
    tool: 'Google Sheets',
    category: 'sheets',
    shortDesc: 'Tìm mã bài trong Lịch sử',
    detail: 'Tra cứu đúng dòng chứa mã bài viết vừa trích xuất trong Sheet “Lịch sử bài viết - TTTN” để tránh cập nhật nhầm bài khác.',
    keyConfig: 'Filter: Mã bài (A) Equal to [16. $2]',
    image: '/assets/report/s2-step3-search-rows.png',
    figLabel: 'Hình 38 – Tìm kiếm bài viết trên Google Sheets (tr. 50)',
  },
  {
    step: 4,
    module: 'Router',
    tool: 'Make Flow Control',
    category: 'router',
    shortDesc: 'Phân luồng ĐÃ DUYỆT / TỪ CHỐI',
    detail: 'Tự động chia quy trình thành 2 nhánh xử lý riêng biệt dựa trên từ khóa kết quả kiểm duyệt trích xuất từ email.',
    keyConfig: 'Nhánh 1: ĐÃ DUYỆT · Nhánh 2: TỪ CHỐI',
    image: '/assets/report/s2-step4-router.png',
    figLabel: 'Hình 39 – Phân luồng kết quả kiểm duyệt bằng Router (tr. 51)',
  },
  {
    step: 5,
    module: 'Update a Row',
    tool: 'Google Sheets',
    category: 'sheets',
    shortDesc: 'Cập nhật trạng thái bài viết',
    detail: 'Ghi cập nhật trạng thái tương ứng (“Đã duyệt” hoặc “Từ chối”) vào đúng dòng dữ liệu trên Sheet Lịch sử bài viết.',
    keyConfig: 'Kết quả hiển thị trực quan trên cột H – Trạng thái',
    image: '/assets/report/s2-step5-sheet-updated.png',
    figLabel: 'Hình 40 – Cập nhật trạng thái bài viết (tr. 52)',
  },
];

export const EVALUATION_TABLE_5 = [
  { stt: 1, metric: 'Xây dựng quy trình Marketing tự động bằng Make', result: 'Hoàn thành quy trình tạo bài viết bằng Gemini, lưu lịch sử và gửi email phê duyệt.', status: 'Đạt' },
  { stt: 2, metric: 'Số lượng bài viết được tạo', result: 'Gemini tạo 30 bài viết Marketing cho thương hiệu LED Hiệp Tân.', status: 'Đạt' },
  { stt: 3, metric: 'Số lượng bài viết được phê duyệt', result: '16/30 bài được công ty phê duyệt, đạt tỷ lệ 53,33%.', status: 'Đạt một phần' },
  { stt: 4, metric: 'Số lượng bài viết không được phê duyệt', result: '14/30 bài không được phê duyệt, chiếm 46,67%.', status: 'Ghi nhận' },
  { stt: 5, metric: 'Số lượng bài viết được đăng tải', result: '9/16 bài được duyệt đã đăng lên mạng xã hội, đạt tỷ lệ 56,25%.', status: 'Đạt một phần' },
  { stt: 6, metric: 'Số bài đã duyệt nhưng chưa đăng', result: '7/16 bài đã được duyệt nhưng chưa đăng tải.', status: 'Ghi nhận' },
  { stt: 7, metric: 'Thời gian / năng suất thực hiện bài viết', result: 'Phương pháp cũ: khoảng 1 bài/ngày. Sử dụng Make: có thể tạo khoảng 3 bài/ngày (gấp ~3 lần).', status: 'Ước tính' },
  { stt: 8, metric: 'Số lần chỉnh sửa hình ảnh', result: 'Thực hiện 16 lần chỉnh sửa hình ảnh cho các bài viết.', status: 'Đạt' },
  { stt: 9, metric: 'Số lượng hình ảnh thiết kế', result: 'Hoàn thành 16 hình ảnh truyền thông sản phẩm đèn LED.', status: 'Đạt' },
];

export const REJECTION_TABLE_6 = [
  { stt: 1, group: 'Thông tin sản phẩm chưa chính xác', symptom: 'Sai hoặc thiếu thông số, đặc điểm sản phẩm', count: 'Chờ thống kê' },
  { stt: 2, group: 'Giọng văn chưa phù hợp', symptom: 'Cách diễn đạt chưa tự nhiên hoặc chưa đúng định hướng thương hiệu', count: 'Chờ thống kê' },
  { stt: 3, group: 'Nội dung trùng lặp', symptom: 'Góc khai thác hoặc cách triển khai tương tự bài viết trước', count: 'Chờ thống kê' },
  { stt: 4, group: 'Nội dung chưa đáp ứng chủ đề', symptom: 'Thông tin chưa sát mục tiêu hoặc nhu cầu khách hàng', count: 'Chờ thống kê' },
  { stt: 5, group: 'Nguyên nhân khác', symptom: 'Các góp ý khác được ghi nhận trong Email', count: 'Chờ thống kê' },
];

export const GALLERY_ITEMS = [
  {
    id: 'fanpage-posts',
    title: 'Các bài đăng sản phẩm trên Fanpage LED Hiệp Tân',
    category: 'Bài đăng Fanpage',
    description: 'Minh họa thực tế gồm: Trần nhà trước & sau lắp LED, LED dây mềm 12V–24V–220V, Tiêu chí chọn màn hình LED trong nhà và Thay card màn hình LED khác model.',
    image: '/assets/report/gallery-fanpage-posts.jpg',
    figLabel: 'Hình 46 – Một số bài đăng sản phẩm trên Fanpage (tr. 61)',
  },
  {
    id: 'noel-posts',
    title: 'Chuỗi bài đăng chiến dịch mùa lễ Noel',
    category: 'Bài đăng Fanpage',
    description: 'Các ấn phẩm truyền thông dịp Giáng Sinh: Sân khấu Giáng Sinh, Chuẩn bị mùa Noel và Thánh Đường Tuyết.',
    image: '/assets/report/gallery-noel-posts.jpg',
    figLabel: 'Hình 47 – Bài đăng sản phẩm cho dịp lễ Noel (tr. 62)',
  },
  {
    id: 'thanh-duong-tuyet',
    title: 'Chi tiết bài đăng “Thánh Đường Tuyết”',
    category: 'Bài đăng Fanpage',
    description: 'Sản phẩm hoàn thiện kết hợp nội dung AI đã hiệu chỉnh và hình ảnh thực tế (LED đúc F5/F8, LED bát, LED ruồi) đăng trên Fanpage ngày 7/11.',
    image: '/assets/report/post-thanh-duong-tuyet.jpg',
    figLabel: 'Hình 44 – Bài đăng sản phẩm trên Fanpage LED Hiệp Tân (tr. 56)',
  },
  {
    id: 'canva-all',
    title: 'Tổng hợp thiết kế hình ảnh trên Canva',
    category: 'Thiết kế Canva',
    description: 'Bộ sưu tập các mẫu thiết kế truyền thông sản phẩm đèn LED được lưu trữ và quản lý trực tiếp trên Canva.',
    image: '/assets/report/gallery-canva-all.jpg',
    figLabel: 'Hình 45 – Thiết kế hình ảnh sản phẩm LED Hiệp Tân (tr. 60)',
  },
  {
    id: 'canva-16',
    title: '16 thiết kế hình ảnh sản phẩm cho bài viết',
    category: 'Thiết kế Canva',
    description: 'Danh sách hình ảnh truyền thông hoàn thành trong 15 tuần thực tập phục vụ nội dung Fanpage LED Hiệp Tân.',
    image: '/assets/report/canva-designs-grid.jpg',
    figLabel: 'Hình 10 – Thiết kế hình ảnh sản phẩm cho bài viết (tr. 19)',
  },
  {
    id: 'drive-articles',
    title: 'Thư mục bài viết hoàn chỉnh trên Google Drive',
    category: 'Nội dung & Drive',
    description: 'Kho lưu trữ các bài viết hoàn chỉnh sau khi nhận phản hồi kiểm duyệt từ doanh nghiệp (b10–b15).',
    image: '/assets/report/drive-articles-2.jpg',
    figLabel: 'Hình 41 – Bài viết hoàn chỉnh sau khi được phản hồi (tr. 53)',
  },
];

export const APPROVAL_PIE_DATA = [
  { name: 'Đã phê duyệt', value: 16, pct: '53,33%', color: '#16A34A' },
  { name: 'Chưa được chấp thuận', value: 14, pct: '46,67%', color: '#DC2626' },
];

export const PUBLISH_STATUS_DATA = [
  { name: 'Đã đăng tải', value: 9, pct: '56,25%', color: '#2563EB' },
  { name: 'Đã duyệt, chưa đăng', value: 7, pct: '43,75%', color: '#F97316' },
];

export const PRODUCTIVITY_DATA = [
  { method: 'Thủ công (ước tính)', articlesPerDay: 1, fill: '#64748B' },
  { method: 'Make + Gemini AI (ước tính)', articlesPerDay: 3, fill: '#F97316' },
];

export interface ReferenceItem {
  id: string;
  authorYear: string;
  title: string;
  source: string;
  url?: string;
}

export const ACADEMIC_REFERENCES: ReferenceItem[] = [
  {
    id: 'ref-1',
    authorYear: 'Chaffey, D. & Ellis-Chadwick, F. (2022)',
    title: 'Digital marketing: Strategy, implementation and practice (8th edn.)',
    source: 'Harlow: Pearson.',
  },
  {
    id: 'ref-2',
    authorYear: 'OECD (2025)',
    title: 'The 2025 OECD definition of e-commerce and guidelines for interpretation',
    source: 'Paris: OECD Publishing.',
    url: 'https://doi.org/10.1787/2254f1de-en',
  },
  {
    id: 'ref-3',
    authorYear: 'Heitmann, M. (2024)',
    title: 'Generative AI for marketing content creation: New rules for an old game',
    source: 'NIM Marketing Intelligence Review, 16(1), pp. 10–17.',
    url: 'https://doi.org/10.2478/nimmir-2024-0002',
  },
  {
    id: 'ref-4',
    authorYear: 'Kshetri, N., Dwivedi, Y.K., Davenport, T.H. & Panteli, N. (2024)',
    title: 'Generative artificial intelligence in marketing: Applications, opportunities, challenges, and research agenda',
    source: 'International Journal of Information Management, 75, article 102716.',
    url: 'https://doi.org/10.1016/j.ijinfomgt.2023.102716',
  },
  {
    id: 'ref-5',
    authorYear: 'Pamungkas, B.A., Mahardhika, D. & Marniwati (2025)',
    title: 'Marketing automation in academic literature: A systematic analysis of its definitions and categories',
    source: 'Journal of Economics and Business UBS, 14(5).',
    url: 'https://doi.org/10.52644/m9e86y14',
  },
  {
    id: 'ref-6',
    authorYear: 'Canva (2021, 2025, n.d.)',
    title: 'New logo, same Canva · About Canva · Use Magic Design to generate design templates',
    source: 'Canva Official Resources (truy cập 14/12/2026).',
    url: 'https://www.canva.com/about/',
  },
  {
    id: 'ref-7',
    authorYear: 'Google (2025, n.d.)',
    title: 'About Gemini models · Send or unsend Gmail messages',
    source: 'Google Help Center (truy cập 13/12/2026).',
    url: 'https://support.google.com/gemini/answer/18648722',
  },
  {
    id: 'ref-8',
    authorYear: 'LED Hiệp Tân (2023, 2026)',
    title: 'Giới thiệu LED Hiệp Tân & Danh mục sản phẩm chính thức',
    source: 'Công ty TNHH Thiết bị điện Ngọc Anh (truy cập 07/12/2026).',
    url: 'https://ledhieptan.com/san-pham.html',
  },
  {
    id: 'ref-9',
    authorYear: 'Make (2022, 2025a, 2025b, 2026)',
    title: 'Integromat evolves to Make · Types of modules · What’s a scenario · Make apps documentation',
    source: 'Make Official Documentation (truy cập 10/12/2026).',
    url: 'https://apps.make.com/make',
  },
];

