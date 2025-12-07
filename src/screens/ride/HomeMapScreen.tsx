// Home Map Screen - Main ride booking screen with map
import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Text,
  StatusBar,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {StackNavigationProp} from '@react-navigation/stack';
import {useTranslation} from 'react-i18next';
import {COLORS, DIMENSIONS} from '../../constants';
import {HANOI_CENTER, HANOI_BOUNDS} from '../../constants/map';
import {
  ServiceTypeSelector,
  SearchBar,
  RecenterButton,
} from '../../components/ride';
import LocationService from '../../services/location.service';
import type {ServiceType, Location} from '../../types/ride';
import type {RootStackParamList} from '../../navigation/AppNavigator';

type HomeMapScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'HomeMap'
>;

interface Props {
  navigation: HomeMapScreenNavigationProp;
}

const HomeMapScreen: React.FC<Props> = ({navigation}) => {
  const {t} = useTranslation();
  const [selectedServiceType, setSelectedServiceType] = useState<ServiceType>('bike');
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isTracking, setIsTracking] = useState(false);
  const watchId = useRef<number | null>(null);

  useEffect(() => {
    initializeLocation();
    return () => {
      // Cleanup watch position on unmount
      if (watchId.current !== null) {
        LocationService.clearWatch(watchId.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initializeLocation = async () => {
    console.log('[HomeMapScreen] Starting initializeLocation');
    try {
      // Check permission first
      console.log('[HomeMapScreen] Checking permission...');
      const permissionStatus = await LocationService.checkPermission();
      console.log('[HomeMapScreen] Permission status:', permissionStatus);
      
      // Request permission if not granted
      if (permissionStatus !== 'granted') {
        console.log('[HomeMapScreen] Requesting permission...');
        const requestResult = await LocationService.requestPermission();
        console.log('[HomeMapScreen] Permission request result:', requestResult);
        if (requestResult !== 'granted') {
          console.warn('[HomeMapScreen] Permission denied by user');
          Alert.alert(
            t('ride.errors.locationPermission'),
            'Vui lòng cấp quyền truy cập vị trí trong cài đặt.',
          );
          setIsLoading(false);
          return;
        }
        // Small delay after granting permission
        console.log('[HomeMapScreen] Waiting 500ms after permission grant...');
        await new Promise<void>(resolve => setTimeout(resolve, 500));
      }

      // Get current location
      console.log('[HomeMapScreen] Getting current location...');
      let location;
      try {
        location = await LocationService.getCurrentLocation();
        console.log('[HomeMapScreen] Got location:', {
          lat: location.latitude,
          lng: location.longitude,
          accuracy: location.accuracy,
        });
      } catch (locationError) {
        console.error('[HomeMapScreen] Failed to get GPS location:', locationError);
        console.error('[HomeMapScreen] Error details:', JSON.stringify(locationError));
        console.warn('[HomeMapScreen] Using default Hanoi center as fallback');
        // Fallback to Hanoi center if GPS fails
        location = {
          latitude: HANOI_CENTER.latitude,
          longitude: HANOI_CENTER.longitude,
          timestamp: Date.now(),
          accuracy: 0,
        };
      }
      setCurrentLocation(location);
      console.log('[HomeMapScreen] Location set successfully');

      // Check if location is within Hanoi bounds
      console.log('[HomeMapScreen] Checking bounds...');
      const inBounds = LocationService.isInBounds(
        location.latitude,
        location.longitude,
        HANOI_BOUNDS,
      );
      console.log('[HomeMapScreen] In bounds:', inBounds);

      if (!inBounds) {
        console.warn('[HomeMapScreen] Location outside Hanoi bounds');
        Alert.alert(
          t('ride.homeMap.outOfBounds'),
          'Dịch vụ hiện chỉ khả dụng tại Hà Nội.',
        );
      }

      // Start watching position
      console.log('[HomeMapScreen] Starting watch position...');
      startWatchingPosition();
      console.log('[HomeMapScreen] Initialization complete');
    } catch (error) {
      console.error('[HomeMapScreen] Location error:', error);
      console.error('[HomeMapScreen] Error stack:', error instanceof Error ? error.stack : 'No stack');
      console.error('[HomeMapScreen] Error details:', JSON.stringify(error));
      Alert.alert(
        t('ride.homeMap.locationError'),
        'Không thể lấy vị trí hiện tại. Vui lòng thử lại.',
      );
    } finally {
      console.log('[HomeMapScreen] Setting isLoading to false');
      setIsLoading(false);
    }
  };

  const startWatchingPosition = () => {
    console.log('[HomeMapScreen] startWatchingPosition called');
    try {
      const id = LocationService.watchPosition(
        location => {
          console.log('[HomeMapScreen] Watch position update:', {
            lat: location.latitude,
            lng: location.longitude,
            accuracy: location.accuracy,
          });
          setCurrentLocation(location);
        },
        error => {
          console.error('[HomeMapScreen] Watch position error:', error);
          console.error('[HomeMapScreen] Watch error details:', JSON.stringify(error));
          // Don't show alert for watch errors, just log them
        },
      );
      console.log('[HomeMapScreen] Watch ID:', id);
      watchId.current = id;
      setIsTracking(true);
      console.log('[HomeMapScreen] Watch position started successfully');
    } catch (error) {
      console.error('[HomeMapScreen] Failed to start watching position:', error);
      console.error('[HomeMapScreen] Watch start error stack:', error instanceof Error ? error.stack : 'No stack');
    }
  };

  const handleRecenter = async () => {
    console.log('[HomeMapScreen] Recenter button pressed');
    try {
      console.log('[HomeMapScreen] Getting current location for recenter...');
      const location = await LocationService.getCurrentLocation();
      console.log('[HomeMapScreen] Recenter location:', {
        lat: location.latitude,
        lng: location.longitude,
      });
      setCurrentLocation(location);
      console.log('[HomeMapScreen] Recenter complete');
      // In a real implementation, you would animate the map to this location
    } catch (error) {
      console.error('[HomeMapScreen] Recenter error:', error);
      console.error('[HomeMapScreen] Recenter error details:', JSON.stringify(error));
    }
  };

  const handleSearchPress = () => {
    console.log('[HomeMapScreen] Search button pressed');
    try {
      const origin = currentLocation || {
        latitude: HANOI_CENTER.latitude,
        longitude: HANOI_CENTER.longitude,
        timestamp: Date.now(),
      };
      console.log('[HomeMapScreen] Navigating to DestinationSearch with origin:', origin);
      console.log('[HomeMapScreen] Service type:', selectedServiceType);
      navigation.navigate('DestinationSearch', {
        origin,
        serviceType: selectedServiceType,
      });
    } catch (error) {
      console.error('[HomeMapScreen] Navigation error:', error);
      console.error('[HomeMapScreen] Navigation error details:', JSON.stringify(error));
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>{t('common.loading')}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Map placeholder - In production, use react-native-maps here */}
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapPlaceholderText}>
          🗺️ Map View
        </Text>
        <Text style={styles.mapInfoText}>
          Vị trí hiện tại:{'\n'}
          Lat: {currentLocation?.latitude.toFixed(4) || HANOI_CENTER.latitude}{'\n'}
          Lng: {currentLocation?.longitude.toFixed(4) || HANOI_CENTER.longitude}
        </Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <SearchBar
          placeholder={t('ride.homeMap.searchPlaceholder')}
          onPress={handleSearchPress}
          editable={false}
        />
      </View>

      {/* Recenter Button */}
      <RecenterButton onPress={handleRecenter} isTracking={isTracking} />

      {/* Service Type Selector */}
      <View style={styles.serviceTypeContainer}>
        <ServiceTypeSelector
          selectedType={selectedServiceType}
          onSelectType={setSelectedServiceType}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: DIMENSIONS.spacing.md,
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPlaceholderText: {
    fontSize: 48,
    marginBottom: DIMENSIONS.spacing.md,
  },
  mapInfoText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  searchContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  serviceTypeContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});

export default HomeMapScreen;
