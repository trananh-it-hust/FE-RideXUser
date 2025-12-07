// Account/Profile related constants

export const TRUST_SCORE_MAX = 5;
export const DEFAULT_TRUST_SCORE = 4.5;

export const ADDRESS_TYPES = {
  HOME: 'home',
  WORK: 'work',
  FAVORITE: 'favorite',
} as const;

export const ADDRESS_LABELS = {
  home: 'Nhà',
  work: 'Công ty',
  favorite: 'Yêu thích',
};

export const ADDRESS_ICONS = {
  home: 'home',
  work: 'briefcase',
  favorite: 'star',
};

export const NOTIFICATION_TYPES = {
  PROMOTIONS: 'promotions',
  RIDE_STATUS: 'rideStatus',
  WALLET: 'wallet',
  NEWS: 'news',
} as const;

export const NOTIFICATION_LABELS = {
  promotions: 'Ưu đãi & Khuyến mãi',
  rideStatus: 'Trạng thái chuyến đi',
  wallet: 'Ví & Thanh toán',
  news: 'Tin tức & Cập nhật',
};

export const NOTIFICATION_DESCRIPTIONS = {
  promotions: 'Nhận thông báo về chương trình giảm giá',
  rideStatus: 'Cập nhật khi tài xế đến, bắt đầu & kết thúc chuyến',
  wallet: 'Thông báo giao dịch, nạp tiền, hoàn tiền',
  news: 'Tính năng mới, thông báo từ RideX',
};

export const NOTIFICATION_ICONS = {
  promotions: 'gift',
  rideStatus: 'car',
  wallet: 'wallet',
  news: 'megaphone',
};

export const APP_VERSION = '1.0.0';

export const DELETE_ACCOUNT_CONFIRMATION = 'XOA TAI KHOAN';
