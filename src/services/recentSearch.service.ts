// Recent search service for managing search history
import AsyncStorage from '@react-native-async-storage/async-storage';
import {RIDE_STORAGE_KEYS} from '../constants/storage';
import type {RecentSearch} from '../types/ride';

class RecentSearchService {
  private storageKey = RIDE_STORAGE_KEYS.RECENT_SEARCHES;
  private maxEntries = 10;

  /**
   * Get all recent searches
   */
  async getRecentSearches(): Promise<RecentSearch[]> {
    try {
      const data = await AsyncStorage.getItem(this.storageKey);
      if (!data) return [];

      const searches: RecentSearch[] = JSON.parse(data);
      // Sort by timestamp, newest first
      return searches.sort((a, b) => b.timestamp - a.timestamp);
    } catch (error) {
      console.error('Error getting recent searches:', error);
      return [];
    }
  }

  /**
   * Add new search (auto-remove duplicates & limit to max entries)
   */
  async addRecentSearch(place: RecentSearch): Promise<void> {
    try {
      const searches = await this.getRecentSearches();

      // Remove duplicate if exists (same lat/lng within 100m)
      const filtered = searches.filter(
        item => !this.isDuplicate(place, [item]),
      );

      // Add new search at the beginning
      const updated = [place, ...filtered];

      // Keep only max entries (FIFO)
      const limited = updated.slice(0, this.maxEntries);

      await AsyncStorage.setItem(this.storageKey, JSON.stringify(limited));
    } catch (error) {
      console.error('Error adding recent search:', error);
    }
  }

  /**
   * Clear all recent searches
   */
  async clearRecentSearches(): Promise<void> {
    try {
      await AsyncStorage.removeItem(this.storageKey);
    } catch (error) {
      console.error('Error clearing recent searches:', error);
    }
  }

  /**
   * Remove one search by ID
   */
  async removeRecentSearch(id: string): Promise<void> {
    try {
      const searches = await this.getRecentSearches();
      const filtered = searches.filter(item => item.id !== id);
      await AsyncStorage.setItem(this.storageKey, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error removing recent search:', error);
    }
  }

  /**
   * Check if place already exists (by lat/lng within 100m)
   */
  private isDuplicate(place: RecentSearch, list: RecentSearch[]): boolean {
    return list.some(item => {
      const latDiff = Math.abs(item.lat - place.lat);
      const lngDiff = Math.abs(item.lng - place.lng);
      // ~100m tolerance (approximately 0.001 degrees)
      return latDiff < 0.001 && lngDiff < 0.001;
    });
  }
}

export default new RecentSearchService();
