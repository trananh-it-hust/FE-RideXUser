import React, {useState} from 'react';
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
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {StackNavigationProp} from '@react-navigation/stack';
import DateTimePicker from '@react-native-community/datetimepicker';
import {useTranslation} from 'react-i18next';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {COLORS, DIMENSIONS} from '../../constants';
import {STORAGE_KEYS, MIN_AGE} from '../../constants/auth';
import {
  formatPhoneNumber,
  isValidPhone,
  isValidPasswordStrength,
  doPasswordsMatch,
  calculateAge,
  isValidName,
} from '../../utils/auth';
import {RootStackParamList} from '../../navigation/AppNavigator';

type RegisterScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Register'
>;

interface Props {
  navigation: RegisterScreenNavigationProp;
}

const RegisterScreen = ({navigation}: Props) => {
  const {t} = useTranslation();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState(new Date(2000, 0, 1));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [gender, setGender] = useState('male');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [errors, setErrors] = useState({
    fullName: '',
    phone: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    terms: '',
  });

  const handlePhoneChange = (text: string) => {
    // Remove non-digit characters
    const cleaned = text.replace(/\D/g, '');
    setPhone(cleaned);
  };

  const validateForm = (): boolean => {
    const newErrors = {
      fullName: '',
      phone: '',
      password: '',
      confirmPassword: '',
      dateOfBirth: '',
      terms: '',
    };
    let isValid = true;

    if (!isValidName(fullName)) {
      newErrors.fullName = t('auth.register.errors.invalidName');
      isValid = false;
    }

    if (!isValidPhone(phone)) {
      newErrors.phone = t('auth.register.errors.invalidPhone');
      isValid = false;
    }

    if (!isValidPasswordStrength(password)) {
      newErrors.password = t('auth.register.errors.invalidPassword');
      isValid = false;
    }

    if (!doPasswordsMatch(password, confirmPassword)) {
      newErrors.confirmPassword = t('auth.register.errors.passwordMismatch');
      isValid = false;
    }

    const age = calculateAge(dateOfBirth);
    if (age < MIN_AGE) {
      newErrors.dateOfBirth = t('auth.register.errors.ageRestriction', {age: MIN_AGE});
      isValid = false;
    }

    if (!agreedToTerms) {
      newErrors.terms = t('auth.register.errors.agreeTermsRequired');
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleRegister = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      // Mock API call - Replace with actual API
      console.log('Registering user:', {
        fullName,
        phone: formatPhoneNumber(phone),
        dateOfBirth: dateOfBirth.toISOString().split('T')[0],
        gender,
      });

      // Mock response - Save token and user info
      const mockToken = 'mock_jwt_token_' + Date.now();
      const mockUser = {
        id: Date.now().toString(),
        fullName,
        phone: formatPhoneNumber(phone),
        dateOfBirth: dateOfBirth.toISOString().split('T')[0],
        gender,
        isProfileComplete: false, // Avatar not uploaded yet
      };

      await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, mockToken);
      await AsyncStorage.setItem(STORAGE_KEYS.USER_INFO, JSON.stringify(mockUser));

      // Navigate to Profile Setup
      navigation.replace('ProfileSetup');
    } catch (error) {
      console.error('Registration error:', error);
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

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <ScrollView contentContainerStyle={styles.scrollView}>
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}>
              <Icon name="arrow-back" size={24} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>{t('auth.register.title')}</Text>
            <View style={styles.headerSpacer} />
          </View>

          <View style={styles.form}>
            {/* Full Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>{t('auth.register.fullName')}</Text>
              <View style={styles.inputWrapper}>
                <Icon name="person-outline" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, errors.fullName ? styles.inputError : null]}
                  placeholder={t('auth.register.fullNamePlaceholder')}
                  placeholderTextColor={COLORS.textDisabled}
                  value={fullName}
                  onChangeText={setFullName}
                />
              </View>
              {errors.fullName ? (
                <Text style={styles.errorText}>{errors.fullName}</Text>
              ) : null}
            </View>

            {/* Phone */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>{t('auth.register.phone')}</Text>
              <View style={styles.inputWrapper}>
                <Icon name="call-outline" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, errors.phone ? styles.inputError : null]}
                  placeholder={t('auth.register.phonePlaceholder')}
                  placeholderTextColor={COLORS.textDisabled}
                  value={phone}
                  onChangeText={handlePhoneChange}
                  keyboardType="phone-pad"
                  maxLength={10}
                />
              </View>
              {errors.phone ? (
                <Text style={styles.errorText}>{errors.phone}</Text>
              ) : null}
            </View>

            {/* Password */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>{t('auth.register.password')}</Text>
              <View style={styles.inputWrapper}>
                <Icon name="lock-closed-outline" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, errors.password ? styles.inputError : null]}
                  placeholder={t('auth.register.passwordPlaceholder')}
                  placeholderTextColor={COLORS.textDisabled}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setShowPassword(!showPassword)}>
                  <Icon
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color={COLORS.textSecondary}
                  />
                </TouchableOpacity>
              </View>
              {errors.password ? (
                <Text style={styles.errorText}>{errors.password}</Text>
              ) : null}
            </View>

            {/* Confirm Password */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>{t('auth.register.confirmPassword')}</Text>
              <View style={styles.inputWrapper}>
                <Icon name="lock-closed-outline" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, errors.confirmPassword ? styles.inputError : null]}
                  placeholder={t('auth.register.confirmPasswordPlaceholder')}
                  placeholderTextColor={COLORS.textDisabled}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <Icon
                    name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color={COLORS.textSecondary}
                  />
                </TouchableOpacity>
              </View>
              {errors.confirmPassword ? (
                <Text style={styles.errorText}>{errors.confirmPassword}</Text>
              ) : null}
            </View>

            {/* Date of Birth */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>{t('auth.register.dateOfBirth')}</Text>
              <TouchableOpacity
                style={styles.inputWrapper}
                onPress={() => setShowDatePicker(true)}>
                <Icon name="calendar-outline" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
                <View style={[styles.input, errors.dateOfBirth ? styles.inputError : null]}>
                  <Text style={styles.dateText}>{formatDate(dateOfBirth)}</Text>
                </View>
              </TouchableOpacity>
              {errors.dateOfBirth ? (
                <Text style={styles.errorText}>{errors.dateOfBirth}</Text>
              ) : null}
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
              <Text style={styles.label}>{t('auth.register.gender')}</Text>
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
                  <Text style={[styles.genderText, gender === 'male' && styles.genderTextSelected]}>{t('auth.register.male')}</Text>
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
                  <Text style={[styles.genderText, gender === 'female' && styles.genderTextSelected]}>{t('auth.register.female')}</Text>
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
                  <Text style={[styles.genderText, gender === 'other' && styles.genderTextSelected]}>{t('auth.register.other')}</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Terms Checkbox */}
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => setAgreedToTerms(!agreedToTerms)}>
              <View style={[styles.checkbox, agreedToTerms && styles.checkboxChecked]}>
                {agreedToTerms && (
                  <Icon name="checkmark" size={16} color={COLORS.white} />
                )}
              </View>
              <Text style={styles.checkboxLabel}>
                {t('auth.register.agreeTerms')}
                <Text style={styles.linkText}>{t('auth.register.terms')}</Text>
                {t('auth.register.and')}
                <Text style={styles.linkText}>{t('auth.register.policy')}</Text>
              </Text>
            </TouchableOpacity>
            {errors.terms ? (
              <Text style={styles.errorText}>{errors.terms}</Text>
            ) : null}

            {/* Register Button */}
            <TouchableOpacity
              style={[styles.registerButton, !agreedToTerms && styles.buttonDisabled]}
              onPress={handleRegister}
              disabled={!agreedToTerms}>
              <Text style={styles.registerButtonText}>{t('auth.register.registerButton')}</Text>
            </TouchableOpacity>

            {/* Login Link */}
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>{t('auth.register.haveAccount')}</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.loginLink}>{t('auth.register.loginLink')}</Text>
              </TouchableOpacity>
            </View>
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
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  headerSpacer: {
    width: 40,
  },
  form: {
    flex: 1,
    padding: DIMENSIONS.spacing.md,
    paddingTop: DIMENSIONS.spacing.lg,
  },
  inputContainer: {
    marginBottom: DIMENSIONS.spacing.md,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.xs,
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
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: DIMENSIONS.borderRadius.lg,
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingLeft: 44,
    fontSize: 15,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.white,
  },
  inputError: {
    borderColor: COLORS.error,
    borderWidth: 1.5,
  },
  eyeIcon: {
    position: 'absolute',
    right: DIMENSIONS.spacing.md,
    padding: DIMENSIONS.spacing.xs,
  },
  dateText: {
    fontSize: 15,
    color: COLORS.textPrimary,
    paddingVertical: 10,
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
    borderRadius: DIMENSIONS.borderRadius.lg,
    backgroundColor: COLORS.white,
  },
  radioButton: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  radioButtonSelected: {
    borderColor: COLORS.primary,
  },
  radioButtonInner: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: COLORS.primary,
  },
  genderIcon: {
    marginRight: 4,
  },
  genderText: {
    fontSize: 13,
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
  errorText: {
    color: COLORS.error,
    fontSize: 11,
    marginTop: 4,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.md,
    marginTop: DIMENSIONS.spacing.xs,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
    borderRadius: 4,
    marginRight: DIMENSIONS.spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  linkText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  registerButton: {
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: DIMENSIONS.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonDisabled: {
    backgroundColor: COLORS.lightGray,
  },
  registerButtonText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: 'bold',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: DIMENSIONS.spacing.md,
  },
  loginText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  loginLink: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: 'bold',
  },
});

export default RegisterScreen;
