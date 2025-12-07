// Destination Search Screen - Search for places with Nominatim
import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {StackNavigationProp} from '@react-navigation/stack';
import {RouteProp} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useTranslation} from 'react-i18next';
import {COLORS, DIMENSIONS} from '../../constants';
import {HANOI_BOUNDS} from '../../constants/map';
import {SearchBar, PlaceItem} from '../../components/ride';
import NominatimService from '../../services/nominatim.service';
import RecentSearchService from '../../services/recentSearch.service';
import LocationService from '../../services/location.service';
import {debounce} from '../../utils/debounce';
import {formatDistance} from '../../utils/map.utils';
import type {Place, RecentSearch} from '../../types/ride';
import type {RootStackParamList} from '../../navigation/AppNavigator';

type DestinationSearchScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'DestinationSearch'
>;

type DestinationSearchScreenRouteProp = RouteProp<
  RootStackParamList,
  'DestinationSearch'
>;

interface Props {
  navigation: DestinationSearchScreenNavigationProp;
  route: DestinationSearchScreenRouteProp;
}

const DestinationSearchScreen: React.FC<Props> = ({navigation, route}) => {
  const {t} = useTranslation();
  const {origin} = route.params;

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Place[]>([]);
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingRecent, setIsLoadingRecent] = useState(true);

  useEffect(() => {
    loadRecentSearches();
  }, []);

  const loadRecentSearches = async () => {
    console.log('[DestinationSearch] Loading recent searches...');
    try {
      const searches = await RecentSearchService.getRecentSearches();
      console.log('[DestinationSearch] Loaded', searches.length, 'recent searches');
      setRecentSearches(searches);
    } catch (error) {
      console.error('[DestinationSearch] Error loading recent searches:', error);
      console.error('[DestinationSearch] Error details:', JSON.stringify(error));
    } finally {
      console.log('[DestinationSearch] Finished loading recent searches');
      setIsLoadingRecent(false);
    }
  };

  const handleSearch = async (query: string) => {
    console.log('[DestinationSearch] Search query:', query);
    if (!query || query.trim().length < 2) {
      console.log('[DestinationSearch] Query too short, clearing results');
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    console.log('[DestinationSearch] Searching Nominatim...');
    try {
      const results = await NominatimService.search(query, HANOI_BOUNDS);
      console.log('[DestinationSearch] Found', results.length, 'results');
      setSearchResults(results);
    } catch (error) {
      console.error('[DestinationSearch] Search error:', error);
      console.error('[DestinationSearch] Search error details:', JSON.stringify(error));
      setSearchResults([]);
    } finally {
      console.log('[DestinationSearch] Search complete');
      setIsSearching(false);
    }
  };

  // Debounce search to avoid too many API calls
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(
    debounce((query: string) => handleSearch(query), 300),
    [],
  );

  const handleQueryChange = (query: string) => {
    setSearchQuery(query);
    debouncedSearch(query);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleSelectPlace = async (place: Place) => {
    console.log('[DestinationSearch] Place selected:', place.name);
    try {
      // Save to recent searches
      const recentSearch: RecentSearch = {
        id: Date.now().toString(),
        name: place.name,
        address: place.displayName,
        lat: place.lat,
        lng: place.lng,
        timestamp: Date.now(),
        source: 'nominatim',
      };

      console.log('[DestinationSearch] Saving to recent searches...');
      await RecentSearchService.addRecentSearch(recentSearch);
      console.log('[DestinationSearch] Saved successfully');

      // Navigate to route preview (not implemented yet)
      // For now, just go back
      console.log('[DestinationSearch] Navigating back...');
      navigation.goBack();
    } catch (error) {
      console.error('[DestinationSearch] Error in handleSelectPlace:', error);
      console.error('[DestinationSearch] Error details:', JSON.stringify(error));
    }
  };

  const handleSelectRecentSearch = (search: RecentSearch) => {
    const place: Place = {
      placeId: search.id,
      name: search.name,
      displayName: search.address,
      lat: search.lat,
      lng: search.lng,
      address: {},
      type: 'recent',
    };
    handleSelectPlace(place);
  };

  const getDistanceFromOrigin = (lat: number, lng: number): string => {
    try {
      const distance = LocationService.calculateDistance(
        {latitude: origin.latitude, longitude: origin.longitude},
        {latitude: lat, longitude: lng},
      );
      return formatDistance(distance);
    } catch (error) {
      console.error('[DestinationSearch] Distance calculation error:', error);
      return '-- km';
    }
  };

  const renderSearchResult = ({item}: {item: Place}) => (
    <PlaceItem
      icon="location-outline"
      primaryText={item.name}
      secondaryText={item.displayName}
      distance={getDistanceFromOrigin(item.lat, item.lng)}
      onPress={() => handleSelectPlace(item)}
    />
  );

  const renderRecentSearch = ({item}: {item: RecentSearch}) => (
    <PlaceItem
      icon="time-outline"
      primaryText={item.name}
      secondaryText={item.address}
      distance={getDistanceFromOrigin(item.lat, item.lng)}
      onPress={() => handleSelectRecentSearch(item)}
    />
  );

  const renderEmptyState = () => {
    if (isSearching) {
      return (
        <View style={styles.emptyContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.emptyText}>{t('ride.search.searching')}</Text>
        </View>
      );
    }

    if (searchQuery.length > 0) {
      return (
        <View style={styles.emptyContainer}>
          <Icon name="search-outline" size={64} color={COLORS.textSecondary} />
          <Text style={styles.emptyText}>{t('ride.search.noResults')}</Text>
        </View>
      );
    }

    return null;
  };

  const showSearchResults = searchQuery.length > 0;
  const showRecentSearches = !showSearchResults && recentSearches.length > 0;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('ride.search.title')}</Text>
      </View>

      {/* Search Bar */}
      <SearchBar
        placeholder={t('ride.search.placeholder')}
        value={searchQuery}
        onChangeText={handleQueryChange}
        onClear={handleClearSearch}
        autoFocus={true}
      />

      {/* Content */}
      {showSearchResults && (
        <FlatList
          data={searchResults}
          renderItem={renderSearchResult}
          keyExtractor={item => item.placeId}
          ListEmptyComponent={renderEmptyState}
          style={styles.list}
        />
      )}

      {showRecentSearches && (
        <View style={styles.list}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {t('ride.search.recentSearches')}
            </Text>
          </View>
          <FlatList
            data={recentSearches}
            renderItem={renderRecentSearch}
            keyExtractor={item => item.id}
          />
        </View>
      )}

      {!showSearchResults && !showRecentSearches && !isLoadingRecent && (
        <View style={styles.emptyContainer}>
          <Icon name="search-outline" size={64} color={COLORS.textSecondary} />
          <Text style={styles.emptyText}>
            Nhập địa chỉ hoặc tên địa điểm để tìm kiếm
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingVertical: DIMENSIONS.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  backButton: {
    padding: DIMENSIONS.spacing.xs,
    marginRight: DIMENSIONS.spacing.sm,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  list: {
    flex: 1,
  },
  sectionHeader: {
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingVertical: DIMENSIONS.spacing.sm,
    backgroundColor: COLORS.white,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.secondaryDark,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: DIMENSIONS.spacing.xl,
  },
  emptyText: {
    marginTop: DIMENSIONS.spacing.md,
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});

export default DestinationSearchScreen;
