// Ride service types and pricing constants

export const SERVICE_TYPES = {
  BIKE: {
    id: 'bike' as const,
    name: 'Xe máy',
    nameEn: 'Bike',
    icon: '🏍️',
    color: '#4CAF50',
    basePrice: 10000,
    pricePerKm: 5000,
    pricePerMin: 1000,
    minPrice: 15000,
  },
  CAR: {
    id: 'car' as const,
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
    id: 'carpool' as const,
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
    id: 'premium' as const,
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
  NORMAL: {level: 1, multiplier: 1.0, color: '#4CAF50', opacity: 0.2},
  HIGH: {level: 2, multiplier: 1.5, color: '#FF9800', opacity: 0.4},
  EXTREME: {level: 3, multiplier: 2.5, color: '#F44336', opacity: 0.6},
};
