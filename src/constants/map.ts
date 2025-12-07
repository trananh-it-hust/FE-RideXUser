// Map configuration constants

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
