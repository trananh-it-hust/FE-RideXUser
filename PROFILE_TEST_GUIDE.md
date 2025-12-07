# HƯỚNG DẪN TEST NHANH - PROFILE/ACCOUNT FEATURES

## 🚀 BUILD & RUN

```bash
# Đảm bảo đã có Node.js và dependencies
cd /home/haianh/projects/DATN/RideXUser

# Build và chạy Android
source ~/.nvm/nvm.sh && nvm use 22
npx react-native run-android
```

---

## ✅ CHECKLIST TEST THEO THỨ TỰ

### 1. Navigate to Account Screen ✓
- [ ] Mở app → Login thành công
- [ ] Ở màn Home, tap vào tab "Tài khoản" (bottom navigation)
- [ ] **Kết quả mong đợi**: Hiển thị AccountScreen với:
  - Header "Tài khoản"
  - ProfileOverviewCard (avatar + tên + SĐT + trust score + total trips)
  - Section "Tài khoản" (2 menu items)
  - Section "Cài đặt" (2 menu items)
  - Logout button màu đỏ
  - App version ở dưới cùng

---

### 2. Profile Overview Card ✓
- [ ] Kiểm tra avatar hiển thị initials (2 chữ cái đầu)
- [ ] Kiểm tra tên và SĐT
- [ ] Kiểm tra Trust Score hiển thị 4.8/5 với icon sao vàng
- [ ] Kiểm tra Total Trips hiển thị số ngẫu nhiên với icon xe
- [ ] **Tap vào card** → Navigate to EditProfile

---

### 3. Edit Profile Screen ✓
- [ ] **Avatar Upload**:
  - Tap avatar → Show 3 options (Hủy, Chụp ảnh, Chọn từ thư viện)
  - Chọn "Chụp ảnh" → Mở camera (cần permission)
  - Chọn "Chọn từ thư viện" → Mở gallery
  - Chọn ảnh → Hiển thị preview thay initials
  - Icon camera ở góc dưới phải avatar

- [ ] **Form Fields**:
  - Họ tên: Editable, validation khi sửa
  - SĐT: Read-only, có icon lock, text màu xám
  - Email: Optional, validation format email
  - Ngày sinh: Tap → DatePicker, không được chọn ngày tương lai
  - Giới tính: 3 radio buttons (Nam/Nữ/Khác) với icons

- [ ] **Save Button**:
  - Disabled khi chưa có thay đổi (opacity 0.5)
  - Enabled khi có thay đổi
  - Tap → Show loading (ActivityIndicator)
  - Success → Alert "Thành công" → Back to Account
  - Error → Alert "Lỗi"

- [ ] **Back Button**: Tap ← → Back to Account (changes not saved)

---

### 4. Manage Address Screen ✓
- [ ] **Empty State** (lần đầu):
  - Icon location lớn màu xám
  - Text "Chưa có địa chỉ nào"
  - Subtext hướng dẫn

- [ ] **Add Address**:
  - Tap [+] icon ở header → Modal mở
  - Modal title "Thêm địa chỉ mới"
  - 3 type options: Nhà (🏠), Công ty (🏢), Yêu thích (⭐)
  - Input: Tên địa chỉ (required), Địa chỉ (required, multiline), Ghi chú (optional)
  - Tap "LƯU ĐỊA CHỈ" → Modal đóng → Address hiển thị trong list

- [ ] **List Addresses**:
  - Mỗi item hiển thị: icon, tên, địa chỉ, ghi chú (nếu có)
  - Icon edit (✏️) và delete (🗑️) ở bên phải

- [ ] **Edit Address**:
  - Tap icon edit → Modal mở với data đã điền
  - Sửa thông tin → "LƯU ĐỊA CHỈ" → Update thành công

- [ ] **Delete Address**:
  - Tap icon delete → Confirm dialog "Bạn có chắc muốn xóa địa chỉ này không?"
  - Tap "Xóa" → Address biến mất khỏi list
  - Tap "Hủy" → Không xóa

- [ ] **Back Button**: Tap ← → Back to Account

---

### 5. Notification Settings Screen ✓
- [ ] **4 Notification Types**:
  1. **Ưu đãi & Khuyến mãi** (default ON)
     - Icon 🎁
     - Toggle ON/OFF works
     
  2. **Trạng thái chuyến đi** (ALWAYS ON - Bắt buộc)
     - Icon 🚗
     - Badge "Bắt buộc" màu xanh
     - Toggle disabled (cannot turn off)
     - Tap toggle → Alert "Không thể tắt..."
     
  3. **Ví & Thanh toán** (default ON)
     - Icon 💰
     - Toggle ON/OFF works
     
  4. **Tin tức & Cập nhật** (default OFF)
     - Icon 📢
     - Toggle ON/OFF works

- [ ] **Info Box**: Blue box with info icon and text about system settings

- [ ] **Persistence**: 
  - Toggle một setting → Back to Account → Vào lại → Check setting vẫn giữ nguyên

- [ ] **Back Button**: Tap ← → Back to Account

---

### 6. Privacy & Security Screen ✓

#### 6.1. Đổi Số Điện Thoại
- [ ] Tap "Đổi số điện thoại" → Modal mở
- [ ] Input số mới: 0987654321
- [ ] Tap "GỬI MÃ XÁC THỰC" → Loading 1.5s → Alert "Mã OTP đã được gửi..."
- [ ] Tap OK → Modal đóng
- [ ] Test validation: Số không hợp lệ → Show error

#### 6.2. Đổi Mật Khẩu
- [ ] Tap "Đổi mật khẩu" → Modal mở
- [ ] 3 password fields với show/hide toggles:
  - Mật khẩu hiện tại
  - Mật khẩu mới (min 8 chars)
  - Xác nhận mật khẩu mới
- [ ] Tap eye icon → Toggle show/hide password
- [ ] Test validation:
  - Empty fields → Show error
  - New password < 8 chars → Error "Mật khẩu phải có ít nhất 8 ký tự"
  - Confirm password không khớp → Error "Mật khẩu xác nhận không khớp"
- [ ] Valid data → Tap "ĐỔI MẬT KHẨU" → Loading 1.5s → Alert "Thành công" → Modal đóng

#### 6.3. Quyền Ứng Dụng
- [ ] Tap "Quyền ứng dụng" → Open system settings (Android Settings app)
- [ ] Menu item hiển thị subtitle: "Camera, Vị trí, Thông báo, Bộ nhớ"

#### 6.4. Xóa Tài Khoản (DANGER)
- [ ] Menu item màu đỏ (red background subtle)
- [ ] Icon warning màu đỏ
- [ ] Tap → Modal mở với warning box màu đỏ
- [ ] Warning box hiển thị:
  - Title "⛔ Cảnh báo quan trọng"
  - Description
  - List 4 items sẽ bị xóa
- [ ] Input confirmation: Phải nhập chính xác "XOA TAI KHOAN"
- [ ] Button "XÓA TÀI KHOẢN" disabled khi chưa nhập đúng
- [ ] Nhập đúng → Button enabled (màu đỏ)
- [ ] Tap button → Loading 2s → Alert "Tài khoản đã được xóa" → Navigate to Login
- [ ] Test: Nhập sai text → Button vẫn disabled

- [ ] **Back Button**: Tap ← → Back to Account

---

### 7. Logout Function ✓
- [ ] **Button Prominence**:
  - Background màu đỏ (#F44336)
  - Icon exit màu trắng
  - Text "ĐĂNG XUẤT" bold, white, uppercase
  - Shadow/elevation nổi bật

- [ ] **Tap Logout**:
  - Show confirm dialog "Đăng xuất?"
  - Description: "Bạn có chắc muốn đăng xuất khỏi tài khoản không?"
  - 2 buttons: "Hủy" (left) và "Đăng xuất" (right, red)

- [ ] **Confirm Logout**:
  - Tap "Đăng xuất" → Loading (button shows spinner)
  - Clear AsyncStorage (auth tokens)
  - Navigate to Login (reset navigation stack)
  - Cannot go back to Account (back button exits app)

- [ ] **Cancel**: Tap "Hủy" → Dialog đóng, vẫn ở Account

---

## 🔄 PERSISTENCE TESTS

### Test AsyncStorage
- [ ] Edit profile → Close app → Reopen → Check changes saved
- [ ] Add addresses → Close app → Reopen → Check addresses saved
- [ ] Toggle notifications → Close app → Reopen → Check settings saved
- [ ] Logout → All data cleared → Login lại → Fresh profile

---

## 📱 UI/UX TESTS

### Layout & Design
- [ ] All screens có consistent header (back, title, action)
- [ ] Spacing đồng nhất (DIMENSIONS constants)
- [ ] Colors match app theme (primary blue, error red)
- [ ] Icons từ Ionicons, size nhất quán
- [ ] Cards có shadow/elevation

### Responsive
- [ ] Scroll hoạt động smooth trên tất cả screens
- [ ] Modal heights không quá cao (max 90% screen)
- [ ] Text không bị cắt
- [ ] Touch targets ≥ 48px

### Loading States
- [ ] All buttons show ActivityIndicator khi loading
- [ ] Buttons disabled khi loading (opacity 0.5)

### Error Handling
- [ ] Validation errors hiển thị dưới inputs (màu đỏ)
- [ ] Alert dialogs cho errors
- [ ] Empty states có meaningful messages

---

## 🐛 EDGE CASES

- [ ] Không có internet → Mock API vẫn hoạt động (AsyncStorage)
- [ ] Avatar upload cancelled → Giữ nguyên avatar cũ
- [ ] Form validation với special characters
- [ ] Rất nhiều addresses (scroll list)
- [ ] Tên rất dài → Text không overflow
- [ ] Phone number format khác nhau → Validation works

---

## 📸 SCREENSHOTS CHECKLIST

Chụp screenshots các màn hình sau để báo cáo:

- [ ] AccountScreen (full screen)
- [ ] ProfileOverviewCard closeup
- [ ] EditProfileScreen với avatar
- [ ] EditProfileScreen DatePicker open
- [ ] ManageAddressScreen với addresses
- [ ] Add Address Modal
- [ ] NotificationSettingsScreen
- [ ] PrivacySecurityScreen
- [ ] Change Phone Modal
- [ ] Change Password Modal
- [ ] Delete Account Modal với warning
- [ ] Logout confirm dialog
- [ ] Login screen sau logout

---

## ⚠️ KNOWN LIMITATIONS (Mock)

1. **Camera/Gallery Picker**: Cần test trên device thật (không hoạt động trên emulator đầy đủ)
2. **OTP Flow**: Mock, không gửi SMS thật
3. **API Calls**: Tất cả mock với setTimeout, cần thay bằng real API sau
4. **Map Picker**: Địa chỉ nhập bằng text, chưa có map integration

---

## ✨ SUCCESS CRITERIA

✅ **Pass** nếu:
- Tất cả 7 sections hoạt động không crash
- Logout navigate về Login
- AsyncStorage lưu/load data đúng
- UI đẹp, consistent, không có layout issues
- Validation works cho all inputs
- Loading states hiển thị đúng
- Confirm dialogs cho destructive actions

❌ **Fail** nếu:
- App crash khi navigate
- AsyncStorage không save data
- Logout không clear data
- UI bị broken/overlapping
- Missing required features

---

**🎯 Mục tiêu: PASS 100% checklist trước khi deploy!**
