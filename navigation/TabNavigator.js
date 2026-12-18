
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import MapScreen from '../screens/MapScreen';
import CreateScreen from '../screens/CreateScreen';
import ProfileScreen from '../screens/ProfileScreen';

import COLORS from '../constants/colors';

const Tab = createBottomTabNavigator();

export default function TabNavigator({
  announcements,
  filters,
  onCreateAnnouncement,
  onDeleteAnnouncement,
  onSelectAnnouncement,
  stackNavigation,
}) {
  return (
    <Tab.Navigator
      initialRouteName="Главная"
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.disabled,

        tabBarStyle: {
          height: 64,
          backgroundColor: COLORS.white,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          paddingTop: 5,
          paddingBottom: 5,
          elevation: 8,
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.08,
          shadowRadius: 6,
        },

        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '500',
        },

        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Главная') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Карта') {
            iconName = focused ? 'map' : 'map-outline';
          } else if (route.name === 'Добавить') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          } else if (route.name === 'Профиль') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >

      <Tab.Screen
        name="Главная"
        options={{ tabBarLabel: 'Главная' }}
      >
        {() => (
          <HomeScreen
            announcements={announcements}
            filters={filters}
            onOpenFilters={() => stackNavigation.navigate('Filters')}
            onOpenAnnouncement={(item) => {
              onSelectAnnouncement(item);
              stackNavigation.navigate('Details');
            }}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Карта"
        options={{ tabBarLabel: 'Карта' }}
      >
        {() => (
          <MapScreen
            announcements={announcements}
            onOpenAnnouncement={(item) => {
              onSelectAnnouncement(item);
              stackNavigation.navigate('Details');
            }}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Добавить"
        options={{ tabBarLabel: 'Добавить' }}
      >
        {({ navigation }) => (
          <CreateScreen
            onCreate={(newAnnouncement) => {
              onCreateAnnouncement(newAnnouncement);
              navigation.navigate('Главная');
            }}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Профиль"
        options={{ tabBarLabel: 'Профиль' }}
      >
        {() => (
          <ProfileScreen
            announcements={announcements}

            onOpenAnnouncement={(item) => {
              onSelectAnnouncement(item);
              stackNavigation.navigate('Details');
            }}

            onDeleteAnnouncement={onDeleteAnnouncement}

            onOpenStates={() => {
              stackNavigation.navigate('States');
            }}
          />
        )}
      </Tab.Screen>

    </Tab.Navigator>
  );
}
