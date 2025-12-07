import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  Alert,
  StatusBar,
  ActivityIndicator,
  Platform,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTranslation} from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import Icon from 'react-native-vector-icons/Ionicons';
import {StackNavigationProp} from '@react-navigation/stack';
import {COLORS, DIMENSIONS, STORAGE_KEYS} from '../../constants';
import {isValidName} from '../../utils/auth';
import type {UserProfile} from '../../types';
import type {RootStackParamList} from '../../navigation/AppNavigator';

type EditProfileScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'EditProfile'
>;

interface Props {
  navigation: EditProfileScreenNavigationProp;
}

const EditProfileScreen: React.FC<Props> = ({navigation}) => {
  const {t} = useTranslation();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState(new Date());
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
  const [avatarUri, setAvatarUri] = useState<string | undefined>(undefined);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const [errors, setErrors] = useState({
    fullName: '',
    email: '',
  });

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const userInfoStr = await AsyncStorage.getItem(STORAGE_KEYS.USER_INFO);
      if (userInfoStr) {
        const profile: UserProfile = JSON.parse(userInfoStr);
        setUserProfile(profile);
        setFullName(profile.fullName);
        setEmail(profile.email || '');
        setDateOfBirth(new Date(profile.dateOfBirth));
        setGender(profile.gender);
        setAvatarUri(profile.avatarUri);
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
    }
  };

  const handleImagePicker = () => {
    Alert.alert(t('profile.editProfile.changeAvatar'), t('profile.editProfile.changeAvatar'), [
      {
        text: t('common.cancel'),
        style: 'cancel',
      },
      {
        text: t('profile.editProfile.takePhoto'),
        onPress: () => {
          launchCamera({mediaType: 'photo', quality: 0.8}, response => {
            if (response.assets && response.assets[0]) {
              setAvatarUri(response.assets[0].uri);
              setHasChanges(true);
            }
          });
        },
      },
      {
        text: t('profile.editProfile.chooseFromLibrary'),
        onPress: () => {
          launchImageLibrary({mediaType: 'photo', quality: 0.8}, response => {
            if (response.assets && response.assets[0]) {
              setAvatarUri(response.assets[0].uri);
              setHasChanges(true);
            }
          });
        },
      },
    ]);
  };

  const validateForm = (): boolean => {
    const newErrors = {
      fullName: '',
      email: '',
    };

    if (!isValidName(fullName)) {
      newErrors.fullName = t('profile.editProfile.errors.invalidName');
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = t('profile.editProfile.errors.invalidName');
    }

    setErrors(newErrors);
    return !newErrors.fullName && !newErrors.email;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      // Mock API delay
      await new Promise<void>(resolve => setTimeout(resolve, 1000));

      const updatedProfile: UserProfile = {
        ...userProfile!,
        fullName,
        email,
        dateOfBirth: dateOfBirth.toISOString(),
        gender,
        avatarUri,
      };

      await AsyncStorage.setItem(
        STORAGE_KEYS.USER_INFO,
        JSON.stringify(updatedProfile),
      );

      Alert.alert(t('common.success'), t('profile.editProfile.saveSuccess'), [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch {
      Alert.alert(t('common.error'), t('profile.editProfile.errors.saveFailed'));
    } finally {
      setLoading(false);
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDateOfBirth(selectedDate);
      setHasChanges(true);
    }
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
        <Text style={styles.headerTitle}>{t('profile.editProfile.title')}</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <TouchableOpacity
            style={styles.avatarContainer}
            onPress={handleImagePicker}>
            {avatarUri ? (
              <Image source={{uri: avatarUri}} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarText}>{getInitials(fullName)}</Text>
              </View>
            )}
            <View style={styles.cameraIcon}>
              <Icon name="camera" size={20} color={COLORS.white} />
            </View>
          </TouchableOpacity>
          <Text style={styles.changePhotoText}>{t('profile.editProfile.changeAvatar')}</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Full Name */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>{t('profile.editProfile.fullName')}</Text>
            <TextInput
              style={styles.input}
              value={fullName}
              onChangeText={text => {
                setFullName(text);
                setHasChanges(true);
              }}
              placeholder={t('profile.editProfile.fullNamePlaceholder')}
              placeholderTextColor={COLORS.textDisabled}
            />
            {errors.fullName ? (
              <Text style={styles.errorText}>{errors.fullName}</Text>
            ) : null}
          </View>

          {/* Phone (Read-only) */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>{t('profile.editProfile.phone')}</Text>
            <View style={styles.inputReadOnly}>
              <Text style={styles.inputReadOnlyText}>
                {userProfile?.phone}
              </Text>
              <Icon name="lock-closed" size={16} color={COLORS.textSecondary} />
            </View>
            <Text style={styles.hintText}>
              {t('profile.editProfile.phone')}
            </Text>
          </View>

          {/* Email */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>{t('profile.editProfile.email')}</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={text => {
                setEmail(text);
                setHasChanges(true);
              }}
              placeholder={t('profile.editProfile.emailPlaceholder')}
              placeholderTextColor={COLORS.textDisabled}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {errors.email ? (
              <Text style={styles.errorText}>{errors.email}</Text>
            ) : null}
          </View>

          {/* Date of Birth */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>{t('profile.editProfile.dateOfBirth')}</Text>
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowDatePicker(true)}>
              <Text style={styles.dateText}>
                {dateOfBirth.toLocaleDateString('vi-VN')}
              </Text>
              <Icon name="calendar-outline" size={20} color={COLORS.primary} />
            </TouchableOpacity>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={dateOfBirth}
              mode="date"
              display="default"
              onChange={onDateChange}
              maximumDate={new Date()}
            />
          )}

          {/* Gender */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>{t('profile.editProfile.gender')}</Text>
            <View style={styles.genderContainer}>
              <TouchableOpacity
                style={[
                  styles.genderOption,
                  gender === 'male' && styles.genderOptionSelected,
                ]}
                onPress={() => {
                  setGender('male');
                  setHasChanges(true);
                }}>
                <View
                  style={[
                    styles.radioButton,
                    gender === 'male' && styles.radioButtonSelected,
                  ]}>
                  {gender === 'male' && <View style={styles.radioInner} />}
                </View>
                <Icon
                  name="male"
                  size={18}
                  color={gender === 'male' ? COLORS.primary : COLORS.gray}
                />
                <Text
                  style={[
                    styles.genderText,
                    gender === 'male' && styles.genderTextSelected,
                  ]}>
                  {t('profile.editProfile.male')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.genderOption,
                  gender === 'female' && styles.genderOptionSelected,
                ]}
                onPress={() => {
                  setGender('female');
                  setHasChanges(true);
                }}>
                <View
                  style={[
                    styles.radioButton,
                    gender === 'female' && styles.radioButtonSelected,
                  ]}>
                  {gender === 'female' && <View style={styles.radioInner} />}
                </View>
                <Icon
                  name="female"
                  size={18}
                  color={gender === 'female' ? COLORS.primary : COLORS.gray}
                />
                <Text
                  style={[
                    styles.genderText,
                    gender === 'female' && styles.genderTextSelected,
                  ]}>
                  {t('profile.editProfile.female')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.genderOption,
                  gender === 'other' && styles.genderOptionSelected,
                ]}
                onPress={() => {
                  setGender('other');
                  setHasChanges(true);
                }}>
                <View
                  style={[
                    styles.radioButton,
                    gender === 'other' && styles.radioButtonSelected,
                  ]}>
                  {gender === 'other' && <View style={styles.radioInner} />}
                </View>
                <Icon
                  name="male-female"
                  size={18}
                  color={gender === 'other' ? COLORS.primary : COLORS.gray}
                />
                <Text
                  style={[
                    styles.genderText,
                    gender === 'other' && styles.genderTextSelected,
                  ]}>
                  {t('profile.editProfile.other')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity
          style={[
            styles.saveButton,
            (!hasChanges || loading) && styles.saveButtonDisabled,
          ]}
          onPress={handleSave}
          disabled={!hasChanges || loading}>
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.saveButtonText}>{t('profile.editProfile.saveButton')}</Text>
          )}
        </TouchableOpacity>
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
  avatarSection: {
    alignItems: 'center',
    paddingVertical: DIMENSIONS.spacing.xl,
    backgroundColor: COLORS.white,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: DIMENSIONS.borderRadius.round,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: DIMENSIONS.borderRadius.round,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    width: 40,
    height: 40,
    borderRadius: DIMENSIONS.borderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  changePhotoText: {
    marginTop: DIMENSIONS.spacing.sm,
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '500',
  },
  form: {
    backgroundColor: COLORS.white,
    marginTop: DIMENSIONS.spacing.md,
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingTop: DIMENSIONS.spacing.md,
  },
  inputContainer: {
    marginBottom: DIMENSIONS.spacing.md,
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.xs,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: DIMENSIONS.borderRadius.md,
    paddingHorizontal: DIMENSIONS.spacing.md,
    fontSize: 15,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.white,
  },
  inputReadOnly: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: DIMENSIONS.borderRadius.md,
    paddingHorizontal: DIMENSIONS.spacing.md,
    backgroundColor: COLORS.background,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputReadOnlyText: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
  hintText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  errorText: {
    fontSize: 11,
    color: COLORS.error,
    marginTop: 4,
  },
  dateButton: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: DIMENSIONS.borderRadius.md,
    paddingHorizontal: DIMENSIONS.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
  },
  dateText: {
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  genderContainer: {
    flexDirection: 'row',
    gap: DIMENSIONS.spacing.xs,
  },
  genderOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: DIMENSIONS.spacing.sm,
    paddingHorizontal: DIMENSIONS.spacing.xs,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: DIMENSIONS.borderRadius.md,
    gap: DIMENSIONS.spacing.xs,
  },
  genderOptionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight + '10',
  },
  radioButton: {
    width: 18,
    height: 18,
    borderRadius: DIMENSIONS.borderRadius.round,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    borderColor: COLORS.primary,
  },
  radioInner: {
    width: 9,
    height: 9,
    borderRadius: DIMENSIONS.borderRadius.round,
    backgroundColor: COLORS.primary,
  },
  genderText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  genderTextSelected: {
    color: COLORS.primary,
    fontWeight: '500',
  },
  saveButton: {
    height: 48,
    backgroundColor: COLORS.primary,
    borderRadius: DIMENSIONS.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: DIMENSIONS.spacing.md,
    marginTop: DIMENSIONS.spacing.xl,
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButtonText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
});

export default EditProfileScreen;
