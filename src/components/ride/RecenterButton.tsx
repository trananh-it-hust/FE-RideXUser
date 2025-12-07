// Recenter Button Component
import React from 'react';
import {TouchableOpacity, StyleSheet, Animated} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {COLORS, DIMENSIONS} from '../../constants';

interface RecenterButtonProps {
  onPress: () => void;
  isTracking?: boolean;
}

const RecenterButton: React.FC<RecenterButtonProps> = ({
  onPress,
  isTracking = false,
}) => {
  const pulseAnim = React.useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    if (isTracking) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ]),
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isTracking, pulseAnim]);

  return (
    <Animated.View style={[styles.container, {transform: [{scale: pulseAnim}]}]}>
      <TouchableOpacity
        style={[styles.button, isTracking && styles.buttonTracking]}
        onPress={onPress}
        activeOpacity={0.8}>
        <Icon
          name="navigate"
          size={24}
          color={isTracking ? COLORS.white : COLORS.primary}
        />
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: DIMENSIONS.spacing.md,
    bottom: 150,
    elevation: 5,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  buttonTracking: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
});

export default RecenterButton;
