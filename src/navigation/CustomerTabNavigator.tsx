import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { CustomerTabParamList } from '../types/navigation';

import CustomerHomeScreen from '../screens/customer/CustomerHomeScreen';
import CustomerBookingsScreen from '../screens/customer/CustomerBookingsScreen';
import CustomerProfileScreen from '../screens/customer/CustomerProfileScreen';
//import CustomerRewardsScreen from '../screens/customer/CustomerRewardsScreen'; // Create this screen

import COLORS from '../constants/COLORS';
import { textScale, verticalScale } from '../utils/scale';

const Tab = createBottomTabNavigator<CustomerTabParamList>();

const CustomerTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
          height:
            Platform.OS === 'ios'
              ? verticalScale(85)
              : verticalScale(70),

          paddingBottom:
            Platform.OS === 'ios'
              ? verticalScale(24)
              : verticalScale(10),

          paddingTop: verticalScale(8),

          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: -2,
          },
          shadowOpacity: 0.05,
          shadowRadius: 8,
          elevation: 8,
        },

        tabBarActiveTintColor: '#0A66FF',
        tabBarInactiveTintColor: '#4B5563',

        tabBarLabelStyle: {
          fontSize: textScale(12),
          fontWeight: '500',
          marginTop: 4,
        },

        tabBarIcon: ({ focused, color }) => {
          let iconName = '';

          switch (route.name) {
            case 'CustomerHome':
              iconName = focused ? 'home' : 'home-outline';
              break;

            case 'CustomerBookings':
              iconName = focused
                ? 'calendar-month'
                : 'calendar-month-outline';
              break;

            // case 'CustomerRewards':
              iconName = focused
                ? 'gift'
                : 'gift-outline';
              break;

            case 'CustomerProfile':
              iconName = focused
                ? 'account'
                : 'account-outline';
              break;
          }

          return (
            <MaterialCommunityIcons
              name={iconName}
              size={24}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="CustomerHome"
        component={CustomerHomeScreen}
        options={{
          tabBarLabel: 'Home',
        }}
      />

      <Tab.Screen
        name="CustomerBookings"
        component={CustomerBookingsScreen}
        options={{
          tabBarLabel: 'Bookings',
        }}
      />

      {/* <Tab.Screen
        name="CustomerRewards"
        component={CustomerRewardsScreen}
        options={{
          tabBarLabel: 'Rewards',
        }}
      /> */}

      <Tab.Screen
        name="CustomerProfile"
        component={CustomerProfileScreen}
        options={{
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
};

export default CustomerTabNavigator;