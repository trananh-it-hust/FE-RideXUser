# Tiến độ cập nhật i18n cho RideXUser

## ✅ Đã hoàn thành

### Auth Screens
- ✅ **LoginScreen.tsx** - Hoàn thành 100%
- ✅ **RegisterScreen.tsx** - Hoàn thành 100%

### Main Screens  
- ✅ **HomeScreen.tsx** - Hoàn thành 100%

### Profile Screens
- ✅ **AccountScreen.tsx** - Hoàn thành 100%

## ✅ Hoàn thành mới

### Profile Screens
- ✅ **EditProfileScreen.tsx** - Hoàn thành 100%
- ✅ **ProfileSetupScreen.tsx** - Hoàn thành 100%

### Settings Screens
- ✅ **ManageAddressScreen.tsx** - Hoàn thành 100%
- ✅ **NotificationSettingsScreen.tsx** - Hoàn thành 100%
- ✅ **PrivacySecurityScreen.tsx** - Hoàn thành 100%

### Main Screens
- ✅ **OnboardingScreen.tsx** - Hoàn thành 100%
- ✅ **SplashScreen.tsx** - Không cần (chỉ có logo và loading)

## Hướng dẫn cập nhật nhanh

### Bước 1: Import useTranslation
```typescript
import {useTranslation} from 'react-i18next';
```

### Bước 2: Khai báo trong component
```typescript
const MyScreen = () => {
  const {t} = useTranslation();
  // ... rest of code
}
```

### Bước 3: Thay thế text
Tìm và thay thế theo pattern:

| Hard-coded | i18n |
|------------|------|
| `"Đăng nhập"` | `{t('auth.login.loginButton')}` |
| `"Lưu"` | `{t('common.save')}` |
| `"Hủy"` | `{t('common.cancel')}` |
| `"Xóa"` | `{t('common.delete')}` |

### Bước 4: Placeholder text
```typescript
// Before
placeholder="Nhập email"

// After  
placeholder={t('auth.login.emailPlaceholder')}
```

### Bước 5: Error messages
```typescript
// Before
newErrors.email = 'Email không hợp lệ';

// After
newErrors.email = t('auth.login.errors.invalidEmail');
```

### Bước 6: Alert dialogs
```typescript
// Before
Alert.alert('Lỗi', 'Không thể lưu');

// After
Alert.alert(t('common.error'), t('settings.addresses.errors.saveFailed'));
```

## Tra cứu nhanh các key

### Common (dùng chung)
- `common.cancel`, `common.save`, `common.delete`, `common.edit`
- `common.confirm`, `common.back`, `common.loading`
- `common.male`, `common.female`, `common.other`

### Profile Screens
- `profile.editProfile.title` = "Chỉnh sửa hồ sơ"
- `profile.editProfile.fullName` = "Họ và tên"
- `profile.editProfile.phone` = "Số điện thoại"
- `profile.editProfile.email` = "Email"
- `profile.editProfile.saveButton` = "Lưu thay đổi"
- `profile.editProfile.saveSuccess` = "Cập nhật thông tin thành công"

### Settings Screens
- `settings.addresses.title` = "Quản lý địa chỉ"
- `settings.addresses.addNew` = "Thêm địa chỉ mới"
- `settings.addresses.name` = "Tên địa chỉ"
- `settings.addresses.address` = "Địa chỉ"
- `settings.addresses.saveSuccess` = "Lưu địa chỉ thành công"

- `settings.notifications.title` = "Cài đặt thông báo"
- `settings.notifications.promotions` = "Khuyến mãi & ưu đãi"
- `settings.notifications.rideStatus` = "Trạng thái chuyến đi"

- `settings.privacy.title` = "Bảo mật & quyền riêng tư"
- `settings.privacy.changePhone` = "Đổi số điện thoại"
- `settings.privacy.changePassword` = "Đổi mật khẩu"
- `settings.privacy.deleteAccount` = "Xóa tài khoản"

## Mẫu cho từng loại màn hình

### EditProfileScreen Pattern
```typescript
// Import
import {useTranslation} from 'react-i18next';

// Hook
const {t} = useTranslation();

// Header
<Text style={styles.headerTitle}>{t('profile.editProfile.title')}</Text>

// Form fields
<Text style={styles.label}>{t('profile.editProfile.fullName')}</Text>
<TextInput placeholder={t('profile.editProfile.fullNamePlaceholder')} />

// Buttons
<Text style={styles.buttonText}>{t('profile.editProfile.saveButton')}</Text>

// Success message
Alert.alert(t('common.success'), t('profile.editProfile.saveSuccess'));
```

### ManageAddressScreen Pattern
```typescript
// Title
{t('settings.addresses.title')}

// Add button
{t('settings.addresses.addNew')}

// Form
{t('settings.addresses.name')}
{t('settings.addresses.address')}

// Type options
{t('settings.addresses.types.home')}
{t('settings.addresses.types.work')}
{t('settings.addresses.types.favorite')}

// Confirm delete
Alert.alert(
  t('common.confirm'),
  t('settings.addresses.deleteConfirm'),
  [
    {text: t('common.cancel')},
    {text: t('common.delete')}
  ]
);
```

### NotificationSettingsScreen Pattern
```typescript
// Title
{t('settings.notifications.title')}

// Description
{t('settings.notifications.description')}

// Toggle items
{t('settings.notifications.promotions')}
{t('settings.notifications.promotionsDesc')}

{t('settings.notifications.rideStatus')}
{t('settings.notifications.rideStatusDesc')}

// Save success
Alert.alert(t('common.success'), t('settings.notifications.saveSuccess'));
```

### PrivacySecurityScreen Pattern
```typescript
// Sections
{t('settings.privacy.security')}
{t('settings.privacy.privacy')}
{t('settings.privacy.dangerZone')}

// Menu items
{t('settings.privacy.changePhone')}
{t('settings.privacy.changePassword')}
{t('settings.privacy.deleteAccount')}

// Modals
{t('settings.privacy.changePhoneTitle')}
{t('settings.privacy.newPhone')}
{t('settings.privacy.sendOtp')}

// Error
{t('settings.privacy.errors.invalidPhone')}
```

## Tips
1. Sử dụng Find & Replace trong VS Code
2. Tìm tất cả text tiếng Việt: `/[ÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỬỮỰỲỴÝỶỸửữựỳỵỷỹ]+/`
3. Mỗi lần thay 1 màn hình, test ngay
4. Check tất cả Alert.alert và placeholder
5. Đặc biệt chú ý: 
   - Form labels
   - Button text
   - Error messages
   - Modal titles
   - Confirmation dialogs

## Test checklist
- [ ] Màn hình hiển thị đúng text tiếng Việt
- [ ] Không còn hard-coded Vietnamese text
- [ ] Các placeholder đúng
- [ ] Error messages hiển thị đúng
- [ ] Alert dialogs dùng i18n
- [ ] Test chuyển sang tiếng Anh (nếu cần)
