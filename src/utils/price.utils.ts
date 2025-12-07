// Price calculation utilities
import {SERVICE_TYPES} from '../constants/ride';

/**
 * Calculate ride price based on distance, duration, and service type
 * @param distance - Distance in meters
 * @param duration - Duration in minutes
 * @param serviceType - Service type (bike, car, carpool, premium)
 * @param surgeMultiplier - Surge pricing multiplier (default 1.0)
 * @returns Price in VND
 */
export function calculatePrice(
  distance: number,
  duration: number,
  serviceType: string,
  surgeMultiplier: number = 1.0,
): number {
  const service = SERVICE_TYPES[serviceType.toUpperCase() as keyof typeof SERVICE_TYPES];
  if (!service) return 0;

  const basePrice = service.basePrice;
  const distancePrice = (distance / 1000) * service.pricePerKm;
  const timePrice = duration * service.pricePerMin;

  const totalPrice = (basePrice + distancePrice + timePrice) * surgeMultiplier;
  return Math.max(totalPrice, service.minPrice);
}

/**
 * Format price for display
 */
export function formatPrice(price: number): string {
  return `${price.toLocaleString('vi-VN')}đ`;
}

/**
 * Get price breakdown
 */
export function getPriceBreakdown(
  distance: number,
  duration: number,
  serviceType: string,
  surgeMultiplier: number = 1.0,
) {
  const service = SERVICE_TYPES[serviceType.toUpperCase() as keyof typeof SERVICE_TYPES];

  return {
    base: service.basePrice,
    distanceFare: (distance / 1000) * service.pricePerKm,
    time: duration * service.pricePerMin,
    surge: surgeMultiplier > 1.0 ? surgeMultiplier - 1.0 : 0,
    total: calculatePrice(distance, duration, serviceType, surgeMultiplier),
  };
}
