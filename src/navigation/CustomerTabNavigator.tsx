
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, Platform } from 'react-native';
import { CustomerTabParamList } from '../types/navigation';
import CustomerHomeScreen     from '../screens/customer/CustomerHomeScreen';
import CustomerBookingsScreen from '../screens/customer/CustomerBookingsScreen';
import CustomerProfileScreen  from '../screens/customer/CustomerProfileScreen';
import COLORS from '../constants/COLORS';
import { textScale, verticalScale } from '../utils/scale';

// createBottomTabNavigator is typed with our ParamList
// so every screen name is autocompleted and type-safe
const Tab = createBottomTabNavigator<CustomerTabParamList>();

const CustomerTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      // screenOptions applies to ALL tabs at once
      screenOptions={({ route }) => ({

        // Hide the default header — we'll build our own per screen
        headerShown: false,

        // ── TAB BAR STYLING ──
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          height: Platform.OS === 'ios' ? verticalScale(85) : verticalScale(65),
          paddingBottom: Platform.OS === 'ios' ? verticalScale(28) : verticalScale(10),
          paddingTop: verticalScale(8),
          // Shadow so tab bar lifts off the screen
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.06,
          shadowRadius: 12,
          elevation: 12,
        },

        // Active tab label color
        tabBarActiveTintColor: COLORS.primaryBlue,

        // Inactive tab label color
        tabBarInactiveTintColor: COLORS.gray,

        tabBarLabelStyle: {
          fontSize: textScale(11),
          fontWeight: '600',
          marginTop: 2,
        },

        // ── TAB ICONS ──
        // Using emoji for now — zero package dependency
        // Replace with vector icons later when you add an icon library
        tabBarIcon: ({ focused }) => {
          // Map each route name to an emoji icon
          const icons: Record<string, string> = {
            CustomerHome:     '🏠',
            CustomerBookings: '📋',
            CustomerProfile:  '👤',
          };
          // focused = currently selected tab
          // We slightly increase size when focused to give active feel
          const size = focused ? textScale(24) : textScale(20);
          return (
            <Text style={{ fontSize: size }}>
              {icons[route.name]}
            </Text>
          );
        },
      })}
    >
      {/* Each Tab.Screen = one tab in the bottom bar */}
      {/* name must match CustomerTabParamList keys exactly */}

      <Tab.Screen
        name="CustomerHome"
        component={CustomerHomeScreen}
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen
        name="CustomerBookings"
        component={CustomerBookingsScreen}
        options={{ tabBarLabel: 'Bookings' }}
      />
      <Tab.Screen
        name="CustomerProfile"
        component={CustomerProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

export default CustomerTabNavigator;