import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, Platform } from 'react-native';
import { ProviderTabParamList } from '../types/navigation';

import COLORS from '../constants/COLORS';
import { textScale, verticalScale } from '../utils/scale';
import ProviderHomeScreen from '../screens/serviceProviders/ProviderHomeScreen';
import ProviderJobsScreen from '../screens/serviceProviders/ProviderJobsScreen';
import ProviderProfileScreen from '../screens/serviceProviders/ProviderProfileScreen';

const Tab = createBottomTabNavigator<ProviderTabParamList>();

const ProviderTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          height: Platform.OS === 'ios' ? verticalScale(85) : verticalScale(65),
          paddingBottom: Platform.OS === 'ios' ? verticalScale(28) : verticalScale(10),
          paddingTop: verticalScale(8),
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.06,
          shadowRadius: 12,
          elevation: 12,
        },

        // Provider uses orange as active color
        // visually distinguishes provider app from customer app
        tabBarActiveTintColor: COLORS.primaryOrange,
        tabBarInactiveTintColor: COLORS.gray,

        tabBarLabelStyle: {
          fontSize: textScale(11),
          fontWeight: '600',
          marginTop: 2,
        },

        tabBarIcon: ({ focused }) => {
          const icons: Record<string, string> = {
            ProviderHome:    '🏠',
            ProviderJobs:    '🔧',
            ProviderProfile: '👤',
          };
          const size = focused ? textScale(24) : textScale(20);
          return (
            <Text style={{ fontSize: size }}>
              {icons[route.name]}
            </Text>
          );
        },
      })}
    >
      <Tab.Screen
        name="ProviderHome"
        component={ProviderHomeScreen}
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen
        name="ProviderJobs"
        component={ProviderJobsScreen}
        options={{ tabBarLabel: 'My Jobs' }}
      />
      <Tab.Screen
        name="ProviderProfile"
        component={ProviderProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

export default ProviderTabNavigator;