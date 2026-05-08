import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { restoreSession } from '../store/authActions';
import { AuthStackParamList } from '../types/navigation';

import RoleSelectScreen from '../screens/RoleSelectScreen';
import LoginScreen      from '../screens/LoginScreen';
import RegisterScreen   from '../screens/RegisterScreen';
import HomeScreen       from '../screens/HomeScreen';        // ✅ added

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AppNavigator: React.FC = () => {
  const dispatch  = useAppDispatch();
  const token     = useAppSelector(state => state.auth.token);
  const isLoading = useAppSelector(state => state.auth.isLoading);

useEffect(() => {
  dispatch(restoreSession() as any);
}, [dispatch]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#185FA5" />
      </View>
    );
  }

  // ✅ Token exists → show HomeScreen
  if (token) {
    return <HomeScreen />;
  }

  // Not logged in → show auth flow
  return (
    <Stack.Navigator
      initialRouteName="RoleSelect"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="RoleSelect" component={RoleSelectScreen} />
      <Stack.Screen name="Login"      component={LoginScreen} />
      <Stack.Screen name="Register"   component={RegisterScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;