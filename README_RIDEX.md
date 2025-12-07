# RideX User App

Ứng dụng đặt xe RideX cho người dùng - Phiên bản Android

## 🚀 Tính năng

- Đăng nhập / Đăng ký
- Đặt xe (Car, Bike, Premium)
- Xem bản đồ và vị trí tài xế
- Lịch sử chuyến đi
- Thanh toán đa dạng
- Đánh giá tài xế

## 📁 Cấu trúc thư mục

```
RideXUser/
├── android/              # Android native code
├── ios/                 # iOS native code (nếu cần)
├── src/
│   ├── assets/          # Hình ảnh, icons, fonts
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   ├── components/      # Components tái sử dụng
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── index.ts
│   ├── config/          # Cấu hình app
│   │   └── api.ts
│   ├── constants/       # Constants (colors, dimensions)
│   │   ├── colors.ts
│   │   ├── dimensions.ts
│   │   └── index.ts
│   ├── context/         # React Context
│   ├── hooks/           # Custom hooks
│   ├── navigation/      # Navigation setup
│   │   └── AppNavigator.tsx
│   ├── screens/         # Màn hình chính
│   │   ├── HomeScreen.tsx
│   │   └── LoginScreen.tsx
│   ├── services/        # API services
│   │   └── api.service.ts
│   ├── store/           # State management (Redux/Zustand)
│   ├── types/           # TypeScript types
│   │   └── index.ts
│   └── utils/           # Utility functions
│       └── validation.ts
├── App.tsx              # Entry point
├── package.json
└── tsconfig.json
```

## 🛠️ Cài đặt

### Yêu cầu

- Node.js >= 20.19.4
- npm hoặc yarn
- Android Studio
- JDK 17

### Bước cài đặt

1. Clone repository

2. Cài đặt dependencies:
```bash
npm install
```

3. Cài đặt pods (nếu chạy iOS):
```bash
cd ios && pod install && cd ..
```

4. Chạy ứng dụng:

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

## 📦 Dependencies chính

- **React Native 0.82.1** - Framework chính
- **React Navigation** - Điều hướng
- **React Native Maps** - Bản đồ
- **Axios** - HTTP client
- **AsyncStorage** - Local storage
- **React Native Gesture Handler** - Xử lý cử chỉ
- **React Native Vector Icons** - Icons

## 🎨 UI/UX

App sử dụng design system với:
- Màu chủ đạo: Blue (#1E88E5)
- Màu phụ: Orange (#FFA726)
- Typography: System default
- Spacing: 4, 8, 16, 24, 32px

## 🔐 Bảo mật

- JWT Authentication
- Secure storage với AsyncStorage
- API token refresh tự động
- Input validation

## 📱 Tính năng sắp tới

- [ ] Realtime tracking với Socket.io
- [ ] Push notifications
- [ ] Ví điện tử
- [ ] Mã giảm giá
- [ ] Đánh giá và review
- [ ] Chat với tài xế
- [ ] Multiple languages

## 🧪 Testing

```bash
npm test
```

## 📝 License

MIT

## 👥 Contributors

- Đội ngũ phát triển RideX

## 📞 Liên hệ

- Email: support@ridex.com
- Website: https://ridex.com
