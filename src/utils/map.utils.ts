// Map utility functions
import type {Bounds, LatLng} from '../types/ride';

/**
 * Calculate distance between two points using Haversine formula
 * @returns Distance in meters
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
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

/**
 * Format distance for display
 */
export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${Math.round(meters)}m`;
  }
  return `${(meters / 1000).toFixed(1)}km`;
}

/**
 * Calculate ETA based on distance and service type
 * @returns ETA in minutes
 */
export function calculateETA(distance: number, serviceType: string): number {
  const avgSpeed: Record<string, number> = {
    bike: 20, // km/h
    car: 30,
    carpool: 25,
    premium: 35,
  };
  const speed = avgSpeed[serviceType] || 25;
  return Math.ceil((distance / 1000 / speed) * 60); // minutes
}

/**
 * Check if point is within bounds
 */
export function isInBounds(
  lat: number,
  lng: number,
  bounds: Bounds,
): boolean {
  return (
    lat >= bounds.south &&
    lat <= bounds.north &&
    lng >= bounds.west &&
    lng <= bounds.east
  );
}

/**
 * Get center point from bounds
 */
export function getBoundsCenter(bounds: Bounds): LatLng {
  return {
    latitude: (bounds.north + bounds.south) / 2,
    longitude: (bounds.east + bounds.west) / 2,
  };
}
