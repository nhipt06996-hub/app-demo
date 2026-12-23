import rawSheets from './sheetsData.json';

export interface KeHoachRow {
  'Mã Bài': string;
  'Chủ Đề': string;
  'Mục Tiêu': string;
  'Đối Tượng': string;
  'Thông Điệp': string;
  'Định Dạng': string;
  CTA: string;
  'Trạng Thái': string;
}

export interface KhoSpRow {
  'Mã SP': string;
  'Tên SP': string;
  'Nhóm SP': string;
  'Đặc điểm': string;
  'Ứng dụng': string;
  'Hình ảnh': string;
  'Link SP': string;
}

export interface SpChuDeRow {
  'Mã bài': string;
  'Mã SP': string;
  'Vai trò trong bài': string;
}

export interface LichSuRow {
  'Mã bài': string;
  'Chủ đề': string;
  'Mã SP': string;
  'Góc khai thác': string;
  'Tiêu đề': string;
  'Nội dung': string;
  'Ngày tạo'?: string;
  'Trạng thái': string;
}

export const SHEETS_DATA = {
  keHoach: rawSheets.keHoach as KeHoachRow[],
  khoSp: rawSheets.khoSp as KhoSpRow[],
  spChuDe: rawSheets.spChuDe as SpChuDeRow[],
  lichSu: rawSheets.lichSu as LichSuRow[],
};

export const SHEET_DOWNLOAD_URLS = {
  keHoach: '/assets/aistudio/K__HO_CH_B_I_VI_T_-_LED_HI_P_T_N_ea35c08e',
  khoSp: '/assets/aistudio/KHO_S_N_PH_M_-_LED_HI_P_T_N_4e816504',
  spChuDe: '/assets/aistudio/S_N_PH_M_THEO_CH_____-_LED_HI_P_T_N_d63e2daa',
  lichSu: '/assets/aistudio/L_CH_S__B_I_VI_T_-_LED_HI_P_T_N_9d9b9381',
};

export const PRODUCT_CATALOG_URL = 'https://ledhieptan.com/san-pham.html';
