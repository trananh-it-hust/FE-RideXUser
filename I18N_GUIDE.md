# Hướng dẫn sử dụng i18n trong RideXUser

## Cấu trúc đã tạo

```
src/
├── locales/
│   ├── vi.ts          # Bản dịch tiếng Việt
│   ├── en.ts          # Bản dịch tiếng Anh
│   ├── i18n.ts        # Config i18n
│   └── index.ts       # Export chính
```

## Đã cài đặt

- ✅ Cài đặt thư viện: `i18next`, `react-i18next`
- ✅ Tạo file config i18n
- ✅ Tạo file ngôn ngữ vi.ts và en.ts với tất cả text
- ✅ Import vào App.tsx
- ✅ Cập nhật mẫu: LoginScreen đã sử dụng i18n

## Cách sử dụng trong component

### 1. Import hook

```typescript
import {useTranslation} from 'react-i18next';
```

### 2. Sử dụng trong component

```typescript
const MyScreen = () => {
  const {t} = useTranslation();
  
  return (
    <View>
      <Text>{t('auth.login.title')}</Text>
      <Text>{t('common.cancel')}</Text>
    </View>
  );
};
```

### 3. Với biến động (interpolation)

```typescript
// Trong translation file
errors: {
  ageRestriction: 'Bạn phải từ {{age}} tuổi trở lên',
}

// Sử dụng
t('auth.register.errors.ageRestriction', {age: 18})
```

## Danh sách màn hình cần cập nhật

### Auth Screens (Đã có LoginScreen mẫu)
- [ ] RegisterScreen.tsx
- [ ] ProfileSetupScreen.tsx

### Main Screens
- [ ] HomeScreen.tsx
- [ ] OnboardingScreen.tsx
- [ ] SplashScreen.tsx

### Profile Screens
- [ ] AccountScreen.tsx
- [ ] EditProfileScreen.tsx

### Settings Screens
- [ ] ManageAddressScreen.tsx
- [ ] NotificationSettingsScreen.tsx
- [ ] PrivacySecurityScreen.tsx

## Cấu trúc key trong translation

```
common.{key}                              // Chung cho toàn app
auth.login.{key}                          // Màn hình đăng nhập
auth.register.{key}                       // Màn hình đăng ký
auth.profileSetup.{key}                   // Thiết lập hồ sơ
main.home.{key}                           // Màn hình chính
profile.account.{key}                     // Tài khoản
profile.editProfile.{key}                 // Chỉnh sửa hồ sơ
settings.addresses.{key}                  // Quản lý địa chỉ
settings.notifications.{key}              // Cài đặt thông báo
settings.privacy.{key}                    // Bảo mật
```

## Ví dụ chuyển đổi

### Before (Hard-coded)
```typescript
<Text style={styles.label}>Số điện thoại</Text>
<TextInput placeholder="0901234567" />
{errors.phone ? <Text>{errors.phone}</Text> : null}
```

### After (i18n)
```typescript
const {t} = useTranslation();

<Text style={styles.label}>{t('auth.login.phone')}</Text>
<TextInput placeholder={t('auth.login.phonePlaceholder')} />
{errors.phone ? <Text>{errors.phone}</Text> : null}

// Error message
newErrors.phone = t('auth.login.errors.invalidPhone');
```

## Đổi ngôn ngữ runtime

```typescript
import {useTranslation} from 'react-i18next';

const LanguageSwitcher = () => {
  const {i18n} = useTranslation();
  
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };
  
  return (
    <View>
      <Button title="Tiếng Việt" onPress={() => changeLanguage('vi')} />
      <Button title="English" onPress={() => changeLanguage('en')} />
    </View>
  );
};
```

## Lưu ý quan trọng

1. **Tất cả text hiển thị phải qua t() function**
2. **Không hard-code text tiếng Việt/Anh trong component**
3. **Key nên có cấu trúc rõ ràng: `screen.section.element`**
4. **Sử dụng common cho text dùng chung nhiều nơi**
5. **Alert/console.log có thể giữ nguyên (debug purpose)**

## Checklist khi cập nhật màn hình

- [ ] Import `useTranslation` hook
- [ ] Khai báo `const {t} = useTranslation()`
- [ ] Thay tất cả text hiển thị bằng `t('key')`
- [ ] Thay placeholder text
- [ ] Thay error messages
- [ ] Thay button labels
- [ ] Thay modal/alert titles
- [ ] Test cả 2 ngôn ngữ

## Các key đã có sẵn trong vi.ts và en.ts

✅ common: cancel, save, delete, edit, add, confirm, back, next, skip, done, loading, error, success, male, female, other
✅ auth.login: Tất cả text cho màn hình đăng nhập
✅ auth.register: Tất cả text cho màn hình đăng ký
✅ auth.profileSetup: Tất cả text cho thiết lập hồ sơ
✅ main.home: Tất cả text cho màn hình chính
✅ profile.account: Tất cả text cho tài khoản
✅ profile.editProfile: Tất cả text cho chỉnh sửa hồ sơ
✅ settings.addresses: Tất cả text cho quản lý địa chỉ
✅ settings.notifications: Tất cả text cho thông báo
✅ settings.privacy: Tất cả text cho bảo mật

## Tiếp theo cần làm

1. Cập nhật từng màn hình theo mẫu LoginScreen
2. Test kỹ cả 2 ngôn ngữ
3. Thêm chức năng chuyển đổi ngôn ngữ trong Settings
4. Lưu ngôn ngữ được chọn vào AsyncStorage

## Ví dụ Pattern thường gặp

### Form Labels
```typescript
<Text style={styles.label}>{t('auth.login.phone')}</Text>
```

### Buttons
```typescript
<Text style={styles.buttonText}>{t('common.save')}</Text>
```

### Error Messages
```typescript
if (!valid) {
  Alert.alert(t('common.error'), t('auth.login.errors.invalidPhone'));
}
```

### Confirm Dialogs
```typescript
Alert.alert(
  t('profile.account.logout'),
  t('profile.account.logoutConfirm'),
  [
    {text: t('common.cancel'), style: 'cancel'},
    {text: t('common.confirm'), onPress: handleLogout}
  ]
);
```

### Success Messages
```typescript
Alert.alert(t('common.success'), t('settings.addresses.saveSuccess'));
```
