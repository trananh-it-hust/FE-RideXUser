# Phân tích yêu cầu: Chuỗi màn hình đặt xe với OSM và Geolocation

## 1. Tổng quan kiến trúc

### 1.1. Thư viện cần dùng
```bash
✅ react-native-maps (hỗ trợ OSM provider)
✅ @react-native-community/geolocation (GPS)
✅ Nominatim API (geocoding/autocomplete - FREE)
✅ AsyncStorage (lưu lịch sử tìm kiếm)
```

### 1.2. Cấu trúc màn hình
```
HomeMapScreen (Bản đồ chính)
    ↓ (User nhấn search bar)
DestinationSearchScreen (Tìm điểm đến)
    ↓ (Chọn địa điểm)
RoutePreviewScreen (Xem trước lộ trình)
    ↓ (Xác nhận)
BookingScreen (Đang tìm tài xế)
    ↓ (Tìm thấy)
RideTrackingScreen (Theo dõi chuyến đi)
```

---

## 2. Chi tiết từng màn hình

### 2.1. HomeMapScreen - Màn bản đồ chính

#### **UI Components:**
```
[Map View - Full screen]
├── OSM Tiles (OpenStreetMap)
├── User Location Marker (vị trí hiện tại)
├── Driver Markers (tài xế gần đây)
├── Surge Zone Overlay (vùng giá tăng)
│
[Floating UI]
├── Search Bar (top)
│   └── "Bạn muốn đi đâu?"
├── Service Type Selector (bottom floating card)
│   ├── 🏍️ Bike
│   ├── 🚗 Car
│   ├── 👥 Carpool
│   └── 💎 Premium
├── Recenter Button (right side)
└── Saved Places (home/work quick access)
```

#### **Logic Flow:**
```javascript
1. ComponentDidMount:
   ├── Check location permission
   ├── Get current GPS (high accuracy)
   ├── Load map centered on Hanoi (21.0285°N, 105.8542°E)
   └── Fetch nearby drivers (2-5km radius)

2. User Interactions:
   ├── Zoom out of bounds → Reset to Hanoi
   ├── Move map → Update nearby drivers
   ├── Tap search → Navigate to DestinationSearchScreen
   └── Select service type → Update UI state

3. Real-time Updates:
   ├── Watch position (every 10s)
   ├── Fetch drivers (every 30s)
   └── Update surge zones

4. Error Handling:
   ├── No GPS permission → Show permission dialog
   ├── GPS timeout → Use last known location
   ├── Out of service area → Show warning
   └── No internet → Show offline mode
```

#### **Technical Details:**
- **Map bounds:** Lat: 20.5-21.5, Lng: 105.3-106.3 (Hà Nội + vùng phụ cận)
- **GPS:** High accuracy mode, timeout 10s, max age 5s
- **Driver markers:** Custom icon, show distance + ETA
- **Surge zones:** Polygon overlay với opacity dựa theo demand level
- **Zoom levels:** 
  - Min zoom: 11 (toàn thành phố)
  - Max zoom: 18 (chi tiết đường phố)
  - Default: 14

---

### 2.2. DestinationSearchScreen - Tìm điểm đến

#### **UI Components:**
```
[Header]
└── Back button + "Bạn muốn đi đâu?"

[Search Input]
├── Icon search
├── TextInput (autocomplete)
└── Clear button (X)

[Suggestions List]
├── 📍 Nhà (saved address)
├── 🏢 Công ty (saved address)
├── 🕐 Địa điểm gần đây (max 10)
│   ├── Icon + Address name
│   ├── Full address (gray)
│   └── Distance from current location
└── 🔍 Search results (Nominatim)
    ├── Place icon
    ├── Primary text (place name)
    ├── Secondary text (full address)
    └── Mini map thumbnail (optional)
```

#### **Logic Flow:**
```javascript
1. Screen Init:
   ├── Load saved addresses (Home/Work)
   ├── Load recent searches (AsyncStorage)
   └── Focus on search input

2. User Types:
   ├── Debounce 300ms
   ├── Show loading indicator
   ├── Call Nominatim Autocomplete API
   │   └── bounded by Hanoi bbox
   ├── Parse results
   ├── Filter duplicates
   └── Update suggestions list

3. User Selects Place:
   ├── Validate coordinates
   ├── Save to recent searches (max 10)
   ├── Get full place details (lat/lng)
   └── Navigate to RoutePreviewScreen
       └── Pass: origin, destination, service type

4. Recent Search Management:
   ├── Max 10 entries (FIFO - First In First Out)
   ├── Store: { id, name, address, lat, lng, timestamp }
   ├── Remove duplicates (same lat/lng)
   └── Sort by timestamp (newest first)

5. Error Handling:
   ├── API error → Show cached results
   ├── No results → Show "Không tìm thấy"
   ├── Invalid location → Show warning
   └── Network error → Show offline message
```

#### **Nominatim API Integration:**
```javascript
// Autocomplete Search
GET https://nominatim.openstreetmap.org/search
Params:
  - q: {search_query}
  - format: json
  - addressdetails: 1
  - limit: 10
  - bounded: 1
  - viewbox: 105.3,20.5,106.3,21.5 (Hanoi bbox)
  - countrycodes: vn
  - accept-language: vi

// Response parsing:
{
  place_id: "12345",
  lat: "21.0285",
  lon: "105.8542",
  display_name: "Hoàn Kiếm, Hà Nội, Việt Nam",
  address: {
    road: "Phố Hàng Bạc",
    suburb: "Hoàn Kiếm",
    city: "Hà Nội",
    country: "Việt Nam"
  }
}

// Reverse Geocoding (get address from lat/lng)
GET https://nominatim.openstreetmap.org/reverse
Params:
  - lat: {latitude}
  - lon: {longitude}
  - format: json
  - addressdetails: 1
```

---

### 2.3. RoutePreviewScreen - Xem trước lộ trình (Future)

#### **UI Components:**
```
[Map View]
├── Origin marker (pickup location)
├── Destination marker (drop-off)
├── Route polyline (blue line)
└── Distance & duration overlay

[Bottom Sheet]
├── Service type selector
│   ├── Bike: 15k (5 phút)
│   ├── Car: 35k (8 phút)
│   ├── Carpool: 25k (10 phút)
│   └── Premium: 50k (5 phút)
├── Price breakdown
│   ├── Base fare
│   ├── Distance fare
│   ├── Time fare
│   └── Surge (if any)
└── Confirm button: "Đặt xe"
```

---

## 3. Data Models

### 3.1. SavedAddress
```typescript
interface SavedAddress {
  id: string;
  type: 'home' | 'work' | 'favorite';
  name: string;          // "Nhà riêng"
  address: string;       // "123 Phố Huế, Hai Bà Trưng"
  lat: number;           // 21.0123
  lng: number;           // 105.8456
  note?: string;         // "Gần siêu thị"
  createdAt: number;     // timestamp
  updatedAt: number;     // timestamp
}
```

### 3.2. RecentSearch
```typescript
interface RecentSearch {
  id: string;            // UUID
  name: string;          // "Hoàn Kiếm"
  address: string;       // "Quận Hoàn Kiếm, Hà Nội"
  lat: number;           // 21.0285
  lng: number;           // 105.8542
  timestamp: number;     // Date.now()
  source: 'nominatim' | 'saved' | 'manual';
}
```

### 3.3. Driver
```typescript
interface Driver {
  id: string;
  lat: number;
  lng: number;
  heading: number;       // 0-360 degrees
  serviceType: 'bike' | 'car' | 'carpool' | 'premium';
  distance: number;      // meters from user
  eta: number;           // estimated time of arrival (minutes)
  rating: number;        // 4.5
  totalTrips: number;    // 1234
  isAvailable: boolean;
  lastUpdated: number;   // timestamp
}
```

### 3.4. SurgeZone
```typescript
interface SurgeZone {
  id: string;
  coordinates: LatLng[]; // polygon points
  level: 1 | 2 | 3;      // 1=normal, 2=high, 3=extreme
  multiplier: number;    // 1.0 - 3.0x
  color: string;         // #FFE082, #FFB74D, #FF5722
  opacity: number;       // 0.3 - 0.6
}
```

### 3.5. Location
```typescript
interface Location {
  latitude: number;
  longitude: number;
  accuracy?: number;     // meters
  altitude?: number;
  heading?: number;
  speed?: number;
  timestamp: number;
}
```

### 3.6. Place (Nominatim result)
```typescript
interface Place {
  placeId: string;
  name: string;
  displayName: string;
  lat: number;
  lng: number;
  address: {
    road?: string;
    suburb?: string;
    city?: string;
    district?: string;
    country?: string;
  };
  type: string;          // 'road', 'building', 'poi'
}
```

---

## 4. Service Layer

### 4.1. LocationService
```typescript
class LocationService {
  // Get current location once
  async getCurrentLocation(highAccuracy: boolean = true): Promise<Location>
  
  // Watch position continuously
  watchPosition(
    callback: (location: Location) => void,
    errorCallback?: (error: Error) => void
  ): number  // returns watchId
  
  // Stop watching
  clearWatch(watchId: number): void
  
  // Check permission status
  async checkPermission(): Promise<PermissionStatus>
  
  // Request location permission
  async requestPermission(): Promise<PermissionStatus>
  
  // Calculate distance between two points (Haversine formula)
  calculateDistance(point1: LatLng, point2: LatLng): number  // returns meters
  
  // Check if location is within bounds
  isInBounds(lat: number, lng: number, bounds: Bounds): boolean
  
  // Get address from coordinates
  async reverseGeocode(lat: number, lng: number): Promise<string>
}
```

### 4.2. NominatimService
```typescript
class NominatimService {
  private baseUrl = 'https://nominatim.openstreetmap.org';
  
  // Search places with autocomplete
  async search(
    query: string,
    bounds?: Bounds,
    limit?: number
  ): Promise<Place[]>
  
  // Get place details by ID
  async getPlaceDetails(placeId: string): Promise<Place>
  
  // Reverse geocoding (lat/lng -> address)
  async reverseGeocode(lat: number, lng: number): Promise<Place>
  
  // Parse Nominatim response to Place object
  private parsePlace(data: any): Place
  
  // Build query params
  private buildParams(params: object): string
}
```

### 4.3. RecentSearchService
```typescript
class RecentSearchService {
  private storageKey = '@ridex:recent_searches';
  private maxEntries = 10;
  
  // Get all recent searches
  async getRecentSearches(): Promise<RecentSearch[]>
  
  // Add new search (auto-remove duplicates & limit to 10)
  async addRecentSearch(place: RecentSearch): Promise<void>
  
  // Clear all recent searches
  async clearRecentSearches(): Promise<void>
  
  // Remove one search by ID
  async removeRecentSearch(id: string): Promise<void>
  
  // Check if place already exists (by lat/lng)
  private isDuplicate(place: RecentSearch, list: RecentSearch[]): boolean
}
```

### 4.4. MapService (Optional - for driver/surge data)
```typescript
class MapService {
  // Get nearby drivers
  async getNearbyDrivers(
    lat: number,
    lng: number,
    radius: number,
    serviceType?: string
  ): Promise<Driver[]>
  
  // Get surge zones
  async getSurgeZones(bounds: Bounds): Promise<SurgeZone[]>
  
  // Calculate ETA
  calculateETA(driverLocation: LatLng, userLocation: LatLng): number
}
```

---

## 5. Constants

### 5.1. Map Constants
```typescript
// constants/map.ts

export const HANOI_CENTER = {
  latitude: 21.0285,
  longitude: 105.8542,
};

export const HANOI_BOUNDS = {
  north: 21.5,
  south: 20.5,
  east: 106.3,
  west: 105.3,
};

export const MAP_DELTA = {
  latitudeDelta: 0.1,
  longitudeDelta: 0.1,
};

export const MAP_CONFIG = {
  minZoom: 11,
  maxZoom: 18,
  defaultZoom: 14,
  followUserZoom: 16,
  animationDuration: 300,
};

export const DRIVER_FETCH_RADIUS = 5000; // meters (5km)
export const DRIVER_UPDATE_INTERVAL = 30000; // 30 seconds
export const LOCATION_UPDATE_INTERVAL = 10000; // 10 seconds

export const LOCATION_OPTIONS = {
  highAccuracy: {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 5000,
    distanceFilter: 10,
  },
  lowAccuracy: {
    enableHighAccuracy: false,
    timeout: 5000,
    maximumAge: 10000,
    distanceFilter: 50,
  },
};
```

### 5.2. Ride Constants
```typescript
// constants/ride.ts

export const SERVICE_TYPES = {
  BIKE: {
    id: 'bike',
    name: 'Xe máy',
    nameEn: 'Bike',
    icon: '🏍️',
    color: '#4CAF50',
    basePrice: 10000,      // 10k VND
    pricePerKm: 5000,      // 5k/km
    pricePerMin: 1000,     // 1k/min
    minPrice: 15000,       // 15k minimum
  },
  CAR: {
    id: 'car',
    name: 'Xe hơi',
    nameEn: 'Car',
    icon: '🚗',
    color: '#2196F3',
    basePrice: 15000,
    pricePerKm: 8000,
    pricePerMin: 1500,
    minPrice: 30000,
  },
  CARPOOL: {
    id: 'carpool',
    name: 'Đi chung',
    nameEn: 'Carpool',
    icon: '👥',
    color: '#FF9800',
    basePrice: 12000,
    pricePerKm: 6000,
    pricePerMin: 1200,
    minPrice: 20000,
  },
  PREMIUM: {
    id: 'premium',
    name: 'Cao cấp',
    nameEn: 'Premium',
    icon: '💎',
    color: '#9C27B0',
    basePrice: 25000,
    pricePerKm: 12000,
    pricePerMin: 2000,
    minPrice: 50000,
  },
};

export const SURGE_LEVELS = {
  NORMAL: { level: 1, multiplier: 1.0, color: '#4CAF50', opacity: 0.2 },
  HIGH: { level: 2, multiplier: 1.5, color: '#FF9800', opacity: 0.4 },
  EXTREME: { level: 3, multiplier: 2.5, color: '#F44336', opacity: 0.6 },
};

export const MARKER_ICONS = {
  USER: require('../assets/icons/user-marker.png'),
  BIKE_DRIVER: require('../assets/icons/bike-driver.png'),
  CAR_DRIVER: require('../assets/icons/car-driver.png'),
  PICKUP: require('../assets/icons/pickup-marker.png'),
  DROPOFF: require('../assets/icons/dropoff-marker.png'),
};
```

### 5.3. Storage Keys
```typescript
// constants/storage.ts

export const STORAGE_KEYS = {
  RECENT_SEARCHES: '@ridex:recent_searches',
  SAVED_ADDRESSES: '@ridex:saved_addresses',
  SELECTED_SERVICE_TYPE: '@ridex:selected_service_type',
  LAST_LOCATION: '@ridex:last_location',
  USER_PREFERENCES: '@ridex:user_preferences',
};
```

### 5.4. Nominatim Config
```typescript
// constants/nominatim.ts

export const NOMINATIM_CONFIG = {
  baseUrl: 'https://nominatim.openstreetmap.org',
  searchEndpoint: '/search',
  reverseEndpoint: '/reverse',
  detailsEndpoint: '/details',
  
  defaultParams: {
    format: 'json',
    addressdetails: 1,
    'accept-language': 'vi',
    countrycodes: 'vn',
  },
  
  searchParams: {
    limit: 10,
    bounded: 1,
    viewbox: '105.3,20.5,106.3,21.5', // Hanoi bbox (west,south,east,north)
  },
  
  // Rate limiting: max 1 request per second
  requestDelay: 1000,
};
```

---

## 6. Utilities

### 6.1. Map Utils
```typescript
// utils/map.utils.ts

// Calculate distance using Haversine formula
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371e3; // Earth radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // Distance in meters
}

// Format distance for display
export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${Math.round(meters)}m`;
  }
  return `${(meters / 1000).toFixed(1)}km`;
}

// Calculate ETA based on distance and service type
export function calculateETA(
  distance: number,
  serviceType: string
): number {
  const avgSpeed = {
    bike: 20, // km/h
    car: 30,
    carpool: 25,
    premium: 35,
  };
  const speed = avgSpeed[serviceType] || 25;
  return Math.ceil((distance / 1000 / speed) * 60); // minutes
}

// Check if point is within bounds
export function isInBounds(
  lat: number,
  lng: number,
  bounds: Bounds
): boolean {
  return (
    lat >= bounds.south &&
    lat <= bounds.north &&
    lng >= bounds.west &&
    lng <= bounds.east
  );
}

// Get center point from bounds
export function getBoundsCenter(bounds: Bounds): LatLng {
  return {
    latitude: (bounds.north + bounds.south) / 2,
    longitude: (bounds.east + bounds.west) / 2,
  };
}
```

### 6.2. Price Utils
```typescript
// utils/price.utils.ts

export function calculatePrice(
  distance: number,
  duration: number,
  serviceType: string,
  surgeMultiplier: number = 1.0
): number {
  const service = SERVICE_TYPES[serviceType.toUpperCase()];
  if (!service) return 0;

  const basePrice = service.basePrice;
  const distancePrice = (distance / 1000) * service.pricePerKm;
  const timePrice = duration * service.pricePerMin;

  const totalPrice = (basePrice + distancePrice + timePrice) * surgeMultiplier;
  return Math.max(totalPrice, service.minPrice);
}

export function formatPrice(price: number): string {
  return `${price.toLocaleString('vi-VN')}đ`;
}

export function getPriceBreakdown(
  distance: number,
  duration: number,
  serviceType: string,
  surgeMultiplier: number = 1.0
) {
  const service = SERVICE_TYPES[serviceType.toUpperCase()];
  
  return {
    base: service.basePrice,
    distance: (distance / 1000) * service.pricePerKm,
    time: duration * service.pricePerMin,
    surge: surgeMultiplier > 1.0 ? (surgeMultiplier - 1.0) : 0,
    total: calculatePrice(distance, duration, serviceType, surgeMultiplier),
  };
}
```

### 6.3. Debounce Util
```typescript
// utils/debounce.ts

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}
```

---

## 7. i18n Keys (Internationalization)

### 7.1. Ride Screen Keys
```typescript
// locales/vi.ts

export default {
  // ... existing keys
  
  ride: {
    homeMap: {
      title: 'Trang chủ',
      searchPlaceholder: 'Bạn muốn đi đâu?',
      recenterButton: 'Về vị trí của tôi',
      noDrivers: 'Không có tài xế gần đây',
      outOfBounds: 'Bạn đang ở ngoài khu vực phục vụ',
      locationError: 'Không thể lấy vị trí hiện tại',
      permissionDenied: 'Vui lòng cấp quyền truy cập vị trí',
      serviceTypes: {
        bike: 'Xe máy',
        car: 'Xe hơi',
        carpool: 'Đi chung',
        premium: 'Cao cấp',
      },
    },
    search: {
      title: 'Bạn muốn đi đâu?',
      placeholder: 'Nhập địa điểm...',
      recentSearches: 'Địa điểm gần đây',
      savedPlaces: 'Địa điểm đã lưu',
      home: 'Nhà',
      work: 'Công ty',
      noResults: 'Không tìm thấy kết quả',
      searching: 'Đang tìm kiếm...',
      clearSearch: 'Xóa',
      selectLocation: 'Chọn trên bản đồ',
    },
    route: {
      title: 'Xác nhận chuyến đi',
      pickup: 'Điểm đón',
      dropoff: 'Điểm đến',
      distance: 'Khoảng cách',
      duration: 'Thời gian',
      price: 'Giá',
      priceBreakdown: 'Chi tiết giá',
      baseFare: 'Giá cơ bản',
      distanceFare: 'Phí quãng đường',
      timeFare: 'Phí thời gian',
      surge: 'Phụ phí cao điểm',
      total: 'Tổng cộng',
      confirmButton: 'Đặt xe',
      changePickup: 'Đổi điểm đón',
      changeDropoff: 'Đổi điểm đến',
    },
    errors: {
      locationPermission: 'Vui lòng cấp quyền truy cập vị trí',
      locationTimeout: 'Không thể lấy vị trí. Vui lòng thử lại',
      outOfBounds: 'Địa điểm nằm ngoài khu vực phục vụ',
      noInternet: 'Không có kết nối mạng',
      searchFailed: 'Tìm kiếm thất bại. Vui lòng thử lại',
      invalidLocation: 'Vị trí không hợp lệ',
    },
  },
};
```

### 7.2. English Keys
```typescript
// locales/en.ts

export default {
  // ... existing keys
  
  ride: {
    homeMap: {
      title: 'Home',
      searchPlaceholder: 'Where do you want to go?',
      recenterButton: 'Back to my location',
      noDrivers: 'No nearby drivers',
      outOfBounds: 'You are outside the service area',
      locationError: 'Unable to get current location',
      permissionDenied: 'Please grant location permission',
      serviceTypes: {
        bike: 'Bike',
        car: 'Car',
        carpool: 'Carpool',
        premium: 'Premium',
      },
    },
    search: {
      title: 'Where do you want to go?',
      placeholder: 'Enter location...',
      recentSearches: 'Recent searches',
      savedPlaces: 'Saved places',
      home: 'Home',
      work: 'Work',
      noResults: 'No results found',
      searching: 'Searching...',
      clearSearch: 'Clear',
      selectLocation: 'Select on map',
    },
    route: {
      title: 'Confirm trip',
      pickup: 'Pickup',
      dropoff: 'Drop-off',
      distance: 'Distance',
      duration: 'Duration',
      price: 'Price',
      priceBreakdown: 'Price breakdown',
      baseFare: 'Base fare',
      distanceFare: 'Distance fare',
      timeFare: 'Time fare',
      surge: 'Surge pricing',
      total: 'Total',
      confirmButton: 'Book ride',
      changePickup: 'Change pickup',
      changeDropoff: 'Change drop-off',
    },
    errors: {
      locationPermission: 'Please grant location permission',
      locationTimeout: 'Unable to get location. Please try again',
      outOfBounds: 'Location is outside service area',
      noInternet: 'No internet connection',
      searchFailed: 'Search failed. Please try again',
      invalidLocation: 'Invalid location',
    },
  },
};
```

---

## 8. Implementation Plan

### Phase 1: Setup & Dependencies (Day 1)
```bash
✅ 1. Install packages
   npm install react-native-maps
   npm install @react-native-community/geolocation
   
✅ 2. Configure react-native-maps with OSM
   - Update AndroidManifest.xml
   - Update Info.plist (iOS)
   - Add location permissions
   
✅ 3. Setup geolocation permissions
   - Android: ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION
   - iOS: NSLocationWhenInUseUsageDescription
   
✅ 4. Create folder structure
   - screens/ride/
   - services/
   - components/ride/
   - constants/map.ts, ride.ts
   - types/ride.ts
   - utils/map.utils.ts, price.utils.ts
```

### Phase 2: Core Services (Day 1-2)
```bash
✅ 1. LocationService
   - getCurrentLocation()
   - watchPosition()
   - checkPermission()
   - requestPermission()
   - calculateDistance()
   - isInBounds()

✅ 2. NominatimService
   - search()
   - reverseGeocode()
   - getPlaceDetails()
   - Rate limiting (1 req/sec)

✅ 3. RecentSearchService
   - getRecentSearches()
   - addRecentSearch()
   - clearRecentSearches()
   - Max 10 entries, FIFO
```

### Phase 3: HomeMapScreen (Day 2-3)
```bash
✅ 1. Basic map setup
   - MapView with OSM tiles
   - Center on Hanoi
   - Min/max zoom levels
   
✅ 2. User location
   - Get GPS on mount
   - Show user marker
   - Watch position updates
   - Recenter button
   
✅ 3. Bounds checking
   - Check if user in bounds
   - Show warning if out of bounds
   - Reset to Hanoi center
   
✅ 4. Search bar
   - Floating search input
   - Navigate to search screen
   
✅ 5. Service type selector
   - Bottom floating card
   - 4 service types
   - Selected state
   
✅ 6. Driver markers (mock data)
   - Show nearby drivers
   - Custom icons
   - Distance + ETA labels
```

### Phase 4: DestinationSearchScreen (Day 3-4)
```bash
✅ 1. UI Layout
   - Header with back button
   - Search input with clear button
   - Suggestions list (FlatList)
   
✅ 2. Saved places
   - Load from AsyncStorage
   - Show home/work at top
   - Icon + name + address
   
✅ 3. Recent searches
   - Load from AsyncStorage
   - Show max 10
   - Distance from current location
   
✅ 4. Nominatim search
   - Debounced input (300ms)
   - Call API with bounds
   - Parse results
   - Show loading state
   
✅ 5. Selection handling
   - Save to recent searches
   - Navigate to RoutePreview
   - Pass data via route params
   
✅ 6. Error handling
   - No internet
   - API error
   - No results
   - Invalid location
```

### Phase 5: Components (Day 4-5)
```bash
✅ 1. ServiceTypeSelector
   - 4 buttons horizontal scroll
   - Selected state
   - Icon + name + price range
   
✅ 2. SearchBar
   - Icon + input + clear button
   - Placeholder animation
   - Focus/blur events
   
✅ 3. PlaceItem
   - Icon + primary text + secondary text
   - Distance badge
   - Tap animation
   
✅ 4. DriverMarker (custom)
   - Animated marker
   - Icon based on service type
   - Rotation based on heading
   
✅ 5. RecenterButton
   - Floating action button
   - GPS icon
   - Pulse animation when tracking
```

### Phase 6: Navigation & Integration (Day 5)
```bash
✅ 1. Add ride screens to navigation
   - HomeMap (tab navigator)
   - DestinationSearch (modal)
   - RoutePreview (stack)
   
✅ 2. Update tab navigator
   - Replace Home with HomeMap
   - Update icons
   
✅ 3. Connect screens
   - Pass service type
   - Pass locations
   - Handle back navigation
```

### Phase 7: i18n & Polish (Day 6)
```bash
✅ 1. Add i18n keys
   - ride.homeMap.*
   - ride.search.*
   - ride.route.*
   - ride.errors.*
   
✅ 2. Update all screens with i18n
   
✅ 3. Loading states
   - Skeleton screens
   - Shimmer effects
   - Progress indicators
   
✅ 4. Error handling
   - Error boundaries
   - Toast messages
   - Retry buttons
   
✅ 5. Offline mode
   - Show cached data
   - Queue actions
   - Sync when online
```

### Phase 8: Testing & Optimization (Day 7)
```bash
✅ 1. Unit tests
   - Services
   - Utils
   - Components
   
✅ 2. Integration tests
   - Screen flows
   - Navigation
   
✅ 3. Performance optimization
   - Memoization
   - useCallback
   - React.memo
   - FlatList optimization
   
✅ 4. Memory management
   - Clear watchers
   - Cancel API calls
   - Clean up subscriptions
```

---

## 9. Files Structure

```
src/
├── screens/
│   └── ride/
│       ├── HomeMapScreen.tsx ⭐ (Main map with search)
│       ├── DestinationSearchScreen.tsx ⭐ (Search with autocomplete)
│       └── RoutePreviewScreen.tsx (Future - Route confirmation)
│
├── services/
│   ├── location.service.ts ⭐ (GPS & permissions)
│   ├── nominatim.service.ts ⭐ (OSM geocoding)
│   ├── recentSearch.service.ts ⭐ (AsyncStorage management)
│   └── map.service.ts (Driver/surge data - mock)
│
├── components/
│   └── ride/
│       ├── ServiceTypeSelector.tsx ⭐ (4 service buttons)
│       ├── SearchBar.tsx ⭐ (Floating search input)
│       ├── PlaceItem.tsx ⭐ (Suggestion list item)
│       ├── DriverMarker.tsx (Custom map marker)
│       ├── RecenterButton.tsx ⭐ (GPS recenter FAB)
│       └── SurgeOverlay.tsx (Heatmap overlay)
│
├── constants/
│   ├── map.ts ⭐ (Hanoi bounds, config)
│   ├── ride.ts ⭐ (Service types, pricing)
│   ├── storage.ts ⭐ (Storage keys)
│   └── nominatim.ts ⭐ (API config)
│
├── types/
│   └── ride.ts ⭐ (All interfaces)
│
├── utils/
│   ├── map.utils.ts ⭐ (Distance, bounds check)
│   ├── price.utils.ts ⭐ (Price calculation)
│   └── debounce.ts ⭐ (Debounce helper)
│
├── locales/
│   ├── vi.ts (Updated with ride keys)
│   └── en.ts (Updated with ride keys)
│
└── navigation/
    └── AppNavigator.tsx (Updated with ride screens)
```

---

## 10. API Endpoints & Rate Limits

### 10.1. Nominatim API
```
Base URL: https://nominatim.openstreetmap.org

Endpoints:
  GET /search - Autocomplete search
  GET /reverse - Reverse geocoding
  GET /details - Place details

Rate Limits:
  - Max 1 request per second
  - Max 10,000 requests per day
  - User-Agent header required
  
Best Practices:
  - Cache results locally
  - Debounce search input
  - Use bounded search
  - Include accept-language header
```

### 10.2. Mock Backend (Future)
```
Base URL: https://api.ridex.com/v1

Endpoints:
  GET /drivers/nearby - Get drivers in radius
  GET /surge/zones - Get surge pricing zones
  POST /rides/create - Create new ride
  GET /rides/:id - Get ride details
  
Headers:
  Authorization: Bearer <token>
  Content-Type: application/json
```

---

## 11. Performance Considerations

### 11.1. Map Optimization
- Use `initialRegion` instead of `region` to avoid re-renders
- Limit marker updates (only when position changes > 50m)
- Use `tracksViewChanges={false}` for markers after initial render
- Implement marker clustering for many drivers (>50)
- Debounce map region changes (300ms)

### 11.2. Search Optimization
- Debounce search input (300ms)
- Cancel previous API calls
- Cache search results (5 minutes)
- Implement pagination for long lists
- Use FlatList with `getItemLayout` for better performance

### 11.3. Location Updates
- Use `distanceFilter: 10` to reduce updates
- Switch to low accuracy when battery is low
- Stop watching position when screen is unfocused
- Batch location updates (every 10s instead of continuous)

### 11.4. Memory Management
- Clear timers and intervals on unmount
- Cancel pending API requests
- Remove event listeners
- Use `useMemo` and `useCallback` appropriately
- Implement pagination for large lists

---

## 12. Security Considerations

### 12.1. Location Privacy
- Request permission with clear explanation
- Only track when app is in use
- Don't store precise location history (round to ~100m)
- Allow user to disable location sharing

### 12.2. API Security
- Never expose API keys in client code
- Use proxy server for sensitive APIs
- Implement request signing
- Rate limit API calls client-side

### 12.3. Data Storage
- Encrypt sensitive data in AsyncStorage
- Don't store payment info locally
- Clear cache regularly
- Implement secure key storage

---

## 13. Testing Strategy

### 13.1. Unit Tests
```javascript
// services/location.service.test.ts
describe('LocationService', () => {
  test('should get current location', async () => {
    const location = await LocationService.getCurrentLocation();
    expect(location).toHaveProperty('latitude');
    expect(location).toHaveProperty('longitude');
  });

  test('should calculate distance correctly', () => {
    const distance = LocationService.calculateDistance(
      { lat: 21.0285, lng: 105.8542 },
      { lat: 21.0300, lng: 105.8550 }
    );
    expect(distance).toBeGreaterThan(0);
    expect(distance).toBeLessThan(200); // ~150m
  });
});

// services/nominatim.service.test.ts
describe('NominatimService', () => {
  test('should search places', async () => {
    const results = await NominatimService.search('Hoàn Kiếm');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0]).toHaveProperty('lat');
  });
});
```

### 13.2. Integration Tests
```javascript
// screens/HomeMapScreen.test.tsx
describe('HomeMapScreen', () => {
  test('should render map', () => {
    const { getByTestId } = render(<HomeMapScreen />);
    expect(getByTestId('map-view')).toBeTruthy();
  });

  test('should show search bar', () => {
    const { getByPlaceholderText } = render(<HomeMapScreen />);
    expect(getByPlaceholderText('Bạn muốn đi đâu?')).toBeTruthy();
  });
});
```

### 13.3. E2E Tests
```javascript
// e2e/rideBooking.test.ts
describe('Ride Booking Flow', () => {
  it('should complete booking flow', async () => {
    // 1. Open app
    await device.launchApp();
    
    // 2. Grant location permission
    await device.grantPermission('location');
    
    // 3. Wait for map to load
    await waitFor(element(by.id('map-view')))
      .toBeVisible()
      .withTimeout(5000);
    
    // 4. Tap search bar
    await element(by.id('search-bar')).tap();
    
    // 5. Enter destination
    await element(by.id('search-input')).typeText('Hoàn Kiếm');
    await element(by.id('search-input')).tapReturnKey();
    
    // 6. Select first result
    await element(by.id('place-item-0')).tap();
    
    // 7. Should navigate to route preview
    await expect(element(by.id('route-preview'))).toBeVisible();
  });
});
```

---

## 14. Accessibility

### 14.1. Screen Reader Support
- Add `accessibilityLabel` to all interactive elements
- Use `accessibilityHint` for complex actions
- Implement `accessibilityRole` properly
- Test with TalkBack (Android) and VoiceOver (iOS)

### 14.2. Keyboard Navigation
- Ensure all actions are keyboard accessible
- Implement tab order
- Add keyboard shortcuts for common actions

### 14.3. Visual Accessibility
- Minimum touch target: 44x44 pt
- Color contrast ratio: 4.5:1 minimum
- Support dynamic text sizing
- Provide alternative to color-only information

---

## 15. Future Enhancements

### Phase 2 Features
- Route preview with polyline
- Real driver data integration
- Price estimation
- Multiple payment methods
- Ride history
- Rating system
- In-app chat with driver
- Real-time tracking
- ETA updates
- Push notifications

### Advanced Features
- Multi-stop rides
- Scheduled rides
- Ride sharing
- Loyalty program
- Referral system
- Promotions & discounts
- Driver preferences
- Favorite drivers
- Safety features (emergency button, share ride)

---

## 16. Known Limitations

### Nominatim API
- Rate limit: 1 req/sec (need caching)
- Data quality varies by region
- No real-time traffic data
- Limited POI data compared to Google

### OpenStreetMap
- Tiles can be slow to load
- Offline mode requires pre-downloaded tiles
- Styling options are limited
- No street view

### Geolocation
- Indoor accuracy is poor
- Battery drain with high accuracy
- Requires line of sight to satellites
- Urban canyon effect in dense cities

---

## 17. Resources

### Documentation
- React Native Maps: https://github.com/react-native-maps/react-native-maps
- Geolocation: https://github.com/react-native-geolocation/react-native-geolocation
- Nominatim API: https://nominatim.org/release-docs/develop/api/Search/
- OpenStreetMap: https://wiki.openstreetmap.org/

### Design Inspiration
- Grab app
- Uber app
- Gojek app
- Lyft app

### Tools
- Map style editor: https://openmaptiles.org/
- Geojson validator: https://geojson.io/
- Distance calculator: https://www.movable-type.co.uk/scripts/latlong.html

---

**End of Analysis Document**

_Last Updated: December 7, 2025_
