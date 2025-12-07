import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Switch,
  ScrollView,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTranslation} from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons';
import {StackNavigationProp} from '@react-navigation/stack';
import {
  COLORS,
  DIMENSIONS,
  NOTIFICATION_LABELS,
  NOTIFICATION_DESCRIPTIONS,
  NOTIFICATION_ICONS,
} from '../../constants';
import type {NotificationSettings} from '../../types';
import type {RootStackParamList} from '../../navigation/AppNavigator';

type NotificationSettingsScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'NotificationSettings'
>;

interface Props {
  navigation: NotificationSettingsScreenNavigationProp;
}

const STORAGE_KEY = '@ridex:notificationSettings';

const NotificationSettingsScreen: React.FC<Props> = ({navigation}) => {
  const {t} = useTranslation();
  const [settings, setSettings] = useState<NotificationSettings>({
    promotions: true,
    rideStatus: true,
    wallet: true,
    news: false,
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const savedSettings = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
    } catch {
      // Ignore error, use default settings
    }
  };

  const saveSettings = async (newSettings: NotificationSettings) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
      setSettings(newSettings);
    } catch {
      Alert.alert(t('common.error'), t('settings.notifications.errors.saveFailed'));
    }
  };

  const handleToggle = (key: keyof NotificationSettings) => {
    // Ride status is always ON (cannot be disabled)
    if (key === 'rideStatus') {
      Alert.alert(
        t('common.error'),
        t('settings.notifications.rideStatusDesc'),
      );
      return;
    }

    const newSettings = {
      ...settings,
      [key]: !settings[key],
    };
    saveSettings(newSettings);
  };

  const renderSettingItem = (key: keyof NotificationSettings) => {
    const iconName = NOTIFICATION_ICONS[key];
    const label = t(`settings.notifications.${key}`);
    const description = t(`settings.notifications.${key}Desc`);
    const isEnabled = settings[key];
    const isRequired = key === 'rideStatus';

    return (
      <View key={key} style={styles.settingItem}>
        <View style={styles.iconContainer}>
          <Icon name={iconName} size={24} color={COLORS.primary} />
        </View>
        <View style={styles.settingContent}>
          <View style={styles.settingHeader}>
            <Text style={styles.settingTitle}>{label}</Text>
            {isRequired && (
              <View style={styles.requiredBadge}>
                <Text style={styles.requiredText}>Bắt buộc</Text>
              </View>
            )}
          </View>
          <Text style={styles.settingDescription}>{description}</Text>
        </View>
        <Switch
          value={isEnabled}
          onValueChange={() => handleToggle(key)}
          trackColor={{false: COLORS.lightGray, true: COLORS.primaryLight}}
          thumbColor={isEnabled ? COLORS.primary : COLORS.gray}
          disabled={isRequired}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('settings.notifications.title')}</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.settingsContainer}>
          {renderSettingItem('promotions')}
          {renderSettingItem('rideStatus')}
          {renderSettingItem('wallet')}
          {renderSettingItem('news')}
        </View>

        <View style={styles.infoBox}>
          <Icon name="information-circle-outline" size={20} color={COLORS.info} />
          <Text style={styles.infoText}>
            {t('settings.notifications.description')}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    marginTop: DIMENSIONS.spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingVertical: DIMENSIONS.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  backButton: {
    padding: DIMENSIONS.spacing.xs,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: DIMENSIONS.spacing.xl,
  },
  settingsContainer: {
    backgroundColor: COLORS.white,
    marginTop: DIMENSIONS.spacing.md,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: DIMENSIONS.spacing.md,
    paddingHorizontal: DIMENSIONS.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: DIMENSIONS.borderRadius.md,
    backgroundColor: COLORS.primaryLight + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: DIMENSIONS.spacing.md,
  },
  settingContent: {
    flex: 1,
    marginRight: DIMENSIONS.spacing.md,
  },
  settingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginRight: DIMENSIONS.spacing.xs,
  },
  requiredBadge: {
    backgroundColor: COLORS.primaryLight + '30',
    paddingHorizontal: DIMENSIONS.spacing.xs,
    paddingVertical: 2,
    borderRadius: DIMENSIONS.borderRadius.sm,
  },
  requiredText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.primary,
  },
  settingDescription: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.info + '10',
    padding: DIMENSIONS.spacing.md,
    marginHorizontal: DIMENSIONS.spacing.md,
    marginTop: DIMENSIONS.spacing.md,
    borderRadius: DIMENSIONS.borderRadius.md,
    gap: DIMENSIONS.spacing.sm,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.info,
    lineHeight: 18,
  },
});

export default NotificationSettingsScreen;
