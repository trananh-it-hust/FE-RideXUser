// Ride booking related types

export interface SavedAddress {
  id: string;
  type: 'home' | 'work' | 'favorite';
  name: string;
  address: string;
  lat: number;
  lng: number;
  note?: string;
  createdAt: number;
  updatedAt: number;
}

export interface RecentSearch {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  timestamp: number;
  source: 'nominatim' | 'saved' | 'manual';
}

export interface Driver {
  id: string;
  lat: number;
  lng: number;
  heading: number;
  serviceType: 'bike' | 'car' | 'carpool' | 'premium';
  distance: number;
  eta: number;
  rating: number;
  totalTrips: number;
  isAvailable: boolean;
  lastUpdated: number;
}

export interface SurgeZone {
  id: string;
  coordinates: LatLng[];
  level: 1 | 2 | 3;
  multiplier: number;
  color: string;
  opacity: number;
}

export interface Location {
  latitude: number;
  longitude: number;
  accuracy?: number;
  altitude?: number;
  heading?: number;
  speed?: number;
  timestamp: number;
}

export interface Place {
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
  type: string;
}

export interface LatLng {
  latitude: number;
  longitude: number;
}

export interface Bounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export type ServiceType = 'bike' | 'car' | 'carpool' | 'premium';

export interface ServiceTypeConfig {
  id: ServiceType;
  name: string;
  nameEn: string;
  icon: string;
  color: string;
  basePrice: number;
  pricePerKm: number;
  pricePerMin: number;
  minPrice: number;
}

export type PermissionStatus = 'granted' | 'denied' | 'never_ask_again' | 'undetermined';
