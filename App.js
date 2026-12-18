
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  NavigationContainer,
  DefaultTheme,
} from '@react-navigation/native';

import AppNavigator from './navigation/AppNavigator';

import COLORS from './constants/colors';

const STORAGE_KEY = 'FINDIT_ANNOUNCEMENTS';

const initialAnnouncements = [
  {
    id: 1,
    title: 'Найдены наушники',
    description: 'Белые беспроводные наушники. Найдены возле читального зала.',
    type: 'found',
    category: 'Техника',
    location: 'Библиотека',
    date: 'Сегодня',
    color: '#DBEAFE',
  },
  {
    id: 2,
    title: 'Потерян студенческий билет',
    description: 'Студенческий билет на имя владельца. Нашедшему просьба связаться.',
    type: 'lost',
    category: 'Документы',
    location: 'Корпус А',
    date: 'Сегодня',
    color: '#FEF3C7',
  },
  {
    id: 3,
    title: 'Найдена сумка',
    description: 'Небольшая чёрная сумка. Оставлена на одном из столов.',
    type: 'found',
    category: 'Аксессуары',
    location: 'Столовая',
    date: 'Вчера',
    color: '#DCFCE7',
  },
];

const navigationTheme = {
  ...DefaultTheme,

  colors: {
    ...DefaultTheme.colors,
    background: COLORS.background,
  },
};

export default function App() {
  const [announcements, setAnnouncements] = useState(
    initialAnnouncements
  );

  const [isStorageLoaded, setIsStorageLoaded] = useState(false);

  const [filters, setFilters] = useState({
    type: 'Все',
    category: 'Все',
    location: 'Все',
  });

  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);

  // ЗАГРУЗКА ОБЪЯВЛЕНИЙ

  useEffect(() => {
    const loadAnnouncements = async () => {
      try {
        const savedData = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedData !== null) {
          const parsedData = JSON.parse(savedData);

          if (Array.isArray(parsedData)) {
            setAnnouncements(parsedData);
          }
        }
      } catch (error) {
        console.log('Ошибка загрузки объявлений:', error);

        Alert.alert(
          'Ошибка',
          'Не удалось загрузить сохранённые объявления.'
        );
      } finally {
        setIsStorageLoaded(true);
      }
    };

    loadAnnouncements();
  }, []);

  // СОХРАНЕНИЕ ОБЪЯВЛЕНИЙ

  useEffect(() => {
    if (!isStorageLoaded) {
      return;
    }

    const saveAnnouncements = async () => {
      try {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(announcements)
        );
      } catch (error) {
        console.log('Ошибка сохранения объявлений:', error);

        Alert.alert(
          'Ошибка сохранения',
          'Не удалось сохранить объявления на устройстве.'
        );
      }
    };

    saveAnnouncements();
  }, [announcements, isStorageLoaded]);

  // СОЗДАНИЕ ОБЪЯВЛЕНИЯ

  const handleCreateAnnouncement = (newAnnouncement) => {
    const announcementWithAuthor = {
      ...newAnnouncement,
      author: 'Вы',
    };

    setAnnouncements((previous) => [
      announcementWithAuthor,
      ...previous,
    ]);

    Alert.alert(
      'Готово!',
      'Ваше объявление успешно опубликовано.'
    );
  };

  // УДАЛЕНИЕ ОБЪЯВЛЕНИЯ

  const handleDeleteAnnouncement = (id) => {
    setAnnouncements((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  // ПРИМЕНЕНИЕ ФИЛЬТРОВ

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
  };

  // ЭКРАН ЗАГРУЗКИ

  if (!isStorageLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>
          Загрузка FINDIT...
        </Text>
      </View>
    );
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      <AppNavigator
        announcements={announcements}
        filters={filters}
        selectedAnnouncement={selectedAnnouncement}

        onCreateAnnouncement={handleCreateAnnouncement}
        onDeleteAnnouncement={handleDeleteAnnouncement}

        onSelectAnnouncement={setSelectedAnnouncement}
        onApplyFilters={handleApplyFilters}
      />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },

  loadingText: {
    fontSize: 16,
    color: COLORS.secondaryText,
  },
});
