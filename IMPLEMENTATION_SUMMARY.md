# HOÀN THÀNH AUTHENTICATION FLOW

## ✅ Đã hoàn thành

### 1. Dependencies
- `@react-native-async-storage/async-storage` - Lưu trữ token, user info
- `@react-native-community/datetimepicker` - Chọn ngày sinh
- `@react-native-picker/picker` - Dropdown giới tính
- `react-native-image-picker` - Upload avatar

### 2. Constants & Utils
- **`src/constants/auth.ts`**: STORAGE_KEYS, PHONE_REGEX, PASSWORD_MIN_LENGTH, MIN_AGE
- **`src/utils/auth.ts`**: Validation functions (phone, password, name, age)

### 3. Screens
- ✅ **SplashScreen**: Logo + loading, kiểm tra token/onboarding status
- ✅ **OnboardingScreen**: 3 slides với icon, skip button, dots indicator
- ✅ **LoginScreen**: Đăng nhập số điện thoại + mật khẩu
- ✅ **RegisterScreen**: Form đầy đủ (name, phone, password, DOB, gender, terms)
- ✅ **ProfileSetupScreen**: Upload avatar, edit info, skip option

### 4. Navigation
- Updated AppNavigator với tất cả routes
- initialRouteName: "Splash"
- Flow: Splash → Onboarding → Login → Register → ProfileSetup → Home

## 🔧 CẦN LÀM TIẾP

### 1. Android Permissions (QUAN TRỌNG)
Thêm vào `android/app/src/main/AndroidManifest.xml`:

```xml
<manifest ...>
    <!-- Add these permissions -->
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
    
    <application ...>
        ...
    </application>
</manifest>
```

### 2. Build & Test
```bash
# Clean build
cd android && ./gradlew clean && cd ..

# Run app
source ~/.nvm/nvm.sh && nvm use 22 && npx react-native run-android
```

### 3. Test Flow
1. **Lần đầu mở app**: Splash → Onboarding → Login
2. **Đăng ký**: Click "Đăng ký ngay" → Fill form → ProfileSetup → Home
3. **Đăng nhập lại**: Splash → Login → Home (nếu profile complete)
4. **Clear data để test lại**:
```javascript
// Dev menu → Clear AsyncStorage hoặc:
AsyncStorage.clear()
```

## 📱 NAVIGATION FLOW

```
┌─────────────┐
│   Splash    │ (2s delay, check AsyncStorage)
└──────┬──────┘
       │
       ├─── hasSeenOnboarding = false ─→ Onboarding
       │                                      │
       │                                      ↓
       └─── hasSeenOnboarding = true ──→  Login
                                              │
                                              ├─ Click "Đăng ký" ─→ Register
                                              │                          │
                                              │                          ↓
                                              │                   ProfileSetup
                                              │                          │
                                              ↓                          ↓
                                            Home  ←───────────────────────
```

## 🎨 UI FEATURES

### Splash
- Logo RideX màu trắng trên nền primary
- Loading spinner

### Onboarding
- 3 slides: Car (blue), Chart (green), Map (orange)
- Swipeable với dots indicator
- Skip button góc trên
- Next/Bắt đầu button

### Login
- Input: Phone (validate VN format), Password (show/hide)
- Link: Quên mật khẩu, Đăng ký ngay
- Loading state

### Register
- Input: Name, Phone, Password, Confirm, DOB, Gender
- DatePicker & Picker dropdown
- Checkbox: Đồng ý điều khoản
- Validation realtime
- Link: Đăng nhập

### ProfileSetup
- Avatar upload (Camera/Library)
- Circular placeholder với initials
- Phone field readonly
- Skip option
- Loading state

## 🔐 MOCK API

Tất cả screens đang dùng mock data:
- Login/Register lưu mock token vào AsyncStorage
- Không call backend thực
- setTimeout để simulate network delay

Khi có backend, replace:
```typescript
// Mock code
const mockToken = 'mock_jwt_token_' + Date.now();

// Real API call
const response = await fetch('API_URL/auth/login', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({phone, password}),
});
const {token, user} = await response.json();
```

## ⚠️ LƯU Ý

1. **Icon fonts**: Cần có react-native-vector-icons đã setup (đã có)
2. **Permissions**: Camera/Photos cần runtime permissions trên Android 6+
3. **Image picker**: Test trên device thật cho camera
4. **AsyncStorage**: Clear để test lại flow từ đầu
5. **TypeScript error**: Promise setTimeout có warning nhỏ (không ảnh hưởng)

## 📝 NEXT STEPS

1. Thêm permissions vào AndroidManifest.xml
2. Clean build
3. Run app và test toàn bộ flow
4. Test camera/gallery upload
5. Integrate backend API khi ready
6. Add error handling & toast messages
7. Add loading states cho tất cả API calls
