import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {StackNavigationProp} from '@react-navigation/stack';
import {useTranslation} from 'react-i18next';
import {COLORS, DIMENSIONS, STORAGE_KEYS} from '../../constants';
import {
  ProfileOverviewCard,
  SettingMenuItem,
  LogoutButton,
} from '../../components';
import type {UserProfile} from '../../types';
import type {RootStackParamList} from '../../navigation/AppNavigator';

type AccountScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Account'
>;

interface Props {
  navigation: AccountScreenNavigationProp;
}

const AccountScreen: React.FC<Props> = ({navigation}) => {
  const {t} = useTranslation();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const userInfoStr = await AsyncStorage.getItem(STORAGE_KEYS.USER_INFO);
      if (userInfoStr) {
        const userInfo = JSON.parse(userInfoStr);
        // Add mock trust score and total trips if not present
        const profile: UserProfile = {
          ...userInfo,
          trustScore: userInfo.trustScore || 4.5,
          totalTrips: userInfo.totalTrips || Math.floor(Math.random() * 100),
        };
        setUserProfile(profile);
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
    }
  };

  const handleEditProfile = () => {
    navigation.navigate('EditProfile');
  };

  const handleManageAddress = () => {
    navigation.navigate('ManageAddress');
  };

  const handleNotificationSettings = () => {
    navigation.navigate('NotificationSettings');
  };

  const handlePrivacySecurity = () => {
    navigation.navigate('PrivacySecurity');
  };

  const handleLogout = () => {
    Alert.alert(
      t('profile.account.logout'),
      t('profile.account.logoutConfirm'),
      [
        {
          text: t('common.cancel'),
          style: 'cancel',
        },
        {
          text: t('profile.account.logout'),
          style: 'destructive',
          onPress: async () => {
            setLoading(true);
            try {
              // Clear all auth data
              await AsyncStorage.multiRemove([
                STORAGE_KEYS.AUTH_TOKEN,
                STORAGE_KEYS.USER_INFO,
              ]);
              // Navigate to Login and reset navigation stack
              navigation.reset({
                index: 0,
                routes: [{name: 'Login'}],
              });
            } catch (error) {
              console.error('Error during logout:', error);
              Alert.alert(t('common.error'), 'Không thể đăng xuất. Vui lòng thử lại.');
            } finally {
              setLoading(false);
            }
          },
        },
      ],
    );
  };

  if (!userProfile) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
        <View style={styles.loadingContainer}>
          <Text>{t('common.loading')}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{t('profile.account.title')}</Text>
        </View>

        {/* Profile Overview */}
        <ProfileOverviewCard user={userProfile} onPress={handleEditProfile} />

        {/* Account Actions Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('profile.account.personalInfo')}</Text>
          <View style={styles.menuContainer}>
            <SettingMenuItem
              icon="person-outline"
              title={t('profile.account.editProfile')}
              onPress={handleEditProfile}
            />
            <SettingMenuItem
              icon="location-outline"
              title={t('profile.account.savedAddresses')}
              subtitle={t('profile.account.savedAddressesDesc')}
              onPress={handleManageAddress}
            />
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('profile.account.settings')}</Text>
          <View style={styles.menuContainer}>
            <SettingMenuItem
              icon="notifications-outline"
              title={t('profile.account.notifications')}
              onPress={handleNotificationSettings}
            />
            <SettingMenuItem
              icon="shield-outline"
              title={t('profile.account.privacySecurity')}
              onPress={handlePrivacySecurity}
            />
          </View>
        </View>

        {/* Logout Button */}
        <LogoutButton onPress={handleLogout} loading={loading} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Home')}>
          <Icon name="home-outline" size={24} color={COLORS.textSecondary} />
          <Text style={styles.navLabel}>{t('main.home.bottomNav.home')}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Icon name="time-outline" size={24} color={COLORS.textSecondary} />
          <Text style={styles.navLabel}>{t('main.home.bottomNav.history')}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Icon name="pricetag-outline" size={24} color={COLORS.textSecondary} />
          <Text style={styles.navLabel}>{t('main.home.bottomNav.promotions')}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Icon name="person" size={24} color={COLORS.primary} />
          <Text style={styles.navLabelActive}>{t('main.home.bottomNav.account')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: DIMENSIONS.spacing.xl,
  },
  header: {
    marginTop: DIMENSIONS.spacing.lg,
    backgroundColor: COLORS.white,
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingVertical: DIMENSIONS.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  section: {
    marginTop: DIMENSIONS.spacing.md,
    backgroundColor: COLORS.white,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.secondaryDark,
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingVertical: DIMENSIONS.spacing.sm,
    backgroundColor: COLORS.white,
  },
  menuContainer: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  versionText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: DIMENSIONS.spacing.md,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    paddingVertical: DIMENSIONS.spacing.sm,
    paddingHorizontal: DIMENSIONS.spacing.xs,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
    elevation: 8,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: -2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: DIMENSIONS.spacing.xs,
    gap: DIMENSIONS.spacing.xs,
  },
  navLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  navLabelActive: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 2,
  },
});

export default AccountScreen;
