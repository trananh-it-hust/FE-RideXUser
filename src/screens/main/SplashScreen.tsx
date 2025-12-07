import React, {useEffect} from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
  Image,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {COLORS} from '../../constants';
import {STORAGE_KEYS} from '../../constants/auth';
import {RootStackParamList} from '../../navigation/AppNavigator';

type SplashScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Splash'
>;

interface Props {
  navigation: SplashScreenNavigationProp;
}

const SplashScreen = ({navigation}: Props) => {
  useEffect(() => {
    checkAppState();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const checkAppState = async () => {
    try {
      // Simulate loading time (2 seconds)
      await new Promise<void>(resolve => setTimeout(resolve, 2000));

      // Check if user has seen onboarding
      const hasSeenOnboarding = await AsyncStorage.getItem(
        STORAGE_KEYS.HAS_SEEN_ONBOARDING,
      );

      // Check if user is logged in
      const authToken = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);

      if (authToken) {
        // User is logged in, go to Home
        navigation.replace('Home');
      } else if (hasSeenOnboarding === 'true') {
        // User has seen onboarding, go to Login
        navigation.replace('Login');
      } else {
        // First time user, show Onboarding
        navigation.replace('Onboarding');
      }
    } catch (error) {
      console.error('Error checking app state:', error);
      // Default to Onboarding on error
      navigation.replace('Onboarding');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <View style={styles.logoContainer}>
        <Image
          source={require('../../assets/LOGO-RIDEX.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <ActivityIndicator size="large" color={COLORS.white} style={styles.loader} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 40,
  },
  logo: {
    width: 200,
    height: 80,
    tintColor: COLORS.white,
  },
  loader: {
    marginTop: 20,
  },
});

export default SplashScreen;
