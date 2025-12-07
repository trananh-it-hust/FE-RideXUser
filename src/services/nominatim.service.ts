// Nominatim service for geocoding and place search
import {NOMINATIM_CONFIG} from '../constants/nominatim';
import type {Place, Bounds} from '../types/ride';

class NominatimService {
  private baseUrl = NOMINATIM_CONFIG.baseUrl;
  private lastRequestTime = 0;

  /**
   * Rate limiting: ensure at least 1 second between requests
   */
  private async rateLimit(): Promise<void> {
    const now = Date.now();
    const timeSinceLastRequest = now - this.lastRequestTime;
    
    if (timeSinceLastRequest < NOMINATIM_CONFIG.requestDelay) {
      const waitTime = NOMINATIM_CONFIG.requestDelay - timeSinceLastRequest;
      await new Promise<void>((resolve) => setTimeout(() => resolve(), waitTime));
    }
    
    this.lastRequestTime = Date.now();
  }

  /**
   * Search places with autocomplete
   */
  async search(
    query: string,
    bounds?: Bounds,
    limit: number = 10,
  ): Promise<Place[]> {
    if (!query || query.trim().length < 2) {
      return [];
    }

    await this.rateLimit();

    try {
      const params = new URLSearchParams();
      
      // Add all params
      Object.entries({
        ...NOMINATIM_CONFIG.defaultParams,
        ...NOMINATIM_CONFIG.searchParams,
        q: query.trim(),
        limit: limit.toString(),
      }).forEach(([key, value]) => {
        params.append(key, String(value));
      });

      if (bounds) {
        params.append(
          'viewbox',
          `${bounds.west},${bounds.south},${bounds.east},${bounds.north}`,
        );
      }

      const response = await fetch(
        `${this.baseUrl}${NOMINATIM_CONFIG.searchEndpoint}?${params.toString()}`,
        {
          headers: {
            'User-Agent': 'RideXUser/1.0',
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Nominatim API error: ${response.status}`);
      }

      const data = await response.json();
      return data.map(this.parsePlace);
    } catch (error) {
      console.error('Search error:', error);
      throw error;
    }
  }

  /**
   * Reverse geocoding (lat/lng -> address)
   */
  async reverseGeocode(lat: number, lng: number): Promise<Place> {
    await this.rateLimit();

    try {
      const params = new URLSearchParams();
      
      // Add all params
      Object.entries({
        ...NOMINATIM_CONFIG.defaultParams,
        lat: lat.toString(),
        lon: lng.toString(),
      }).forEach(([key, value]) => {
        params.append(key, String(value));
      });

      const response = await fetch(
        `${this.baseUrl}${NOMINATIM_CONFIG.reverseEndpoint}?${params.toString()}`,
        {
          headers: {
            'User-Agent': 'RideXUser/1.0',
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Nominatim API error: ${response.status}`);
      }

      const data = await response.json();
      return this.parsePlace(data);
    } catch (error) {
      console.error('Reverse geocode error:', error);
      throw error;
    }
  }

  /**
   * Get place details by place ID
   */
  async getPlaceDetails(placeId: string): Promise<Place> {
    await this.rateLimit();

    try {
      const params = new URLSearchParams();
      
      // Add all params
      Object.entries({
        ...NOMINATIM_CONFIG.defaultParams,
        place_id: placeId,
      }).forEach(([key, value]) => {
        params.append(key, String(value));
      });

      const response = await fetch(
        `${this.baseUrl}${NOMINATIM_CONFIG.detailsEndpoint}?${params.toString()}`,
        {
          headers: {
            'User-Agent': 'RideXUser/1.0',
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Nominatim API error: ${response.status}`);
      }

      const data = await response.json();
      return this.parsePlace(data);
    } catch (error) {
      console.error('Get place details error:', error);
      throw error;
    }
  }

  /**
   * Parse Nominatim response to Place object
   */
  private parsePlace(data: any): Place {
    return {
      placeId: data.place_id?.toString() || '',
      name: data.name || data.display_name?.split(',')[0] || '',
      displayName: data.display_name || '',
      lat: parseFloat(data.lat),
      lng: parseFloat(data.lon),
      address: {
        road: data.address?.road,
        suburb: data.address?.suburb,
        city: data.address?.city || data.address?.town || data.address?.village,
        district: data.address?.state_district || data.address?.county,
        country: data.address?.country,
      },
      type: data.type || 'unknown',
    };
  }
}

export default new NominatimService();
