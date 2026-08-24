import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeIcon, Clock, User, Calendar } from 'lucide-react-native';
import ServiceHistoryScreen from '@/screens/Customer/Main/History';
import KikFixDashboard from '@/screens/Customer/Main/Dashboard';
import ProfileScreen from '@/screens/Customer/Main/Profile';
import { colors } from '@/design-system';
import HomePage from '@/screens/Customer/Main/Home';
import FixedHeader from '@/components/NavBar';
import AnimatedTabItem from '@/components/AnimatedTab';
import { verticalScale } from '@/utils/screenSize';
import StackParamList from '@/types/stack';
import TabBarButton from '@/components/TabBarBtn';

const Tab = createBottomTabNavigator<StackParamList>();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarShowLabel: true,
        // 👇 Active / Inactive icon colors
        tabBarActiveTintColor: colors.secondary[500],
        tabBarInactiveTintColor: colors.gray[500],
        tabBarHideOnKeyboard: true,
        // 👇 Platform-adjusted tab bar
        tabBarStyle: {
          height:
            Platform.OS === 'ios' ? verticalScale(110) : verticalScale(100),
          paddingBottom: Platform.OS === 'ios' ? 24 : 10,
          paddingTop:
            Platform.OS === 'ios' ? verticalScale(30) : verticalScale(25),
          backgroundColor: '#fff',
          borderTopWidth: 0.5,
          borderTopColor: colors.gray[100],
          elevation: 10, // Android shadow
          shadowColor: '#000', // iOS shadow
          shadowOpacity: 0.05,
          shadowRadius: 4,
        },

        // 👇 Align icon + label neatly
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
        },

        // 👇 Label style for all screens
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 2,
          fontWeight: '500',
        },

        // 👇 Choose correct icon per route
        tabBarIcon: ({ focused, color }) => {
          let icon;
          const label =
            route.name.charAt(0).toUpperCase() + route.name.slice(1);

          switch (route.name) {
            case 'home':
              icon = (
                <HomeIcon
                  color={focused ? colors.secondary[500] : color}
                  size={22}
                />
              );
              break;
            case 'bookings':
              icon = (
                <Calendar
                  color={focused ? colors.secondary[500] : color}
                  size={22}
                />
              );
              break;
            case 'history':
              icon = (
                <Clock
                  color={focused ? colors.secondary[500] : color}
                  size={22}
                />
              );
              break;
            case 'profile':
              icon = (
                <User
                  color={focused ? colors.secondary[500] : color}
                  size={22}
                />
              );
              break;
          }

          return (
            <AnimatedTabItem focused={focused} icon={icon} label={label} />
          );
        },
      })}
    >
      <Tab.Screen
        name="home"
        component={HomePage}
        options={{
          headerShown: false,
          title: 'Home',
        }}
      />
      <Tab.Screen
        name="bookings"
        component={KikFixDashboard}
        options={{
          header: () => <FixedHeader isBooking />,
          title: 'Bookings',
        }}
      />
      <Tab.Screen
        name="history"
        component={ServiceHistoryScreen}
        options={{
          header: () => <FixedHeader isHistoryScreen />,
          title: 'History',
        }}
      />
      <Tab.Screen
        name="profile"
        component={ProfileScreen}
        options={{
          header: () => <FixedHeader isProfileScreen />,
          title: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
