import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View, StyleSheet } from 'react-native'; // ✅ added StyleSheet
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { restoreSession } from '../store/authActions';
import { AuthStackParamList } from '../types/navigation';

// Auth Screens
import RoleSelectScreen from '../screens/RoleSelectScreen';
import LoginScreen      from '../screens/LoginScreen';
import RegisterScreen   from '../screens/RegisterScreen';

// Tab Navigators — loaded only after login
import CustomerTabNavigator from './CustomerTabNavigator';
import ProviderTabNavigator from './ProviderTabNavigator';

import COLORS from '../constants/COLORS';


const Stack = createNativeStackNavigator<AuthStackParamList>();

const AppNavigator: React.FC = () => {
  const dispatch  = useAppDispatch();
  const token     = useAppSelector(state => state.auth.token);
  const role      = useAppSelector(state => state.auth.role);
  const isLoading = useAppSelector(state => state.auth.isLoading);

  // Runs once when app starts
  // Checks AsyncStorage for saved token + role
  useEffect(() => {
    dispatch(restoreSession() as any);
  }, []);

  // ── CONDITION 1: Still reading AsyncStorage ──
  // Show spinner so screen doesn't flash between states
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.white }}>
        <ActivityIndicator size="large" color={COLORS.primaryBlue} />
      </View>
    );
  }

  // ── CONDITION 2: Logged in ──
  // Route to correct tab navigator based on role
  if (token) {
    if (role === 'Customer') {
      // Customer sees: Home, Bookings, Profile tabs
      return <CustomerTabNavigator />;
    }
    if (role === 'Provider') {
      // Provider sees: Home, Jobs, Profile tabs
      return <ProviderTabNavigator />;
    }
  }

  // ── CONDITION 3: Not logged in ──
  // Show the auth flow
  return (
    <Stack.Navigator
      initialRouteName="RoleSelect"
      screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
    >
      <Stack.Screen name="RoleSelect" component={RoleSelectScreen} />
      <Stack.Screen name="Login"      component={LoginScreen} />
      <Stack.Screen name="Register"   component={RegisterScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;

const styles = StyleSheet.create({ // ✅ no 'new' keyword

});