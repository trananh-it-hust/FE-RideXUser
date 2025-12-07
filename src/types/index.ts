// User types
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  rating?: number;
}

// Location types
export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
  name?: string;
}

// Ride types
export enum RideStatus {
  REQUESTED = 'REQUESTED',
  ACCEPTED = 'ACCEPTED',
  ARRIVED = 'ARRIVED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum RideType {
  CAR = 'CAR',
  BIKE = 'BIKE',
  PREMIUM = 'PREMIUM',
}

export interface Ride {
  id: string;
  userId: string;
  driverId?: string;
  type: RideType;
  status: RideStatus;
  pickup: Location;
  destination: Location;
  fare: number;
  distance: number;
  duration: number;
  createdAt: string;
  updatedAt: string;
}

// Driver types
export interface Driver {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  rating: number;
  totalRides: number;
  vehicleType: RideType;
  vehiclePlate: string;
  vehicleModel: string;
  currentLocation?: Location;
}

// Payment types
export interface PaymentMethod {
  id: string;
  type: 'CARD' | 'CASH' | 'WALLET';
  details: string;
  isDefault: boolean;
}

// Account/Profile types
export interface UserProfile {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  avatarUri?: string;
  trustScore: number;
  totalTrips: number;
}

export interface SavedAddress {
  id: string;
  type: 'home' | 'work' | 'favorite';
  label: string;
  address: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  note?: string;
}

export interface NotificationSettings {
  promotions: boolean;
  rideStatus: boolean;
  wallet: boolean;
  news: boolean;
}
