import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTranslation} from 'react-i18next';
import {StackNavigationProp} from '@react-navigation/stack';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {COLORS, DIMENSIONS} from '../../constants';
import {STORAGE_KEYS} from '../../constants/auth';
import {formatPhoneNumber} from '../../utils/auth';
import {RootStackParamList} from '../../navigation/AppNavigator';

type ProfileSetupScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ProfileSetup'
>;

interface Props {
  navigation: ProfileSetupScreenNavigationProp;
}

interface UserInfo {
  fullName: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
}

const ProfileSetupScreen = ({navigation}: Props) => {
  const {t} = useTranslation();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState(new Date(2000, 0, 1));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [gender, setGender] = useState('male');
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUserInfo();
  }, []);

  const loadUserInfo = async () => {
    try {
      const userInfoStr = await AsyncStorage.getItem(STORAGE_KEYS.USER_INFO);
      if (userInfoStr) {
        const userInfo: UserInfo = JSON.parse(userInfoStr);
        setFullName(userInfo.fullName || '');
        setPhone(userInfo.phone || '');
        setGender(userInfo.gender || 'male');
        if (userInfo.dateOfBirth) {
          setDateOfBirth(new Date(userInfo.dateOfBirth));
        }
      }
    } catch (error) {
      console.error('Error loading user info:', error);
    }
  };

  const handleChoosePhoto = () => {
    Alert.alert(
      t('auth.profileSetup.chooseAvatar'),
      t('auth.profileSetup.chooseAvatar'),
      [
        {
          text: t('common.cancel'),
          style: 'cancel',
        },
        {
          text: t('auth.profileSetup.takePhoto'),
          onPress: handleTakePhoto,
        },
        {
          text: t('auth.profileSetup.chooseFromLibrary'),
          onPress: handleChooseFromLibrary,
        },
      ],
      {cancelable: true},
    );
  };

  const handleTakePhoto = () => {
    launchCamera(
      {
        mediaType: 'photo',
        cameraType: 'front',
        quality: 0.7,
        maxWidth: 800,
        maxHeight: 800,
      },
      response => {
        if (response.didCancel) {
          console.log('User cancelled camera');
        } else if (response.errorCode) {
          console.log('Camera Error: ', response.errorMessage);
          Alert.alert(t('common.error'), t('auth.profileSetup.errors.cameraError'));
        } else if (response.assets && response.assets[0]) {
          setAvatarUri(response.assets[0].uri || null);
        }
      },
    );
  };

  const handleChooseFromLibrary = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 0.7,
        maxWidth: 800,
        maxHeight: 800,
      },
      response => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          console.log('ImagePicker Error: ', response.errorMessage);
          Alert.alert(t('common.error'), t('auth.profileSetup.errors.libraryError'));
        } else if (response.assets && response.assets[0]) {
          setAvatarUri(response.assets[0].uri || null);
        }
      },
    );
  };

  const handleSkip = () => {
    navigation.replace('Home');
  };

  const handleComplete = async () => {
    if (!fullName.trim()) {
      Alert.alert(t('common.error'), t('auth.profileSetup.errors.invalidName'));
      return;
    }

    setLoading(true);
    try {
      // Mock API call - Upload avatar and update profile
      console.log('Updating profile:', {
        fullName,
        phone,
        dateOfBirth: dateOfBirth.toISOString().split('T')[0],
        gender,
        avatar: avatarUri,
      });

      // Update user info in AsyncStorage
      const updatedUser = {
        fullName,
        phone,
        dateOfBirth: dateOfBirth.toISOString().split('T')[0],
        gender,
        avatarUri,
        isProfileComplete: true,
      };

      await AsyncStorage.setItem(STORAGE_KEYS.USER_INFO, JSON.stringify(updatedUser));

      // Navigate to Home
      navigation.replace('Home');
    } catch (error) {
      console.error('Profile update error:', error);
      Alert.alert(t('common.error'), t('auth.profileSetup.errors.invalidName'));
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (_event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDateOfBirth(selectedDate);
    }
  };

  const formatDate = (date: Date): string => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const getInitials = (name: string): string => {
    const names = name.trim().split(' ');
    if (names.length === 0) return 'A';
    if (names.length === 1) return names[0].charAt(0).toUpperCase();
    return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <ScrollView contentContainerStyle={styles.scrollView}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>{t('auth.profileSetup.title')}</Text>
            <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
              <Text style={styles.skipText}>{t('auth.profileSetup.skip')}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.avatarSection}>
            <TouchableOpacity
              style={styles.avatarContainer}
              onPress={handleChoosePhoto}>
              {avatarUri ? (
                <Image source={{uri: avatarUri}} style={styles.avatar} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarInitials}>
                    {getInitials(fullName)}
                  </Text>
                </View>
              )}
              <View style={styles.cameraIcon}>
                <Icon name="camera" size={20} color={COLORS.white} />
              </View>
            </TouchableOpacity>
            <Text style={styles.avatarText}>{t('auth.profileSetup.uploadAvatar')}</Text>
          </View>

          <View style={styles.form}>
            {/* Full Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>{t('auth.profileSetup.fullName')}</Text>
              <View style={styles.inputWrapper}>
                <Icon name="person-outline" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder={t('auth.profileSetup.fullNamePlaceholder')}
                  placeholderTextColor={COLORS.textDisabled}
                  value={fullName}
                  onChangeText={setFullName}
                />
              </View>
            </View>

            {/* Phone (Read-only) */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>{t('auth.profileSetup.phone')}</Text>
              <View style={styles.inputWrapper}>
                <Icon name="call-outline" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
                <View style={[styles.input, styles.inputReadonly]}>
                  <Text style={styles.inputReadonlyText}>
                    {formatPhoneNumber(phone)}
                  </Text>
                  <Icon
                    name="lock-closed"
                    size={16}
                    color={COLORS.textDisabled}
                    style={styles.lockIcon}
                  />
                </View>
              </View>
            </View>

            {/* Date of Birth */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>{t('auth.profileSetup.dateOfBirth')}</Text>
              <TouchableOpacity
                style={styles.inputWrapper}
                onPress={() => setShowDatePicker(true)}>
                <Icon name="calendar-outline" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
                <View style={styles.input}>
                  <Text style={styles.dateText}>{formatDate(dateOfBirth)}</Text>
                </View>
              </TouchableOpacity>
            </View>

            {showDatePicker && (
              <DateTimePicker
                value={dateOfBirth}
                mode="date"
                display="default"
                onChange={handleDateChange}
                maximumDate={new Date()}
              />
            )}

            {/* Gender */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>{t('auth.profileSetup.gender')}</Text>
              <View style={styles.genderContainer}>
                <TouchableOpacity
                  style={styles.genderOption}
                  onPress={() => setGender('male')}>
                  <View style={[styles.radioButton, gender === 'male' && styles.radioButtonSelected]}>
                    {gender === 'male' && (
                      <View style={styles.radioButtonInner} />
                    )}
                  </View>
                  <Icon name="male" size={20} color={gender === 'male' ? COLORS.primary : COLORS.textSecondary} style={styles.genderIcon} />
                  <Text style={[styles.genderText, gender === 'male' && styles.genderTextSelected]}>{t('common.male')}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.genderOption}
                  onPress={() => setGender('female')}>
                  <View style={[styles.radioButton, gender === 'female' && styles.radioButtonSelected]}>
                    {gender === 'female' && (
                      <View style={styles.radioButtonInner} />
                    )}
                  </View>
                  <Icon name="female" size={20} color={gender === 'female' ? COLORS.primary : COLORS.textSecondary} style={styles.genderIcon} />
                  <Text style={[styles.genderText, gender === 'female' && styles.genderTextSelected]}>{t('common.female')}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.genderOption}
                  onPress={() => setGender('other')}>
                  <View style={[styles.radioButton, gender === 'other' && styles.radioButtonSelected]}>
                    {gender === 'other' && (
                      <View style={styles.radioButtonInner} />
                    )}
                  </View>
                  <Icon name="male-female" size={20} color={gender === 'other' ? COLORS.primary : COLORS.textSecondary} style={styles.genderIcon} />
                  <Text style={[styles.genderText, gender === 'other' && styles.genderTextSelected]}>{t('common.other')}</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Complete Button */}
            <TouchableOpacity
              style={[styles.completeButton, loading && styles.buttonDisabled]}
              onPress={handleComplete}
              disabled={loading}>
              <Text style={styles.completeButtonText}>
                {loading ? t('common.loading') : t('auth.profileSetup.saveButton')}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flexGrow: 1,
  },
  header: {
    marginTop: DIMENSIONS.spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingVertical: DIMENSIONS.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  skipButton: {
    paddingVertical: DIMENSIONS.spacing.xs,
    paddingHorizontal: DIMENSIONS.spacing.sm,
  },
  skipText: {
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: '600',
  },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: DIMENSIONS.spacing.xl * 2,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: DIMENSIONS.spacing.md,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitials: {
    fontSize: 40,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  avatarText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  form: {
    flex: 1,
    paddingHorizontal: DIMENSIONS.spacing.xl,
    paddingBottom: DIMENSIONS.spacing.xl,
  },
  inputContainer: {
    marginBottom: DIMENSIONS.spacing.lg,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  inputIcon: {
    position: 'absolute',
    left: DIMENSIONS.spacing.md,
    zIndex: 1,
  },
  input: {
    flex: 1,
    height: DIMENSIONS.buttonHeight.lg,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: DIMENSIONS.borderRadius.lg,
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingLeft: 44,
    fontSize: 16,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.white,
  },
  inputReadonly: {
    backgroundColor: COLORS.background,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputReadonlyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  lockIcon: {
    marginRight: DIMENSIONS.spacing.sm,
  },
  dateText: {
    fontSize: 16,
    color: COLORS.textPrimary,
    paddingVertical: 12,
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: DIMENSIONS.spacing.sm,
  },
  genderOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: DIMENSIONS.spacing.md,
    paddingHorizontal: DIMENSIONS.spacing.sm,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: DIMENSIONS.borderRadius.lg,
    backgroundColor: COLORS.white,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: DIMENSIONS.spacing.xs,
  },
  radioButtonSelected: {
    borderColor: COLORS.primary,
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  genderIcon: {
    marginRight: DIMENSIONS.spacing.xs,
  },
  genderText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  genderTextSelected: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  pickerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: DIMENSIONS.borderRadius.lg,
    backgroundColor: COLORS.white,
    position: 'relative',
  },
  pickerWrapperAndroid: {
    height: DIMENSIONS.buttonHeight.lg,
    justifyContent: 'center',
  },
  picker: {
    flex: 1,
    marginLeft: 32,
    color: COLORS.textPrimary,
  },
  completeButton: {
    backgroundColor: COLORS.primary,
    height: DIMENSIONS.buttonHeight.lg,
    borderRadius: DIMENSIONS.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
    marginTop: DIMENSIONS.spacing.md,
  },
  buttonDisabled: {
    backgroundColor: COLORS.lightGray,
  },
  completeButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ProfileSetupScreen;
