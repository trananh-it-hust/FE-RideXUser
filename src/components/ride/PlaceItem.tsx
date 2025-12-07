// Place Item Component for search suggestions
import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {COLORS, DIMENSIONS} from '../../constants';

interface PlaceItemProps {
  icon?: string;
  primaryText: string;
  secondaryText?: string;
  distance?: string;
  onPress: () => void;
}

const PlaceItem: React.FC<PlaceItemProps> = ({
  icon = 'location-outline',
  primaryText,
  secondaryText,
  distance,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}>
      <View style={styles.iconContainer}>
        <Icon name={icon} size={24} color={COLORS.primary} />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.primaryText} numberOfLines={1}>
          {primaryText}
        </Text>
        {secondaryText && (
          <Text style={styles.secondaryText} numberOfLines={1}>
            {secondaryText}
          </Text>
        )}
      </View>

      {distance && (
        <View style={styles.distanceBadge}>
          <Text style={styles.distanceText}>{distance}</Text>
        </View>
      )}

      <Icon
        name="chevron-forward-outline"
        size={20}
        color={COLORS.textSecondary}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: DIMENSIONS.spacing.md,
    paddingHorizontal: DIMENSIONS.spacing.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${COLORS.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: DIMENSIONS.spacing.sm,
  },
  textContainer: {
    flex: 1,
    marginRight: DIMENSIONS.spacing.sm,
  },
  primaryText: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  secondaryText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  distanceBadge: {
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: DIMENSIONS.spacing.sm,
    paddingVertical: 2,
    borderRadius: 12,
    marginRight: DIMENSIONS.spacing.xs,
  },
  distanceText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
});

export default PlaceItem;
