// MapView Component - Display map with current location
import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, View, Platform, Text, ActivityIndicator} from 'react-native';
import MapView, {Marker, PROVIDER_DEFAULT} from 'react-native-maps';
import Icon from 'react-native-vector-icons/Ionicons';
import {COLORS} from '../../constants';
import type {Location} from '../../types/ride';

interface MapViewComponentProps {
  currentLocation: Location | null;
  onMapReady?: () => void;
  onRegionChange?: (region: any) => void;
  showUserLocation?: boolean;
  followUserLocation?: boolean;
}

const MapViewComponent: React.FC<MapViewComponentProps> = ({
  currentLocation,
  onMapReady,
  onRegionChange,
  showUserLocation = true,
  followUserLocation = false,
}) => {
  const mapRef = useRef<MapView>(null);
  const [mapError, _setMapError] = useState<string | null>(null);
  const [isMapLoading, setIsMapLoading] = useState(true);

  // Animate to current location when it changes (if followUserLocation is enabled)
  useEffect(() => {
    if (currentLocation && followUserLocation && mapRef.current) {
      try {
        mapRef.current.animateToRegion(
          {
            latitude: currentLocation.latitude,
            longitude: currentLocation.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          },
          1000,
        );
      } catch (error) {
        console.error('[MapViewComponent] Error animating to region:', error);
      }
    }
  }, [currentLocation, followUserLocation]);

  const initialRegion = currentLocation
    ? {
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }
    : {
        // Default to Hanoi center if no location
        latitude: 21.0285,
        longitude: 105.8542,
        latitudeDelta: 0.1,
        longitudeDelta: 0.1,
      };

  const handleMapReady = () => {
    console.log('[MapViewComponent] Map is ready');
    setIsMapLoading(false);
    onMapReady?.();
  };

  const handleRegionChangeComplete = (region: any) => {
    console.log('[MapViewComponent] Region changed:', {
      lat: region.latitude,
      lng: region.longitude,
    });
    onRegionChange?.(region);
  };

  if (mapError) {
    return (
      <View style={styles.errorContainer}>
        <Icon name="alert-circle-outline" size={48} color={COLORS.error} />
        <Text style={styles.errorText}>Không thể tải bản đồ</Text>
        <Text style={styles.errorDetails}>{mapError}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_DEFAULT} // Use default provider (Google on Android, Apple on iOS)
        style={styles.map}
        initialRegion={initialRegion}
        onMapReady={handleMapReady}
        onRegionChangeComplete={handleRegionChangeComplete}
        showsUserLocation={showUserLocation && Platform.OS === 'ios'} // iOS native user location
        showsMyLocationButton={false} // We'll use custom button
        showsCompass={true}
        showsScale={true}
        showsTraffic={false}
        toolbarEnabled={false}
        loadingEnabled={true}
        mapType="standard"
        // OpenStreetMap style (works without API key)
        customMapStyle={[]} // Empty for default style
      >
        {/* Custom marker for current location on Android (iOS uses native) */}
        {currentLocation && Platform.OS === 'android' && (
          <Marker
            coordinate={{
              latitude: currentLocation.latitude,
              longitude: currentLocation.longitude,
            }}
            anchor={{x: 0.5, y: 0.5}}
            flat={true}
          >
            <View style={styles.currentLocationMarker}>
              <View style={styles.currentLocationDot} />
              <View style={styles.currentLocationCircle} />
            </View>
          </Marker>
        )}
      </MapView>

      {isMapLoading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Đang tải bản đồ...</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: 16,
  },
  errorDetails: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    marginTop: 12,
  },
  currentLocationMarker: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  currentLocationDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.primary,
    borderWidth: 3,
    borderColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  currentLocationCircle: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary + '20',
    borderWidth: 1,
    borderColor: COLORS.primary + '40',
  },
});

export default MapViewComponent;
