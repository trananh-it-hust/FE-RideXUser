# Hướng dẫn cài đặt và sử dụng Ride Booking Feature

## 📦 Cài đặt Dependencies

### 1. Cài đặt các packages cần thiết

```bash
# Install react-native-maps
npm install react-native-maps

# Install geolocation
npm install @react-native-community/geolocation

# Link native modules (cho React Native < 0.60)
cd ios && pod install && cd ..
```

### 2. Cấu hình Android

#### AndroidManifest.xml
Thêm permissions vào `android/app/src/main/AndroidManifest.xml`:

```xml
<manifest ...>
  <!-- Location permissions -->
  <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
  <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
  <uses-permission android:name="android.permission.INTERNET" />

  <application ...>
    <!-- Google Maps API Key (optional, dùng OSM thì không cần) -->
    <!-- <meta-data
      android:name="com.google.android.geo.API_KEY"
      android:value="YOUR_API_KEY_HERE"/> -->
  </application>
</manifest>
```

#### build.gradle
Thêm vào `android/app/build.gradle`:

```gradle
dependencies {
    // React Native Maps
    implementation project(':react-native-maps')
    implementation 'com.google.android.gms:play-services-maps:18.1.0'
}
```

### 3. Cấu hình iOS

#### Info.plist
Thêm vào `ios/RideXUser/Info.plist`:

```xml
<key>NSLocationWhenInUseUsageDescription</key>
<string>RideX cần quyền truy cập vị trí để hiển thị bản đồ và tìm tài xế gần bạn.</string>

<key>NSLocationAlwaysUsageDescription</key>
<string>RideX cần quyền truy cập vị trí để theo dõi chuyến đi của bạn.</string>

<key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
<string>RideX cần quyền truy cập vị trí để cung cấp dịch vụ tốt nhất.</string>
```

#### Podfile
Đảm bảo `ios/Podfile` có:

```ruby
# React Native Maps dependencies
pod 'react-native-google-maps', :path => '../node_modules/react-native-maps'
```

Sau đó chạy:
```bash
cd ios && pod install && cd ..
```

---

## 🗺️ Tích hợp OpenStreetMap

### 1. Thêm MapView với OSM provider

Cập nhật `HomeMapScreen.tsx` để sử dụng react-native-maps thật:

```tsx
import MapView, {PROVIDER_DEFAULT, Marker} from 'react-native-maps';

// Trong component:
<MapView
  provider={PROVIDER_DEFAULT} // OSM provider
  style={styles.map}
  initialRegion={{
    latitude: HANOI_CENTER.latitude,
    longitude: HANOI_CENTER.longitude,
    latitudeDelta: MAP_DELTA.latitudeDelta,
    longitudeDelta: MAP_DELTA.longitudeDelta,
  }}
  showsUserLocation={true}
  showsMyLocationButton={false}
  rotateEnabled={false}
  pitchEnabled={false}
>
  {/* User marker */}
  {currentLocation && (
    <Marker
      coordinate={{
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
      }}
      title="Vị trí của bạn"
    />
  )}
</MapView>
```

### 2. Sử dụng OSM tiles (Custom Map Style)

Để sử dụng OpenStreetMap tiles thay vì Google Maps:

```tsx
// Không cần Google Maps API key
// react-native-maps sẽ tự động dùng OSM khi không có provider
<MapView
  provider={null} // Sử dụng OSM
  style={styles.map}
  // ... props khác
/>
```

---

## 🔧 Cập nhật Navigation

### 1. Thêm screens vào navigation

Cập nhật `src/navigation/AppNavigator.tsx`:

```tsx
import HomeMapScreen from '../screens/ride/HomeMapScreen';
import DestinationSearchScreen from '../screens/ride/DestinationSearchScreen';

// Thêm vào RootStackParamList
export type RootStackParamList = {
  // ... existing screens
  HomeMap: undefined;
  DestinationSearch: {
    origin: Location;
    serviceType: ServiceType;
  };
};

// Trong Stack.Navigator
<Stack.Screen
  name="HomeMap"
  component={HomeMapScreen}
  options={{headerShown: false}}
/>

<Stack.Screen
  name="DestinationSearch"
  component={DestinationSearchScreen}
  options={{
    presentation: 'modal',
    headerShown: false,
  }}
/>
```

### 2. Thay thế HomeScreen bằng HomeMapScreen

Trong Tab Navigator (nếu có):

```tsx
<Tab.Screen
  name="Home"
  component={HomeMapScreen} // Thay vì HomeScreen
  options={{
    tabBarIcon: ({color}) => (
      <Icon name="home" size={24} color={color} />
    ),
  }}
/>
```

---

## 📝 Cấu trúc Files đã tạo

```
src/
├── constants/
│   ├── map.ts              ✅ (Map config: Hanoi bounds, zoom levels)
│   ├── ride.ts             ✅ (Service types, pricing, surge levels)
│   ├── storage.ts          ✅ (Storage keys)
│   └── nominatim.ts        ✅ (Nominatim API config)
│
├── types/
│   └── ride.ts             ✅ (TypeScript interfaces)
│
├── utils/
│   ├── map.utils.ts        ✅ (Distance calc, bounds check)
│   ├── price.utils.ts      ✅ (Price calculation)
│   └── debounce.ts         ✅ (Debounce helper)
│
├── services/
│   ├── location.service.ts       ✅ (GPS & permissions)
│   ├── nominatim.service.ts      ✅ (OSM geocoding)
│   └── recentSearch.service.ts   ✅ (AsyncStorage)
│
├── components/ride/
│   ├── ServiceTypeSelector.tsx   ✅ (4 service buttons)
│   ├── SearchBar.tsx             ✅ (Search input)
│   ├── PlaceItem.tsx             ✅ (Suggestion list item)
│   ├── RecenterButton.tsx        ✅ (GPS FAB button)
│   └── index.ts                  ✅ (Exports)
│
├── screens/ride/
│   ├── HomeMapScreen.tsx              ✅ (Main map)
│   └── DestinationSearchScreen.tsx    ✅ (Search)
│
└── locales/
    ├── vi.ts               ✅ (Updated with ride keys)
    └── en.ts               ✅ (Updated with ride keys)
```

---

## 🚀 Chạy ứng dụng

### Android
```bash
npm run android
```

### iOS
```bash
npm run ios
```

### Metro bundler
```bash
npm start
```

---

## 🧪 Testing

### 1. Test Location Service
```bash
# Enable location in emulator/simulator
# Android: Settings -> Location -> Enable
# iOS: Settings -> Privacy -> Location Services -> Enable
```

### 2. Test Nominatim API
- Mở DestinationSearchScreen
- Nhập "Hoàn Kiếm" hoặc "Cầu Giấy"
- Kiểm tra kết quả tìm kiếm
- Chọn một địa điểm

### 3. Test Recent Searches
- Tìm kiếm vài địa điểm
- Quay lại màn hình search
- Kiểm tra "Địa điểm gần đây" hiển thị đúng

---

## ⚠️ Lưu ý quan trọng

### 1. Nominatim Rate Limit
- **Giới hạn:** 1 request/giây
- **Giải pháp:** Đã implement debounce 300ms và rate limiting trong service
- **Không được:** Spam API, cần cache kết quả

### 2. Location Permission
- **Android:** Cần request runtime permission
- **iOS:** Tự động request khi gọi getCurrentLocation()
- **Best practice:** Giải thích rõ lý do cần permission

### 3. Hanoi Bounds
- **Giới hạn:** Lat: 20.5-21.5, Lng: 105.3-106.3
- **Lý do:** Tối ưu kết quả tìm kiếm
- **Mở rộng:** Sửa `HANOI_BOUNDS` trong `constants/map.ts`

### 4. Mock Data
- **Driver markers:** Hiện tại là mock data
- **Surge zones:** Chưa implement
- **Real-time tracking:** Cần backend API

---

## 🔨 Tiếp theo cần làm

### Phase 2 - Route Preview
- [ ] Implement RoutePreviewScreen
- [ ] Vẽ polyline trên map (origin -> destination)
- [ ] Tính toán giá chuyến đi
- [ ] Hiển thị ETA và distance

### Phase 3 - Real Driver Data
- [ ] Tích hợp backend API
- [ ] WebSocket cho real-time updates
- [ ] Driver matching algorithm
- [ ] Push notifications

### Phase 4 - Payment
- [ ] Payment method selection
- [ ] Payment gateway integration
- [ ] Ride history
- [ ] Receipts

---

## 📚 Tài liệu tham khảo

- [React Native Maps](https://github.com/react-native-maps/react-native-maps)
- [Geolocation](https://github.com/react-native-geolocation/react-native-geolocation)
- [Nominatim API](https://nominatim.org/release-docs/develop/api/Search/)
- [OpenStreetMap](https://www.openstreetmap.org/)

---

## 🐛 Troubleshooting

### Map không hiển thị (Android)
```bash
# Kiểm tra Google Play Services
# Cài đặt lại app
cd android && ./gradlew clean && cd ..
npm run android
```

### Location không hoạt động (iOS)
```bash
# Reset location permissions
# Device Settings -> General -> Reset -> Reset Location & Privacy
# Cài đặt lại app
```

### Nominatim API lỗi 429 (Too Many Requests)
- Giảm tần suất search
- Tăng debounce time lên 500ms
- Implement local cache

### TypeScript errors
```bash
# Rebuild TypeScript
npm run tsc

# Clear cache
npm start -- --reset-cache
```

---

**Chúc bạn implement thành công! 🎉**
