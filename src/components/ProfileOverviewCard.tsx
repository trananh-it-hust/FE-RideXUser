import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {COLORS, DIMENSIONS} from '../constants';
import type {UserProfile} from '../types';

interface ProfileOverviewCardProps {
  user: UserProfile;
  onPress: () => void;
}

const ProfileOverviewCard: React.FC<ProfileOverviewCardProps> = ({
  user,
  onPress,
}) => {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}>
      <View style={styles.topRow}>
        <View style={styles.avatarContainer}>
          {user.avatarUri ? (
            <Image source={{uri: user.avatarUri}} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>{getInitials(user.fullName)}</Text>
            </View>
          )}
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user.fullName}</Text>
          <Text style={styles.userPhone}>{user.phone}</Text>
        </View>

        <Icon name="chevron-forward" size={24} color={COLORS.gray} />
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Icon name="star" size={20} color={COLORS.warning} />
          <Text style={styles.statLabel}>Trust Score</Text>
          <Text style={styles.statValue}>
            {user.trustScore.toFixed(1)}/5.0
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statItem}>
          <Icon name="car" size={20} color={COLORS.primary} />
          <Text style={styles.statLabel}>Tổng số chuyến</Text>
          <Text style={styles.statValue}>{user.totalTrips}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.md,
    marginHorizontal: DIMENSIONS.spacing.md,
    marginTop: DIMENSIONS.spacing.md,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.md,
  },
  avatarContainer: {
    marginRight: DIMENSIONS.spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: DIMENSIONS.borderRadius.round,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: DIMENSIONS.borderRadius.round,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  userPhone: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: DIMENSIONS.spacing.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: DIMENSIONS.spacing.xs,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  divider: {
    width: 1,
    height: '100%',
    backgroundColor: COLORS.lightGray,
  },
});

export default ProfileOverviewCard;
