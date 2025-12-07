# PHÂN TÍCH YÊU CẦU THIẾT KẾ - NHÓM AUTHENTICATION

## TỔNG QUAN
Xây dựng flow authentication hoàn chỉnh cho ứng dụng RideX User, bao gồm 5 màn hình chính:
1. Splash Screen (kiểm tra trạng thái đăng nhập)
2. Onboarding (giới thiệu app - 3 slides)
3. Login (đăng nhập số điện thoại + mật khẩu)
4. Register (đăng ký thông tin cơ bản)
5. Profile Setup (hoàn thiện thông tin cá nhân + avatar)

---

## 1. SPLASH SCREEN

### Mục đích
- Màn hình khởi động đầu tiên khi mở app
- Kiểm tra trạng thái đăng nhập (JWT token)
- Chuyển hướng người dùng đến màn hình phù hợp

### Yêu cầu chức năng
- **Hiển thị**: Logo RideX với nền màu primary (#1E88E5) hoặc trắng
- **Tải config**: Remote config, version check
- **Logic kiểm tra JWT**:
  - Token hợp lệ → Home Map
  - Token không hợp lệ → Onboarding (lần đầu) hoặc Login (đã onboard)
- **Note**: Tạm thời bỏ logic kiểm tra phức tạp, chỉ delay 2s rồi chuyển

### Thiết kế UI
```
┌─────────────────────┐
│                     │
│                     │
│     [LOGO RIDEX]    │
│     (centered)      │
│                     │
│   Loading spinner   │
│                     │
└─────────────────────┘
```

### Technical Notes
- Component: `SplashScreen.tsx`
- Navigation flow: Splash → Onboarding → Login → Register → ProfileSetup → Home
- Sử dụng AsyncStorage để lưu trạng thái đã xem Onboarding
- Delay 2-3s để hiển thị logo

---

## 2. ONBOARDING (3 SLIDES)

### Mục đích
- Giới thiệu tính năng chính của app cho người dùng mới
- Chỉ hiển thị 1 lần duy nhất (lưu flag vào AsyncStorage)

### Yêu cầu chức năng
**Slide 1**: "Đặt xe nhanh – đáng tin cậy"
- Illustration: Xe đang chạy hoặc icon book
- Description: Đặt xe chỉ với vài thao tác đơn giản

**Slide 2**: "Giá động minh bạch như cổ phiếu"
- Illustration: Biểu đồ giá cả
- Description: Giá cước minh bạch, cập nhật realtime

**Slide 3**: "Theo dõi lộ trình realtime"
- Illustration: Bản đồ với route
- Description: Theo dõi tài xế và chuyến đi trực tiếp

### Thiết kế UI
```
┌─────────────────────┐
│   [Skip]            │  ← Button góc trên phải
│                     │
│   [Illustration]    │
│                     │
│    Tiêu đề slide    │
│   Mô tả chi tiết    │
│                     │
│     ● ○ ○           │  ← Dots indicator
│                     │
│   [Tiếp tục/Next]   │  ← Button primary
└─────────────────────┘
```

### Technical Notes
- Component: `OnboardingScreen.tsx`
- Sử dụng FlatList hoặc react-native-swiper
- AsyncStorage key: `@ridex:hasSeenOnboarding`
- Skip button chuyển thẳng đến Login
- Slide cuối cùng button "Bắt đầu" thay vì "Next"

---

## 3. LOGIN SCREEN

### Mục đích
- Cho phép người dùng đăng nhập vào hệ thống
- Hỗ trợ đăng nhập bằng số điện thoại + mật khẩu

### Yêu cầu chức năng
- **Input số điện thoại**: 
  - Format: +84 followed by 9-10 digits
  - Validation: Kiểm tra định dạng số VN
  - Auto format: Tự động thêm +84
- **Input mật khẩu**:
  - SecureTextEntry
  - Toggle show/hide password
  - Minimum 8 ký tự
- **Nút đăng nhập**: 
  - Call API login
  - Lưu JWT token vào AsyncStorage
  - Kiểm tra: Nếu profile chưa hoàn thiện → ProfileSetup, ngược lại → Home
- **Link "Chưa có tài khoản? Đăng ký ngay"**: Navigate to Register
- **Link "Quên mật khẩu?"**: (Có thể implement sau)

### Thiết kế UI
```
┌─────────────────────┐
│                     │
│   [LOGO RIDEX]      │
│                     │
│  Đăng nhập          │
│                     │
│  ┌─────────────┐    │
│  │ Số điện thoại│   │ ← Icon phone
│  └─────────────┘    │
│                     │
│  ┌─────────────┐    │
│  │ Mật khẩu    │👁 │ ← Icon lock + toggle
│  └─────────────┘    │
│                     │
│  [Quên mật khẩu?]   │ ← Right align
│                     │
│  [ĐĂNG NHẬP]        │ ← Primary button
│                     │
│  Chưa có tài khoản? │
│  [Đăng ký ngay]     │ ← Link
└─────────────────────┘
```

### Technical Notes
- Component: `LoginScreen.tsx` (đã có, cần refactor)
- Validation: Số điện thoại theo regex `/^(84|0[3|5|7|8|9])+([0-9]{8})$/`
- API endpoint: `POST /api/auth/login`
- Response: `{ token, user: { id, phone, isProfileComplete } }`
- Navigation logic:
  - `isProfileComplete === false` → ProfileSetup
  - `isProfileComplete === true` → Home

---

## 4. REGISTER SCREEN

### Mục đích
- Đăng ký tài khoản mới cho người dùng lần đầu
- Thu thập thông tin cơ bản

### Yêu cầu chức năng
- **Input fields**:
  1. **Họ và tên**: TextInput, required
  2. **Số điện thoại**: Format +84, unique check
  3. **Mật khẩu**: Minimum 8 ký tự, show/hide toggle
  4. **Xác nhận mật khẩu**: Match validation
  5. **Ngày sinh**: DatePicker (DD/MM/YYYY)
  6. **Giới tính**: Dropdown/Picker (Nam, Nữ, Khác)
- **Checkbox**: "Tôi đồng ý với điều khoản và chính sách"
- **Nút đăng ký**: 
  - Disabled nếu chưa tick checkbox
  - Call API register
  - Thành công → ProfileSetup (upload avatar)

### Thiết kế UI
```
┌─────────────────────┐
│  ← [Back]  Đăng ký  │ ← Header
│                     │
│  ┌─────────────┐    │
│  │ Họ và tên   │    │
│  └─────────────┘    │
│                     │
│  ┌─────────────┐    │
│  │ Số điện thoại│   │
│  └─────────────┘    │
│                     │
│  ┌─────────────┐    │
│  │ Mật khẩu    │👁 │
│  └─────────────┘    │
│                     │
│  ┌─────────────┐    │
│  │ Xác nhận MK │👁 │
│  └─────────────┘    │
│                     │
│  ┌─────────────┐    │
│  │ Ngày sinh   │📅 │
│  └─────────────┘    │
│                     │
│  ┌─────────────┐    │
│  │ Giới tính   │▼  │
│  └─────────────┘    │
│                     │
│  ☑ Đồng ý điều khoản│
│                     │
│  [ĐĂNG KÝ]          │
│                     │
│  Đã có tài khoản?   │
│  [Đăng nhập]        │
└─────────────────────┘
```

### Technical Notes
- Component: `RegisterScreen.tsx` (tạo mới)
- Validation:
  - Tên: Không trống, > 2 ký tự
  - SĐT: Unique check với API
  - Password: >= 8 chars, có chữ và số
  - Confirm password: Match với password
  - Ngày sinh: >= 16 tuổi
- API endpoint: `POST /api/auth/register`
- Request body:
```json
{
  "fullName": "Nguyen Van A",
  "phone": "+84901234567",
  "password": "password123",
  "dateOfBirth": "1990-01-01",
  "gender": "male"
}
```
- Response: `{ token, user: { id, phone, isProfileComplete: false } }`

---

## 5. PROFILE SETUP SCREEN

### Mục đích
- Hoàn thiện thông tin cá nhân sau khi đăng ký
- Upload avatar
- Có thể skip và hoàn thiện sau

### Yêu cầu chức năng
- **Avatar upload**:
  - Hiển thị placeholder circular avatar
  - Bottom sheet: "Chụp ảnh" / "Chọn từ thư viện"
  - Crop image (optional)
  - Upload lên server
- **Display thông tin**:
  - Tên (editable)
  - Số điện thoại (readonly, đã đăng ký)
  - Ngày sinh (editable nếu chưa có)
  - Giới tính (editable nếu chưa có)
- **Buttons**:
  - "Hoàn thành" (Primary) → Call API update profile → Navigate to Home
  - "Bỏ qua" (Text button) → Navigate to Home (có thể cập nhật sau)

### Thiết kế UI
```
┌─────────────────────┐
│  Hoàn thiện hồ sơ   │ ← Header
│      [Bỏ qua]       │ ← Top right
│                     │
│       ┌───┐         │
│       │ A │  📷     │ ← Avatar circular + camera icon
│       └───┘         │
│   Thêm ảnh đại diện │
│                     │
│  ┌─────────────┐    │
│  │ Họ và tên   │    │ ← Pre-filled from register
│  └─────────────┘    │
│                     │
│  ┌─────────────┐    │
│  │ SĐT (locked)│    │ ← Readonly
│  └─────────────┘    │
│                     │
│  ┌─────────────┐    │
│  │ Ngày sinh   │📅 │
│  └─────────────┘    │
│                     │
│  ┌─────────────┐    │
│  │ Giới tính   │▼  │
│  └─────────────┘    │
│                     │
│  [HOÀN THÀNH]       │ ← Primary button
└─────────────────────┘
```

### Technical Notes
- Component: `ProfileSetupScreen.tsx` (tạo mới)
- Libraries:
  - `react-native-image-picker` hoặc `expo-image-picker`
  - `react-native-image-crop-picker` (optional)
- API endpoints:
  - `POST /api/users/avatar` (upload file)
  - `PATCH /api/users/profile` (update info)
- Avatar upload:
  - Compress image trước khi upload
  - Max size: 2MB
  - Format: JPG, PNG
- Navigation: ProfileSetup → Home (replace stack để không back được)

---

## NAVIGATION FLOW

```
[Splash Screen]
     ↓ (2s delay)
     ↓ (check AsyncStorage: hasSeenOnboarding)
     ↓
     ├─→ NO → [Onboarding] → [Login]
     │
     └─→ YES → [Login]
                  ↓
            Click "Đăng ký"
                  ↓
              [Register]
                  ↓
           (API success)
                  ↓
           [Profile Setup]
                  ↓
           (Save profile)
                  ↓
               [Home]

Alternative flow (đã đăng nhập):
[Splash] → (check JWT valid) → [Home]
```

---

## CẤU TRÚC FILE CẦN TẠO/SỬA

### Tạo mới:
1. `/src/screens/SplashScreen.tsx`
2. `/src/screens/OnboardingScreen.tsx`
3. `/src/screens/RegisterScreen.tsx`
4. `/src/screens/ProfileSetupScreen.tsx`

### Sửa đổi:
1. `/src/screens/LoginScreen.tsx` (refactor: số điện thoại, navigation logic)
2. `/src/navigation/AppNavigator.tsx` (thêm routes mới)

### Thêm vào RootStackParamList:
```typescript
export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  ProfileSetup: undefined;
  Home: undefined;
};
```

---

## DEPENDENCIES CẦN CÀI

```bash
# Image picker
npm install react-native-image-picker
npm install --save-dev @types/react-native-image-picker

# Date picker
npm install @react-native-community/datetimepicker

# AsyncStorage
npm install @react-native-async-storage/async-storage

# Picker (for gender dropdown)
npm install @react-native-picker/picker
```

---

## CONSTANTS CẦN BỔ SUNG

```typescript
// src/constants/asyncStorage.ts
export const STORAGE_KEYS = {
  HAS_SEEN_ONBOARDING: '@ridex:hasSeenOnboarding',
  AUTH_TOKEN: '@ridex:authToken',
  USER_INFO: '@ridex:userInfo',
};

// src/constants/validation.ts
export const PHONE_REGEX = /^(84|0[3|5|7|8|9])+([0-9]{8})$/;
export const PASSWORD_MIN_LENGTH = 8;
export const MIN_AGE = 16;
```

---

## THỨ TỰ THỰC HIỆN

### Phase 1: Setup Navigation & Splash
1. ✅ Cài dependencies
2. ✅ Tạo SplashScreen.tsx
3. ✅ Update AppNavigator với tất cả routes
4. ✅ Test navigation flow

### Phase 2: Onboarding
1. ✅ Tạo OnboardingScreen.tsx với 3 slides
2. ✅ Implement Skip & Next logic
3. ✅ AsyncStorage integration
4. ✅ Test flow Splash → Onboarding → Login

### Phase 3: Register
1. ✅ Tạo RegisterScreen.tsx
2. ✅ Implement all input fields với validation
3. ✅ Date picker & Gender picker
4. ✅ Terms checkbox
5. ✅ Test navigation Register → ProfileSetup

### Phase 4: Profile Setup
1. ✅ Tạo ProfileSetupScreen.tsx
2. ✅ Image picker integration
3. ✅ Avatar upload UI
4. ✅ Form validation & API call
5. ✅ Test flow ProfileSetup → Home

### Phase 5: Refactor Login
1. ✅ Update LoginScreen với số điện thoại
2. ✅ Phone validation
3. ✅ Navigation logic (check isProfileComplete)
4. ✅ Integration testing toàn bộ flow

---

## NOTES QUAN TRỌNG

1. **Tạm thời MOCK API**: Vì chưa có backend, sẽ:
   - Mock response với setTimeout
   - Lưu data vào AsyncStorage
   - Log ra console để debug

2. **Validation**: Tất cả validation phải làm ở client-side trước
   - Real-time validation khi user nhập
   - Show error message rõ ràng
   - Disable submit button khi có lỗi

3. **Navigation**: Dùng `replace` thay vì `navigate` cho:
   - Splash → Onboarding
   - ProfileSetup → Home
   - Để user không back về màn hình trước

4. **UX**: 
   - Loading state cho tất cả API calls
   - Toast message cho success/error
   - Keyboard avoiding view
   - Auto-scroll to error field

5. **Assets cần có**:
   - Logo RideX (đã có)
   - 3 illustrations cho Onboarding (có thể dùng placeholder text tạm)
   - Icon cho các input fields

---

## CHECKLIST HOÀN THÀNH

- [ ] SplashScreen hoạt động và chuyển hướng đúng
- [ ] Onboarding hiển thị 3 slides với Skip/Next
- [ ] RegisterScreen validate đầy đủ và gọi mock API
- [ ] ProfileSetupScreen upload avatar và update profile
- [ ] LoginScreen login với SĐT và navigate đúng
- [ ] Navigation flow hoàn chỉnh từ Splash → Home
- [ ] AsyncStorage lưu trữ token và user info
- [ ] UI/UX consistent với HomeScreen hiện tại
- [ ] Test trên emulator Android
- [ ] Code clean, có comments, follow conventions

---

*Phân tích hoàn tất. Sẵn sàng bắt đầu implement.*
