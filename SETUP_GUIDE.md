# 🚀 Hướng dẫn cài đặt và chạy RideX User App

## ✅ Đã hoàn thành

### 1. Phân tích và sửa lỗi code
- ✅ Sửa lỗi `gap` property trong StyleSheet (không support Android cũ)
- ✅ Sửa TypeScript types cho style props (ViewStyle thay vì object)
- ✅ Thêm navigation types cho các screens
- ✅ Sửa capitalize cho placeholder
- ✅ Thêm logic navigate từ Login sang Home screen

### 2. Các file đã được cải thiện:
- `src/screens/HomeScreen.tsx` - Thêm navigation type, sửa gap styling
- `src/screens/LoginScreen.tsx` - Thêm navigation type, sửa placeholder, thêm navigate logic
- `src/components/Button.tsx` - Sửa style prop type
- `src/components/Card.tsx` - Sửa style prop type

## 📱 Yêu cầu hệ thống

- ✅ Node.js v20.19.4
- ✅ npm v10.8.2
- ✅ JDK 17 (OpenJDK Corretto 17.0.17)
- ✅ Android SDK
- ✅ Android Studio với emulator

## 🔧 Cấu hình môi trường

### Thêm vào ~/.zshrc hoặc ~/.bashrc:

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
```

Sau đó chạy:
```bash
source ~/.zshrc
# hoặc
source ~/.bashrc
```

## 🚀 Cách chạy ứng dụng

### Bước 1: Cài đặt dependencies (chỉ lần đầu)
```bash
cd /home/haianh/projects/ĐATN/RideXUser
npm install
```

### Bước 2: Khởi động Android Emulator
```bash
# Liệt kê các emulator
emulator -list-avds

# Khởi động emulator (đã có sẵn Pixel_7)
emulator -avd Pixel_7 &
```

Hoặc mở Android Studio và khởi động emulator từ AVD Manager.

### Bước 3: Kiểm tra thiết bị
```bash
adb devices
# Kết quả mong đợi:
# List of devices attached
# emulator-5554   device
```

### Bước 4: Chạy Metro Bundler (Terminal 1)
```bash
cd /home/haianh/projects/ĐATN/RideXUser
npx react-native start
```

### Bước 5: Build và cài đặt app (Terminal 2)
```bash
cd /home/haianh/projects/ĐATN/RideXUser
npx react-native run-android
```

## 🎯 Kết quả

Ứng dụng sẽ được cài đặt và chạy trên emulator với:
- ✅ Màn hình Login với validation
- ✅ Navigation sang màn hình Home
- ✅ UI components đẹp với màu sắc RideX
- ✅ Không còn lỗi TypeScript
- ✅ Tương thích với Android

## 📝 Lưu ý

### Nếu gặp lỗi "command not found: adb"
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Nếu build bị lỗi cache
```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

### Nếu Metro bundler bị lỗi
```bash
npm start -- --reset-cache
```

### Xem logs từ Android
```bash
npx react-native log-android
```

## 🔥 Hot Reload

App đã bật Hot Reload, bạn có thể:
- Sửa code và save → App tự động reload
- Nhấn `r` trong terminal Metro để reload manually
- Nhấn `d` để mở Dev Menu trên emulator
- Shake emulator (Ctrl+M) để mở Dev Menu

## 🎨 Tính năng hiện tại

### Login Screen
- Validation email và password
- Error messages tiếng Việt
- Navigate sang Home sau khi login thành công

### Home Screen  
- Header với branding RideX
- Buttons để đặt xe và xem lịch sử
- Footer với version info

## 🚧 Cải thiện trong tương lai

- [ ] Kết nối API backend
- [ ] Thêm React Native Maps cho booking
- [ ] Thêm real-time tracking
- [ ] State management (Redux/Zustand)
- [ ] Push notifications
- [ ] Socket.io cho real-time updates
- [ ] AsyncStorage cho persistent login
- [ ] Thêm nhiều screens (Profile, History, Settings)
- [ ] Dark mode support

## 📞 Hỗ trợ

Nếu gặp vấn đề, kiểm tra:
1. Android Studio và emulator đã cài đúng
2. ANDROID_HOME đã được set
3. Java 17 đã được cài
4. Node version >= 20
5. Emulator đang chạy và `adb devices` thấy device

## 🎉 Chúc mừng!

Bạn đã chạy thành công RideX User App trên Android! 🚗💨
