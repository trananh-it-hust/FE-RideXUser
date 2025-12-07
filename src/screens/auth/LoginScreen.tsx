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
  Image,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {StackNavigationProp} from '@react-navigation/stack';
import {useTranslation} from 'react-i18next';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {COLORS, DIMENSIONS} from '../../constants';
import {STORAGE_KEYS} from '../../constants/auth';
import {formatPhoneNumber, isValidPhone, isValidPasswordStrength} from '../../utils/auth';
import {RootStackParamList} from '../../navigation/AppNavigator';

type LoginScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Login'
>;

interface Props {
  navigation: LoginScreenNavigationProp;
}

const LoginScreen = ({navigation}: Props) => {
  const {t} = useTranslation();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({phone: '', password: ''});
  const [loading, setLoading] = useState(false);

  const handlePhoneChange = (text: string) => {
    // Remove non-digit characters
    const cleaned = text.replace(/\D/g, '');
    setPhone(cleaned);
  };

  const handleLogin = async () => {
    let valid = true;
    const newErrors = {phone: '', password: ''};

    if (!isValidPhone(phone)) {
      newErrors.phone = t('auth.login.errors.invalidPhone');
      valid = false;
    }

    if (!isValidPasswordStrength(password)) {
      newErrors.password = t('auth.login.errors.invalidPassword');
      valid = false;
    }

    setErrors(newErrors);

    if (valid) {
      setLoading(true);
      try {
        // Mock API call - Replace with actual API
        console.log('Login with:', formatPhoneNumber(phone), password);
        
        // Simulate API delay
        await new Promise<void>(resolve => setTimeout(resolve, 1000));

        // Mock response - Save token and user info
        const mockToken = 'mock_jwt_token_' + Date.now();
        const mockUser = {
          id: Date.now().toString(),
          phone: formatPhoneNumber(phone),
          fullName: 'Người dùng RideX',
          isProfileComplete: true, // Change to false to test ProfileSetup flow
        };

        await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, mockToken);
        await AsyncStorage.setItem(STORAGE_KEYS.USER_INFO, JSON.stringify(mockUser));

        // Navigate based on profile completion status
        if (mockUser.isProfileComplete) {
          navigation.replace('Home');
        } else {
          navigation.replace('ProfileSetup');
        }
      } catch (error) {
        console.error('Login error:', error);
        setErrors({
          phone: '',
          password: t('auth.login.errors.loginFailed'),
        });
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <ScrollView contentContainerStyle={styles.scrollView}>
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Image
                source={require('../../assets/LOGO-RIDEX.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
          </View>

          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>{t('auth.login.phone')}</Text>
              <View style={styles.inputWrapper}>
                <Icon name="call-outline" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, errors.phone ? styles.inputError : null]}
                  placeholder={t('auth.login.phonePlaceholder')}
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

            <View style={styles.inputContainer}>
              <Text style={styles.label}>{t('auth.login.password')}</Text>
              <View style={styles.inputWrapper}>
                <Icon name="lock-closed-outline" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, errors.password ? styles.inputError : null]}
                  placeholder={t('auth.login.passwordPlaceholder')}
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

            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>{t('auth.login.forgotPassword')}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.loginButton, loading && styles.buttonDisabled]}
              onPress={handleLogin}
              disabled={loading}>
              <Text style={styles.loginButtonText}>
                {loading ? t('auth.login.loggingIn') : t('auth.login.loginButton')}
              </Text>
            </TouchableOpacity>

            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>{t('auth.login.noAccount')}</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.signupLink}>{t('auth.login.signupLink')}</Text>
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
    backgroundColor: COLORS.primary,
    padding: DIMENSIONS.spacing.xl,
    paddingTop: DIMENSIONS.spacing.xl * 2,
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.md,
  },
  logo: {
    width: 180,
    height: 60,
    tintColor: COLORS.white,
  },
  form: {
    flex: 1,
    padding: DIMENSIONS.spacing.xl,
    paddingTop: DIMENSIONS.spacing.xl * 2,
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
  inputError: {
    borderColor: COLORS.error,
    borderWidth: 1.5,
  },
  eyeIcon: {
    position: 'absolute',
    right: DIMENSIONS.spacing.md,
    padding: DIMENSIONS.spacing.xs,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 12,
    marginTop: DIMENSIONS.spacing.xs,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: DIMENSIONS.spacing.xl,
  },
  forgotPasswordText: {
    color: COLORS.primary,
    fontSize: 14,
  },
  loginButton: {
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
  },
  buttonDisabled: {
    backgroundColor: COLORS.lightGray,
  },
  loginButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: DIMENSIONS.spacing.xl,
  },
  signupText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  signupLink: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default LoginScreen;
