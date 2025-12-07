// Location service for GPS and geolocation
import Geolocation from 'react-native-geolocation-service';
import {PermissionsAndroid, Platform} from 'react-native';
import type {Location, LatLng, Bounds, PermissionStatus} from '../types/ride';
import {calculateDistance as calcDistance, isInBounds as checkBounds} from '../utils/map.utils';

class LocationService {
  /**
   * Get current location once
   */
  async getCurrentLocation(highAccuracy: boolean = true): Promise<Location> {
    console.log('[LocationService] getCurrentLocation called with highAccuracy:', highAccuracy);
    return new Promise((resolve, reject) => {
      console.log('[LocationService] Calling Geolocation.getCurrentPosition...');
      Geolocation.getCurrentPosition(
        position => {
          console.log('[LocationService] Got position:', {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp,
          });
          const location: Location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            altitude: position.coords.altitude || undefined,
            heading: position.coords.heading || undefined,
            speed: position.coords.speed || undefined,
            timestamp: position.timestamp,
          };
          resolve(location);
        },
        error => {
          console.error('[LocationService] getCurrentPosition error:', {
            code: error.code,
            message: error.message,
          });
          reject(new Error(`Location error: ${error.message}`));
        },
        {
          enableHighAccuracy: highAccuracy,
          timeout: 20000, // Increased to 20 seconds
          maximumAge: 10000, // Allow cached location up to 10 seconds old
        },
      );
    });
  }

  /**
   * Watch position continuously
   * @returns watchId that can be used to clear the watch
   */
  watchPosition(
    callback: (location: Location) => void,
    errorCallback?: (error: Error) => void,
  ): number {
    console.log('[LocationService] Starting watchPosition...');
    const watchId = Geolocation.watchPosition(
      position => {
        console.log('[LocationService] Watch position update:', {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
        const location: Location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          altitude: position.coords.altitude || undefined,
          heading: position.coords.heading || undefined,
          speed: position.coords.speed || undefined,
          timestamp: position.timestamp,
        };
        callback(location);
      },
      error => {
        console.error('[LocationService] Watch position error:', {
          code: error.code,
          message: error.message,
        });
        if (errorCallback) {
          errorCallback(new Error(`Location error: ${error.message}`));
        }
      },
      {
        enableHighAccuracy: true,
        distanceFilter: 10,
        interval: 10000,
      },
    );
    console.log('[LocationService] Watch position started with ID:', watchId);
    return watchId;
  }

  /**
   * Stop watching position
   */
  clearWatch(watchId: number): void {
    console.log('[LocationService] Clearing watch with ID:', watchId);
    Geolocation.clearWatch(watchId);
    console.log('[LocationService] Watch cleared successfully');
  }

  /**
   * Check location permission status
   */
  async checkPermission(): Promise<PermissionStatus> {
    console.log('[LocationService] Checking permission...');
    console.log('[LocationService] Platform:', Platform.OS);
    if (Platform.OS === 'ios') {
      console.log('[LocationService] iOS platform, returning undetermined');
      // iOS permissions are checked at runtime
      return 'undetermined';
    }

    try {
      console.log('[LocationService] Checking Android permission...');
      const granted = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      const status = granted ? 'granted' : 'denied';
      console.log('[LocationService] Permission status:', status);
      return status;
    } catch (error) {
      console.error('[LocationService] Error checking permission:', error);
      console.error('[LocationService] Error details:', JSON.stringify(error));
      return 'denied';
    }
  }

  /**
   * Request location permission
   */
  async requestPermission(): Promise<PermissionStatus> {
    console.log('[LocationService] Requesting permission...');
    console.log('[LocationService] Platform:', Platform.OS);
    if (Platform.OS === 'ios') {
      console.log('[LocationService] iOS platform, returning granted');
      // iOS permissions are requested automatically when accessing location
      return 'granted';
    }

    try {
      console.log('[LocationService] Requesting Android permission...');
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Quyền truy cập vị trí',
          message: 'RideX cần quyền truy cập vị trí để hiển thị bản đồ và tìm tài xế gần bạn.',
          buttonNeutral: 'Hỏi lại sau',
          buttonNegative: 'Từ chối',
          buttonPositive: 'Đồng ý',
        },
      );
      console.log('[LocationService] Permission request result:', granted);

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('[LocationService] Permission granted');
        return 'granted';
      } else if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
        console.log('[LocationService] Permission never_ask_again');
        return 'never_ask_again';
      }
      console.log('[LocationService] Permission denied');
      return 'denied';
    } catch (error) {
      console.error('[LocationService] Error requesting permission:', error);
      console.error('[LocationService] Error details:', JSON.stringify(error));
      return 'denied';
    }
  }

  /**
   * Calculate distance between two points
   * @returns Distance in meters
   */
  calculateDistance(point1: LatLng, point2: LatLng): number {
    return calcDistance(
      point1.latitude,
      point1.longitude,
      point2.latitude,
      point2.longitude,
    );
  }

  /**
   * Check if location is within bounds
   */
  isInBounds(lat: number, lng: number, bounds: Bounds): boolean {
    return checkBounds(lat, lng, bounds);
  }
}

export default new LocationService();
