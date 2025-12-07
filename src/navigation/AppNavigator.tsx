import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import SplashScreen from '../screens/main/SplashScreen';
import OnboardingScreen from '../screens/main/OnboardingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ProfileSetupScreen from '../screens/profile/ProfileSetupScreen';
import HomeScreen from '../screens/main/HomeScreen';
import AccountScreen from '../screens/profile/AccountScreen';
import EditProfileScreen from '../screens/profile/EditProfileScreen';
import ManageAddressScreen from '../screens/settings/ManageAddressScreen';
import NotificationSettingsScreen from '../screens/settings/NotificationSettingsScreen';
import PrivacySecurityScreen from '../screens/settings/PrivacySecurityScreen';
import HomeMapScreen from '../screens/ride/HomeMapScreen';
import DestinationSearchScreen from '../screens/ride/DestinationSearchScreen';
import type {Location, ServiceType} from '../types/ride';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  ProfileSetup: undefined;
  Home: undefined;
  Account: undefined;
  EditProfile: undefined;
  ManageAddress: undefined;
  NotificationSettings: undefined;
  PrivacySecurity: undefined;
  HomeMap: undefined;
  DestinationSearch: {
    origin: Location;
    serviceType: ServiceType;
  };
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          cardStyleInterpolator: ({current}) => ({
            cardStyle: {
              opacity: current.progress,
            },
          }),
          transitionSpec: {
            open: {animation: 'timing', config: {duration: 0}},
            close: {animation: 'timing', config: {duration: 0}},
          },
        }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Account" component={AccountScreen} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="ManageAddress" component={ManageAddressScreen} />
        <Stack.Screen name="NotificationSettings" component={NotificationSettingsScreen} />
        <Stack.Screen name="PrivacySecurity" component={PrivacySecurityScreen} />
        <Stack.Screen name="HomeMap" component={HomeMapScreen} />
        <Stack.Screen 
          name="DestinationSearch" 
          component={DestinationSearchScreen}
          options={{presentation: 'modal'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
