// src/navigation/CustomerNavigator.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CustomerTabNavigator from './CustomerTabNavigator';
import AvailableWorkersScreen from '../screens/customer/AvailableWorkersScreen';
import { CustomerStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<CustomerStackParamList>();

const CustomerNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* The main bottom tabs screen */}
      <Stack.Screen name="CustomerTabs" component={CustomerTabNavigator} />
      
      {/* Secondary screens pushed on top of tabs */}
      <Stack.Screen name="AvailableWorkers" component={AvailableWorkersScreen} />
    </Stack.Navigator>
  );    
};

export default CustomerNavigator;