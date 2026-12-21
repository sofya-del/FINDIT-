
import React from 'react';
import { TouchableOpacity } from 'react-native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import DetailsScreen from '../screens/DetailsScreen';
import FiltersScreen from '../screens/FiltersScreen';
import StatesScreen from '../screens/StatesScreen';

import TabNavigator from './TabNavigator';

import COLORS from '../constants/colors';

const Stack = createNativeStackNavigator();

export default function AppNavigator({
  isAuthenticated,
  announcements,
  filters,
  selectedAnnouncement,
  onCreateAnnouncement,
  onUpdateAnnouncement,
  onDeleteAnnouncement,
  onSelectAnnouncement,
  onApplyFilters,
}) {
  return (
    <Stack.Navigator
      key={isAuthenticated ? 'authenticated' : 'guest'}
      screenOptions={({ navigation }) => ({
        headerStyle: {
          backgroundColor: COLORS.white,
        },

        headerTintColor: COLORS.primary,

        headerTitleStyle: {
          fontSize: 17,
          fontWeight: '600',
        },

        headerTitleAlign: 'center',

        headerShadowVisible: false,

        contentStyle: {
          backgroundColor: COLORS.background,
        },

        animation: 'slide_from_right',

        headerLeft: ({ canGoBack }) =>
          canGoBack ? (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{ paddingRight: 15 }}
            >
              <Ionicons
                name="chevron-back"
                size={27}
                color={COLORS.primary}
              />
            </TouchableOpacity>
          ) : null,
      })}
    >

      {!isAuthenticated ? (
        <>

          <Stack.Screen
            name="Login"
            options={{
              headerShown: false,
            }}
          >
            {({ navigation }) => (
              <LoginScreen
                onLogin={() => {}}
                onOpenRegister={() =>
                  navigation.navigate('Register')
                }
              />
            )}
          </Stack.Screen>

          <Stack.Screen
            name="Register"
            component={RegisterScreen}
            options={{
              title: 'Регистрация',
            }}
          />

        </>
      ) : (
        <>

          <Stack.Screen
            name="MainTabs"
            options={{
              headerShown: false,
            }}
          >
            {({ navigation }) => (
              <TabNavigator
                announcements={announcements}
                filters={filters}
                onCreateAnnouncement={onCreateAnnouncement}
                onDeleteAnnouncement={onDeleteAnnouncement}
                onSelectAnnouncement={onSelectAnnouncement}
                stackNavigation={navigation}
              />
            )}
          </Stack.Screen>

          <Stack.Screen
            name="Details"
            options={{
              title: 'Объявление',
            }}
          >
            {({ navigation }) => (
              <DetailsScreen
                item={selectedAnnouncement}
                onBack={() => navigation.goBack()}
                onUpdateAnnouncement={onUpdateAnnouncement}
              />
            )}
          </Stack.Screen>

          <Stack.Screen
            name="Filters"
            options={{
              title: 'Фильтры',
            }}
          >
            {({ navigation }) => (
              <FiltersScreen
                filters={filters}
                onBack={() => navigation.goBack()}
                onApply={(newFilters) => {
                  onApplyFilters(newFilters);
                  navigation.goBack();
                }}
              />
            )}
          </Stack.Screen>

          <Stack.Screen
            name="States"
            component={StatesScreen}
            options={{
              title: 'Статусы',
            }}
          />

        </>
      )}

    </Stack.Navigator>
  );
}
