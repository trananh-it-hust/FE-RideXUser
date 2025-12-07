# PHÂN TÍCH YÊU CẦU - NHÓM PROFILE (Account Screen)

## TỔNG QUAN
Xây dựng màn hình **Account/Profile** hoàn chỉnh với tất cả tính năng quản lý tài khoản trong **MỘT MÀN HÌNH duy nhất**. Màn hình này sẽ thay thế tab "Tài khoản" hiện tại ở bottom navigation.

---

## THIẾT KẾ LAYOUT

### Cấu trúc màn hình (ScrollView):

```
┌─────────────────────────────────┐
│  Header: "Tài khoản"            │
├─────────────────────────────────┤
│                                 │
│  [SECTION 1: PROFILE OVERVIEW]  │
│  ┌───────────────────────────┐  │
│  │ 👤  Avatar                │  │
│  │     Tên người dùng        │  │
│  │     +84 901234567         │  │
│  │                           │  │
│  │  🌟 Trust Score: 4.8/5   │  │
│  │  🚗 Tổng số chuyến: 45   │  │
│  └───────────────────────────┘  │
│                                 │
│  [SECTION 2: ACCOUNT ACTIONS]   │
│  > Chỉnh sửa thông tin cá nhân  │
│  > Quản lý địa chỉ              │
│                                 │
│  [SECTION 3: SETTINGS]          │
│  > Cài đặt thông báo            │
│  > Bảo mật & quyền riêng tư     │
│                                 │
│  [SECTION 4: LOGOUT - NỔI BẬT]  │
│  [  🚪 ĐĂNG XUẤT  ]             │
│                                 │
└─────────────────────────────────┘
```

---

## 1. PROFILE OVERVIEW (Section Header)

### Mục đích
Hiển thị thông tin tổng quan về người dùng ở đầu màn hình

### UI Design
```
┌─────────────────────────────────────┐
│  ┌───┐  Nguyễn Văn A               │
│  │ A │  +84 901234567         [>]  │ ← Nhấn để edit
│  └───┘                              │
│                                     │
│  ⭐ Trust Score: 4.8/5              │
│  🚗 Đã hoàn thành 45 chuyến        │
└─────────────────────────────────────┘
```

### Yêu cầu
- **Avatar**: Circular, 80x80px, hiển thị ảnh hoặc initials
- **Tên**: Bold, 20px
- **SĐT**: 14px, màu secondary
- **Icon edit**: Chevron-right để indicate có thể edit
- **Trust Score**: 
  - Icon sao ⭐
  - Score: 4.8/5 (mock data)
  - Màu: Gold/warning color
- **Tổng số chuyến**: 
  - Icon xe 🚗
  - Số chuyến: 45 (mock data từ AsyncStorage)

### Technical
- Component: `ProfileOverviewCard`
- Tap action: Navigate to Edit Profile (modal hoặc inline expand)
- Load user info từ AsyncStorage

---

## 2. EDIT PROFILE (Modal/Expandable Section)

### Mục đích
Cho phép user cập nhật thông tin cá nhân

### UI Design (Modal Bottom Sheet)
```
┌─────────────────────────────────────┐
│  Chỉnh sửa thông tin        [Đóng] │
├─────────────────────────────────────┤
│                                     │
│  ┌───┐  [Thay đổi ảnh]             │
│  │ A │                              │
│  └───┘                              │
│                                     │
│  Họ và tên                          │
│  ┌─────────────────────────────┐   │
│  │ Nguyễn Văn A                │   │
│  └─────────────────────────────┘   │
│                                     │
│  Số điện thoại (không đổi)         │
│  ┌─────────────────────────────┐   │
│  │ +84 901234567      🔒       │   │
│  └─────────────────────────────┘   │
│                                     │
│  Ngày sinh                          │
│  ┌─────────────────────────────┐   │
│  │ 01/01/1990                  │   │
│  └─────────────────────────────┘   │
│                                     │
│  Giới tính                          │
│  ○ Nam  ○ Nữ  ○ Khác              │
│                                     │
│  Email                              │
│  ┌─────────────────────────────┐   │
│  │ user@email.com              │   │
│  └─────────────────────────────┘   │
│                                     │
│  [     LƯU THAY ĐỔI     ]          │
│                                     │
└─────────────────────────────────────┘
```

### Yêu cầu
- **Avatar**: Tap để mở Image Picker (Camera/Gallery)
- **Họ tên**: Editable TextInput
- **SĐT**: Read-only (có icon lock), muốn đổi phải vào Privacy & Security
- **Ngày sinh**: DatePicker
- **Giới tính**: Radio buttons
- **Email**: TextInput (optional field)
- **Lưu button**: Primary color, disabled nếu không có thay đổi

### Technical
- Modal: `react-native-modal` hoặc native Modal
- Form validation giống RegisterScreen
- Update AsyncStorage sau khi save
- Show toast success

---

## 3. MANAGE ADDRESS (Navigation to separate screen)

### Mục đích
Quản lý danh sách địa chỉ thường dùng (Nhà, Công ty, Yêu thích)

### UI Design (List Item)
```
┌─────────────────────────────────────┐
│  🏠 Quản lý địa chỉ           [>]  │
│     Nhà, Công ty, Yêu thích        │
└─────────────────────────────────────┘
```

### Sub-screen Design
```
┌─────────────────────────────────────┐
│  ← Quản lý địa chỉ          [+ Thêm]│
├─────────────────────────────────────┤
│                                     │
│  🏠 Nhà                        [x]  │
│  123 Đường ABC, Quận 1, TP.HCM     │
│                                     │
│  🏢 Công ty                    [x]  │
│  456 Đường XYZ, Quận 3, TP.HCM     │
│                                     │
│  ⭐ Quán cafe quen              [x]  │
│  789 Đường DEF, Quận 2, TP.HCM     │
│                                     │
│  ⭐ Phòng gym                   [x]  │
│  321 Đường GHI, Quận 10, TP.HCM    │
│                                     │
└─────────────────────────────────────┘
```

### Yêu cầu
- **Danh sách**: FlatList hiển thị địa chỉ đã lưu
- **Icons**: 🏠 Home, 🏢 Work, ⭐ Favorite
- **Actions**:
  - Tap item: Edit địa chỉ
  - [x] button: Xóa địa chỉ (confirm dialog)
  - [+ Thêm]: Mở modal thêm địa chỉ mới
- **Add/Edit Modal**:
  - Label: Home/Work/Favorite
  - Địa chỉ: TextInput hoặc Map picker
  - Note: Optional memo

### Technical
- Screen: `ManageAddressScreen.tsx`
- Storage: AsyncStorage với key `@ridex:savedAddresses`
- Data structure:
```typescript
interface SavedAddress {
  id: string;
  type: 'home' | 'work' | 'favorite';
  label: string;
  address: string;
  coordinates?: { lat: number; lng: number };
  note?: string;
}
```

---

## 4. NOTIFICATION SETTINGS (Toggle List)

### Mục đích
Quản lý các loại thông báo nhận được

### UI Design (Modal/Expandable)
```
┌─────────────────────────────────────┐
│  🔔 Cài đặt thông báo         [>]  │
└─────────────────────────────────────┘

Expanded/Modal:
┌─────────────────────────────────────┐
│  Cài đặt thông báo          [Đóng] │
├─────────────────────────────────────┤
│                                     │
│  🎁 Ưu đãi & Khuyến mãi      [🔵]  │
│     Nhận thông báo về chương       │
│     trình giảm giá                  │
│                                     │
│  🚗 Trạng thái chuyến đi     [🔵]  │
│     Cập nhật khi tài xế đến,       │
│     bắt đầu & kết thúc chuyến      │
│                                     │
│  💰 Ví & Thanh toán          [🔵]  │
│     Thông báo giao dịch, nạp       │
│     tiền, hoàn tiền                 │
│                                     │
│  📢 Tin tức & Cập nhật       [⚪]  │
│     Tính năng mới, thông báo       │
│     từ RideX                        │
│                                     │
└─────────────────────────────────────┘
```

### Yêu cầu
- **Toggle switches**: React Native Switch component
- **4 loại thông báo**:
  1. **Ưu đãi & Khuyến mãi**: Icon 🎁, default ON
  2. **Trạng thái chuyến đi**: Icon 🚗, default ON (không tắt được - required)
  3. **Ví & Thanh toán**: Icon 💰, default ON
  4. **Tin tức & Cập nhật**: Icon 📢, default OFF
- **Description**: Subtitle nhỏ giải thích từng loại

### Technical
- Storage: AsyncStorage `@ridex:notificationSettings`
- Data structure:
```typescript
interface NotificationSettings {
  promotions: boolean;
  rideStatus: boolean; // Always true, disabled switch
  wallet: boolean;
  news: boolean;
}
```

---

## 5. PRIVACY & SECURITY (Navigation to separate screen)

### Mục đích
Các tùy chọn bảo mật quan trọng

### UI Design (List Item)
```
┌─────────────────────────────────────┐
│  🔒 Bảo mật & quyền riêng tư  [>]  │
└─────────────────────────────────────┘

Sub-screen:
┌─────────────────────────────────────┐
│  ← Bảo mật & quyền riêng tư         │
├─────────────────────────────────────┤
│                                     │
│  📱 Đổi số điện thoại          [>] │
│                                     │
│  🔐 Đổi mật khẩu               [>] │
│                                     │
│  🔔 Quyền ứng dụng             [>] │
│     Camera, Vị trí, Thông báo      │
│                                     │
│  ⚠️  Xóa tài khoản              [>] │
│     Xóa vĩnh viễn dữ liệu          │
│                                     │
└─────────────────────────────────────┘
```

### Yêu cầu

#### 5.1. Đổi số điện thoại
```
┌─────────────────────────────────────┐
│  Đổi số điện thoại          [Đóng] │
├─────────────────────────────────────┤
│                                     │
│  Số điện thoại hiện tại            │
│  +84 901234567                     │
│                                     │
│  Số điện thoại mới                 │
│  ┌─────────────────────────────┐   │
│  │ 0987654321                  │   │
│  └─────────────────────────────┘   │
│                                     │
│  ⚠️  Lưu ý: Bạn sẽ cần xác thực    │
│  OTP qua số mới                     │
│                                     │
│  [     GỬI MÃ XÁC THỰC     ]       │
│                                     │
└─────────────────────────────────────┘
```

#### 5.2. Đổi mật khẩu
```
┌─────────────────────────────────────┐
│  Đổi mật khẩu               [Đóng] │
├─────────────────────────────────────┤
│                                     │
│  Mật khẩu hiện tại                 │
│  ┌─────────────────────────────┐   │
│  │ ••••••••              👁    │   │
│  └─────────────────────────────┘   │
│                                     │
│  Mật khẩu mới                      │
│  ┌─────────────────────────────┐   │
│  │ ••••••••              👁    │   │
│  └─────────────────────────────┘   │
│                                     │
│  Xác nhận mật khẩu mới             │
│  ┌─────────────────────────────┐   │
│  │ ••••••••              👁    │   │
│  └─────────────────────────────┘   │
│                                     │
│  [     ĐỔI MẬT KHẨU     ]          │
│                                     │
└─────────────────────────────────────┘
```

#### 5.3. Quản lý quyền ứng dụng
```
┌─────────────────────────────────────┐
│  Quyền ứng dụng             [Đóng] │
├─────────────────────────────────────┤
│                                     │
│  📷 Camera                   [🔵]  │
│     Cho phép chụp ảnh đại diện     │
│                                     │
│  📍 Vị trí                   [🔵]  │
│     Xác định vị trí hiện tại       │
│     (Bắt buộc)                      │
│                                     │
│  🔔 Thông báo                [🔵]  │
│     Nhận thông báo chuyến đi       │
│                                     │
│  📁 Bộ nhớ                   [🔵]  │
│     Lưu ảnh và tệp đính kèm        │
│                                     │
│  ℹ️  Mở cài đặt hệ thống           │
│  [  Cài đặt quyền ứng dụng  ]      │
│                                     │
└─────────────────────────────────────┘
```

#### 5.4. Xóa tài khoản
```
┌─────────────────────────────────────┐
│  ⚠️  Xóa tài khoản          [Đóng] │
├─────────────────────────────────────┤
│                                     │
│  ⛔ Cảnh báo quan trọng             │
│                                     │
│  Hành động này không thể hoàn tác. │
│  Tất cả dữ liệu của bạn sẽ bị xóa  │
│  vĩnh viễn, bao gồm:               │
│                                     │
│  • Thông tin cá nhân               │
│  • Lịch sử chuyến đi               │
│  • Phương thức thanh toán          │
│  • Ưu đãi và điểm thưởng           │
│                                     │
│  Nhập "XOA TAI KHOAN" để xác nhận: │
│  ┌─────────────────────────────┐   │
│  │                             │   │
│  └─────────────────────────────┘   │
│                                     │
│  [     XÓA TÀI KHOẢN     ]         │
│  (disabled until typed correctly)   │
│                                     │
└─────────────────────────────────────┘
```

### Technical
- Screen: `PrivacySecurityScreen.tsx`
- Change phone: Mock OTP flow
- Change password: Validate current password
- App permissions: Link to `Linking.openSettings()`
- Delete account: Confirm dialog + typed confirmation

---

## 6. LOGOUT BUTTON (Nổi bật - QUAN TRỌNG)

### Mục đích
Đăng xuất khỏi tài khoản (nổi bật để user dễ thấy)

### UI Design
```
┌─────────────────────────────────────┐
│                                     │
│  ┌─────────────────────────────┐   │
│  │  🚪  ĐĂNG XUẤT              │   │ ← RED background
│  └─────────────────────────────┘   │
│                                     │
│  Phiên bản 1.0.0                   │ ← Footer text
│                                     │
└─────────────────────────────────────┘
```

### Yêu cầu
- **Button**: 
  - Red background (#F44336 hoặc COLORS.error)
  - White text, bold
  - Icon: door/exit (Ionicons: `exit-outline`)
  - Height: 56px
  - Full width với margin
  - Shadow/elevation
- **Action**: 
  - Show confirm dialog
  - Clear AsyncStorage (token, user info)
  - Navigate to Login (reset stack)
- **Position**: Cuối màn hình, sau tất cả sections
- **Footer**: App version bên dưới

### Confirm Dialog
```
┌─────────────────────────────────────┐
│                                     │
│       Đăng xuất?                   │
│                                     │
│  Bạn có chắc muốn đăng xuất khỏi   │
│  tài khoản không?                   │
│                                     │
│  [  Hủy  ]      [  Đăng xuất  ]   │
│                  ← Red button       │
│                                     │
└─────────────────────────────────────┘
```

---

## CẤU TRÚC FILE CẦN TẠO

### 1. Main Screen
- `/src/screens/AccountScreen.tsx` (thay thế HomeScreen trong tab Account)

### 2. Sub-screens
- `/src/screens/EditProfileScreen.tsx` (hoặc modal inline)
- `/src/screens/ManageAddressScreen.tsx`
- `/src/screens/NotificationSettingsScreen.tsx` (hoặc modal)
- `/src/screens/PrivacySecurityScreen.tsx`

### 3. Components
- `/src/components/ProfileOverviewCard.tsx`
- `/src/components/SettingMenuItem.tsx`
- `/src/components/LogoutButton.tsx`

### 4. Utils
- `/src/utils/permissions.ts` (check app permissions)

---

## DATA STRUCTURE

### User Profile (AsyncStorage)
```typescript
interface UserProfile {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  avatarUri?: string;
  trustScore: number; // 0-5
  totalTrips: number;
}
```

### Notification Settings
```typescript
interface NotificationSettings {
  promotions: boolean;
  rideStatus: boolean; // Always true
  wallet: boolean;
  news: boolean;
}
```

### Saved Addresses
```typescript
interface SavedAddress {
  id: string;
  type: 'home' | 'work' | 'favorite';
  label: string;
  address: string;
  coordinates?: { lat: number; lng: number };
  note?: string;
}
```

---

## NAVIGATION FLOW

```
[AccountScreen] (Tab)
    │
    ├─ Tap Profile Overview → EditProfileScreen (Modal)
    │
    ├─ Tap Manage Address → ManageAddressScreen (Stack)
    │   └─ Tap [+ Thêm] → AddAddressModal
    │   └─ Tap item → EditAddressModal
    │
    ├─ Tap Notification Settings → NotificationSettingsScreen (Modal)
    │
    ├─ Tap Privacy & Security → PrivacySecurityScreen (Stack)
    │   ├─ Tap Change Phone → ChangePhoneModal
    │   ├─ Tap Change Password → ChangePasswordModal
    │   ├─ Tap App Permissions → AppPermissionsModal
    │   └─ Tap Delete Account → DeleteAccountModal
    │
    └─ Tap Logout → Confirm Dialog → Login (Reset Stack)
```

---

## SECTION LAYOUT CHI TIẾT

```typescript
// AccountScreen structure
<ScrollView>
  {/* Section 1: Profile Overview */}
  <ProfileOverviewCard 
    user={userInfo}
    onPress={handleEditProfile}
  />

  {/* Section 2: Account Actions */}
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Tài khoản</Text>
    <SettingMenuItem 
      icon="person-outline"
      title="Chỉnh sửa thông tin cá nhân"
      onPress={() => navigation.navigate('EditProfile')}
    />
    <SettingMenuItem 
      icon="location-outline"
      title="Quản lý địa chỉ"
      subtitle="Nhà, Công ty, Yêu thích"
      onPress={() => navigation.navigate('ManageAddress')}
    />
  </View>

  {/* Section 3: Settings */}
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Cài đặt</Text>
    <SettingMenuItem 
      icon="notifications-outline"
      title="Cài đặt thông báo"
      onPress={() => navigation.navigate('NotificationSettings')}
    />
    <SettingMenuItem 
      icon="shield-outline"
      title="Bảo mật & quyền riêng tư"
      onPress={() => navigation.navigate('PrivacySecurity')}
    />
  </View>

  {/* Section 4: Logout */}
  <LogoutButton onPress={handleLogout} />

  {/* Footer */}
  <Text style={styles.version}>Phiên bản 1.0.0</Text>
</ScrollView>
```

---

## THỨ TỰ THỰC HIỆN

### Phase 1: Core Structure ✅
1. Create `AccountScreen.tsx` với layout cơ bản
2. Create `ProfileOverviewCard` component
3. Create `SettingMenuItem` component
4. Create `LogoutButton` component

### Phase 2: Profile Management ✅
1. Implement Edit Profile (modal or inline)
2. Update avatar, name, DOB, gender, email
3. Save to AsyncStorage

### Phase 3: Address Management ✅
1. Create `ManageAddressScreen`
2. List saved addresses
3. Add/Edit/Delete address
4. Mock map picker (input only for now)

### Phase 4: Settings ✅
1. Create `NotificationSettingsScreen`
2. Toggle switches for 4 notification types
3. Save preferences to AsyncStorage

### Phase 5: Privacy & Security ✅
1. Create `PrivacySecurityScreen`
2. Change phone (mock OTP)
3. Change password
4. App permissions (link to settings)
5. Delete account (with confirmation)

### Phase 6: Polish ✅
1. Logout with confirmation dialog
2. Clear AsyncStorage and navigate to Login
3. Add loading states
4. Add toast messages
5. Test entire flow

---

## CONSTANTS CẦN BỔ SUNG

```typescript
// src/constants/account.ts
export const TRUST_SCORE_MAX = 5;
export const DEFAULT_TRUST_SCORE = 4.5;

export const ADDRESS_TYPES = {
  HOME: 'home',
  WORK: 'work',
  FAVORITE: 'favorite',
} as const;

export const NOTIFICATION_TYPES = {
  PROMOTIONS: 'promotions',
  RIDE_STATUS: 'rideStatus',
  WALLET: 'wallet',
  NEWS: 'news',
} as const;
```

---

## NOTES QUAN TRỌNG

1. **Logout button MUST be prominent**: Red background, easy to find
2. **Mock data**: Trust score, total trips (random or from AsyncStorage)
3. **Phone number**: Cannot change in Edit Profile, must go to Privacy
4. **Ride status notification**: Always ON, cannot be disabled
5. **Delete account**: Require typed confirmation "XOA TAI KHOAN"
6. **All modals**: Use react-native-modal or native Modal
7. **Validation**: Reuse utils from RegisterScreen
8. **Icons**: Ionicons from react-native-vector-icons
9. **Permissions**: Use `Linking.openSettings()` to open system settings
10. **Version**: Get from `package.json` or hardcode "1.0.0"

---

*Phân tích hoàn tất. Sẵn sàng implement tất cả tính năng trong AccountScreen.*
