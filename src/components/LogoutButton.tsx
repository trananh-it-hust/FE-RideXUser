import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {COLORS, DIMENSIONS} from '../constants';

interface LogoutButtonProps {
  onPress: () => void;
  loading?: boolean;
}

const LogoutButton: React.FC<LogoutButtonProps> = ({onPress, loading}) => {
  return (
    <TouchableOpacity
      style={[styles.button, loading && styles.buttonDisabled]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={loading}>
      {loading ? (
        <ActivityIndicator color={COLORS.white} />
      ) : (
        <>
          <Icon name="exit-outline" size={24} color={COLORS.white} />
          <Text style={styles.buttonText}>ĐĂNG XUẤT</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.error,
    height: 56,
    borderRadius: DIMENSIONS.borderRadius.lg,
    marginHorizontal: DIMENSIONS.spacing.md,
    marginTop: DIMENSIONS.spacing.xl,
    marginBottom: DIMENSIONS.spacing.md,
    shadowColor: COLORS.error,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    gap: DIMENSIONS.spacing.sm,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
});

export default LogoutButton;
