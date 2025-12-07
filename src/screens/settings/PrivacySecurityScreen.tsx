import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  StatusBar,
  Modal,
  ActivityIndicator,
  Linking,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTranslation} from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons';
import {StackNavigationProp} from '@react-navigation/stack';
import {
  COLORS,
  DIMENSIONS,
  DELETE_ACCOUNT_CONFIRMATION,
} from '../../constants';
import {isValidPhone, formatPhoneNumber} from '../../utils/auth';
import type {RootStackParamList} from '../../navigation/AppNavigator';

type PrivacySecurityScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'PrivacySecurity'
>;

interface Props {
  navigation: PrivacySecurityScreenNavigationProp;
}

const PrivacySecurityScreen: React.FC<Props> = ({navigation}) => {
  const {t} = useTranslation();
  const [changePhoneModal, setChangePhoneModal] = useState(false);
  const [changePasswordModal, setChangePasswordModal] = useState(false);
  const [deleteAccountModal, setDeleteAccountModal] = useState(false);

  // Change Phone State
  const [newPhone, setNewPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');

  // Change Password State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordErrors, setPasswordErrors] = useState({
    current: '',
    new: '',
    confirm: '',
  });

  // Delete Account State
  const [confirmationText, setConfirmationText] = useState('');

  const [loading, setLoading] = useState(false);

  const handleChangePhone = async () => {
    setPhoneError('');

    if (!newPhone) {
      setPhoneError(t('settings.privacy.errors.invalidPhone'));
      return;
    }

    const formattedPhone = formatPhoneNumber(newPhone);
    if (!isValidPhone(formattedPhone)) {
      setPhoneError(t('settings.privacy.errors.invalidPhone'));
      return;
    }

    setLoading(true);
    try {
      // Mock API delay
      await new Promise<void>(resolve => setTimeout(resolve, 1500));

      Alert.alert(
        t('settings.privacy.sendOtp'),
        t('settings.privacy.otpSent'),
        [
          {
            text: 'OK',
            onPress: () => {
              setChangePhoneModal(false);
              setNewPhone('');
            },
          },
        ],
      );
    } catch {
      Alert.alert(t('common.error'), t('settings.privacy.errors.saveFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    const errors = {
      current: '',
      new: '',
      confirm: '',
    };

    if (!currentPassword) {
      errors.current = t('settings.privacy.errors.invalidPassword');
    }

    if (!newPassword) {
      errors.new = t('settings.privacy.errors.invalidPassword');
    } else if (newPassword.length < 8) {
      errors.new = t('settings.privacy.errors.invalidPassword');
    }

    if (!confirmPassword) {
      errors.confirm = t('settings.privacy.errors.passwordMismatch');
    } else if (newPassword !== confirmPassword) {
      errors.confirm = t('settings.privacy.errors.passwordMismatch');
    }

    setPasswordErrors(errors);

    if (errors.current || errors.new || errors.confirm) {
      return;
    }

    setLoading(true);
    try {
      // Mock API delay
      await new Promise<void>(resolve => setTimeout(resolve, 1500));

      Alert.alert(t('common.success'), t('settings.privacy.saveSuccess'), [
        {
          text: 'OK',
          onPress: () => {
            setChangePasswordModal(false);
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
          },
        }],
      );
    } catch {
      Alert.alert(t('common.error'), t('settings.privacy.errors.saveFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (confirmationText !== DELETE_ACCOUNT_CONFIRMATION) {
      Alert.alert(t('common.error'), t('settings.privacy.errors.confirmTextMismatch'));
      return;
    }

    setLoading(true);
    try {
      // Mock API delay
      await new Promise<void>(resolve => setTimeout(resolve, 2000));

      // Clear all data
      await AsyncStorage.clear();

      Alert.alert(
        t('settings.privacy.deleteSuccess'),
        t('settings.privacy.deleteAccountWarning'),
        [
          {
            text: 'OK',
            onPress: () => {
              navigation.reset({
                index: 0,
                routes: [{name: 'Login'}],
              });
            },
          },
        ],
      );
    } catch {
      Alert.alert(t('common.error'), t('settings.privacy.errors.deleteFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAppSettings = () => {
    Linking.openSettings();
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
        <Text style={styles.headerTitle}>{t('settings.privacy.title')}</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.menuContainer}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => setChangePhoneModal(true)}>
            <View style={styles.iconContainer}>
              <Icon name="phone-portrait-outline" size={24} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>{t('settings.privacy.changePhone')}</Text>
            <Icon name="chevron-forward" size={20} color={COLORS.gray} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => setChangePasswordModal(true)}>
            <View style={styles.iconContainer}>
              <Icon name="lock-closed-outline" size={24} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>{t('settings.privacy.changePassword')}</Text>
            <Icon name="chevron-forward" size={20} color={COLORS.gray} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={handleOpenAppSettings}>
            <View style={styles.iconContainer}>
              <Icon name="notifications-outline" size={24} color={COLORS.primary} />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuText}>{t('settings.privacy.appPermissions')}</Text>
              <Text style={styles.menuSubtext}>
                Camera, Vị trí, Thông báo, Bộ nhớ
              </Text>
            </View>
            <Icon name="chevron-forward" size={20} color={COLORS.gray} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, styles.dangerItem]}
            onPress={() => setDeleteAccountModal(true)}>
            <View style={[styles.iconContainer, styles.dangerIconContainer]}>
              <Icon name="warning-outline" size={24} color={COLORS.error} />
            </View>
            <View style={styles.menuContent}>
              <Text style={[styles.menuText, styles.dangerText]}>
                {t('settings.privacy.deleteAccount')}
              </Text>
              <Text style={styles.menuSubtext}>{t('settings.privacy.deleteAccountWarning')}</Text>
            </View>
            <Icon name="chevron-forward" size={20} color={COLORS.error} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Change Phone Modal */}
      <Modal
        visible={changePhoneModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setChangePhoneModal(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t('settings.privacy.changePhoneTitle')}</Text>
              <TouchableOpacity onPress={() => setChangePhoneModal(false)}>
                <Icon name="close" size={24} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>{t('settings.privacy.newPhone')}</Text>
              <TextInput
                style={styles.input}
                value={newPhone}
                onChangeText={setNewPhone}
                placeholder={t('settings.privacy.newPhonePlaceholder')}
                placeholderTextColor={COLORS.textDisabled}
                keyboardType="phone-pad"
              />
              {phoneError ? (
                <Text style={styles.errorText}>{phoneError}</Text>
              ) : null}
            </View>

            <View style={styles.warningBox}>
              <Icon name="information-circle-outline" size={20} color={COLORS.warning} />
              <Text style={styles.warningText}>
                {t('settings.privacy.otpSent')}
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.modalButton, loading && styles.modalButtonDisabled]}
              onPress={handleChangePhone}
              disabled={loading}>
              {loading ? (
                <ActivityIndicator color={COLORS.white} />
              ) : (
                <Text style={styles.modalButtonText}>{t('settings.privacy.sendOtp')}</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Change Password Modal */}
      <Modal
        visible={changePasswordModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setChangePasswordModal(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t('settings.privacy.changePasswordTitle')}</Text>
              <TouchableOpacity onPress={() => setChangePasswordModal(false)}>
                <Icon name="close" size={24} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>{t('settings.privacy.currentPassword')}</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  value={currentPassword}
                  onChangeText={setCurrentPassword}
                  placeholder={t('settings.privacy.currentPassword')}
                  placeholderTextColor={COLORS.textDisabled}
                  secureTextEntry={!showCurrentPassword}
                />
                <TouchableOpacity
                  onPress={() => setShowCurrentPassword(!showCurrentPassword)}>
                  <Icon
                    name={showCurrentPassword ? 'eye-off' : 'eye'}
                    size={20}
                    color={COLORS.gray}
                  />
                </TouchableOpacity>
              </View>
              {passwordErrors.current ? (
                <Text style={styles.errorText}>{passwordErrors.current}</Text>
              ) : null}
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>{t('settings.privacy.newPassword')}</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  value={newPassword}
                  onChangeText={setNewPassword}
                  placeholder={t('settings.privacy.newPassword')}
                  placeholderTextColor={COLORS.textDisabled}
                  secureTextEntry={!showNewPassword}
                />
                <TouchableOpacity
                  onPress={() => setShowNewPassword(!showNewPassword)}>
                  <Icon
                    name={showNewPassword ? 'eye-off' : 'eye'}
                    size={20}
                    color={COLORS.gray}
                  />
                </TouchableOpacity>
              </View>
              {passwordErrors.new ? (
                <Text style={styles.errorText}>{passwordErrors.new}</Text>
              ) : null}
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>{t('settings.privacy.confirmPassword')}</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder={t('settings.privacy.confirmPassword')}
                  placeholderTextColor={COLORS.textDisabled}
                  secureTextEntry={!showConfirmPassword}
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <Icon
                    name={showConfirmPassword ? 'eye-off' : 'eye'}
                    size={20}
                    color={COLORS.gray}
                  />
                </TouchableOpacity>
              </View>
              {passwordErrors.confirm ? (
                <Text style={styles.errorText}>{passwordErrors.confirm}</Text>
              ) : null}
            </View>

            <TouchableOpacity
              style={[styles.modalButton, loading && styles.modalButtonDisabled]}
              onPress={handleChangePassword}
              disabled={loading}>
              {loading ? (
                <ActivityIndicator color={COLORS.white} />
              ) : (
                <Text style={styles.modalButtonText}>{t('settings.privacy.changePassword')}</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Delete Account Modal */}
      <Modal
        visible={deleteAccountModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setDeleteAccountModal(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.dangerHeader}>
                <Icon name="warning" size={24} color={COLORS.error} />
                <Text style={[styles.modalTitle, styles.dangerText]}>
                  {t('settings.privacy.deleteAccount')}
                </Text>
              </View>
              <TouchableOpacity onPress={() => setDeleteAccountModal(false)}>
                <Icon name="close" size={24} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>

            <View style={styles.dangerBox}>
              <Text style={styles.dangerTitle}>{t('settings.privacy.deleteAccountWarning')}</Text>
              <Text style={styles.dangerDescription}>
                {t('settings.privacy.deleteAccountDesc')}
              </Text>
              <View style={styles.listContainer}>
                <Text style={styles.listItem}>• Thông tin cá nhân</Text>
                <Text style={styles.listItem}>• Lịch sử chuyến đi</Text>
                <Text style={styles.listItem}>• Phương thức thanh toán</Text>
                <Text style={styles.listItem}>• Ưu đãi và điểm thưởng</Text>
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>
                {t('settings.privacy.deleteAccountDesc')}
              </Text>
              <TextInput
                style={styles.input}
                value={confirmationText}
                onChangeText={setConfirmationText}
                placeholder={t('settings.privacy.deleteAccountPlaceholder')}
                placeholderTextColor={COLORS.textDisabled}
              />
            </View>

            <TouchableOpacity
              style={[
                styles.modalButton,
                styles.dangerButton,
                (confirmationText !== DELETE_ACCOUNT_CONFIRMATION || loading) &&
                  styles.modalButtonDisabled,
              ]}
              onPress={handleDeleteAccount}
              disabled={confirmationText !== DELETE_ACCOUNT_CONFIRMATION || loading}>
              {loading ? (
                <ActivityIndicator color={COLORS.white} />
              ) : (
                <Text style={styles.modalButtonText}>{t('settings.privacy.deleteAccount')}</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  menuContainer: {
    backgroundColor: COLORS.white,
    marginTop: DIMENSIONS.spacing.md,
  },
  menuItem: {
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
  menuContent: {
    flex: 1,
  },
  menuText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  menuSubtext: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  dangerItem: {
    backgroundColor: COLORS.error + '05',
  },
  dangerIconContainer: {
    backgroundColor: COLORS.error + '20',
  },
  dangerText: {
    color: COLORS.error,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: DIMENSIONS.borderRadius.xl,
    borderTopRightRadius: DIMENSIONS.borderRadius.xl,
    padding: DIMENSIONS.spacing.md,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.md,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  dangerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: DIMENSIONS.spacing.xs,
  },
  formGroup: {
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
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: DIMENSIONS.borderRadius.md,
    paddingHorizontal: DIMENSIONS.spacing.md,
    backgroundColor: COLORS.white,
  },
  passwordInput: {
    flex: 1,
    height: 48,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  errorText: {
    fontSize: 11,
    color: COLORS.error,
    marginTop: 4,
  },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.warning + '10',
    padding: DIMENSIONS.spacing.md,
    borderRadius: DIMENSIONS.borderRadius.md,
    marginBottom: DIMENSIONS.spacing.md,
    gap: DIMENSIONS.spacing.sm,
  },
  warningText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.warning,
    lineHeight: 18,
  },
  dangerBox: {
    backgroundColor: COLORS.error + '10',
    padding: DIMENSIONS.spacing.md,
    borderRadius: DIMENSIONS.borderRadius.md,
    marginBottom: DIMENSIONS.spacing.md,
  },
  dangerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.error,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  dangerDescription: {
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.sm,
    lineHeight: 20,
  },
  listContainer: {
    marginTop: DIMENSIONS.spacing.xs,
  },
  listItem: {
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  modalButton: {
    height: 48,
    backgroundColor: COLORS.primary,
    borderRadius: DIMENSIONS.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: DIMENSIONS.spacing.sm,
  },
  dangerButton: {
    backgroundColor: COLORS.error,
  },
  modalButtonDisabled: {
    opacity: 0.5,
  },
  modalButtonText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
});

export default PrivacySecurityScreen;
