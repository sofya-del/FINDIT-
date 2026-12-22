
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';

import {
  NavigationContainer,
  DefaultTheme,
} from '@react-navigation/native';

import AppNavigator from './navigation/AppNavigator';

import useAnnouncementStore from './store/announcementStore';
import useUserStore from './store';

import COLORS from './constants/colors';

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: COLORS.background,
  },
};

export default function App() {
  const announcements = useAnnouncementStore(
    (state) => state.announcements
  );

  const filters = useAnnouncementStore(
    (state) => state.filters
  );

  const announcementsHydrated = useAnnouncementStore(
    (state) => state.hasHydrated
  );

  const isAuthenticated = useUserStore(
    (state) => state.isAuthenticated
  );

  const userHydrated = useUserStore(
    (state) => state.hasHydrated
  );

  const loadAnnouncements = useAnnouncementStore(
    (state) => state.loadAnnouncements
  );

  const addAnnouncement = useAnnouncementStore(
    (state) => state.addAnnouncement
  );

  const updateAnnouncement = useAnnouncementStore(
    (state) => state.updateAnnouncement
  );

  const deleteAnnouncement = useAnnouncementStore(
    (state) => state.deleteAnnouncement
  );

  const setFilters = useAnnouncementStore(
    (state) => state.setFilters
  );

  const [selectedAnnouncement, setSelectedAnnouncement] =
    useState(null);

  const currentSelectedAnnouncement = selectedAnnouncement
    ? announcements.find(
        (item) => item.id === selectedAnnouncement.id
      ) || selectedAnnouncement
    : null;

  // Загрузка объявлений с API
  useEffect(() => {
    if (announcementsHydrated) {
      loadAnnouncements();
    }
  }, [announcementsHydrated, loadAnnouncements]);

  // Создание объявления
  const handleCreateAnnouncement = async (newAnnouncement) => {
    const result = await addAnnouncement({
      ...newAnnouncement,
      author: 'Вы',
    });

    if (result.success) {
      Alert.alert(
        'Готово!',
        'Ваше объявление успешно опубликовано.'
      );
    } else {
      Alert.alert(
        'Ошибка',
        result.message || 'Не удалось создать объявление.'
      );
    }
  };

  // Обновление объявления
  const handleUpdateAnnouncement = async (id, updatedFields) => {
    const result = await updateAnnouncement(id, updatedFields);

    if (!result.success) {
      Alert.alert(
        'Ошибка',
        result.message || 'Не удалось обновить объявление.'
      );
    }

    return result;
  };

  // Удаление объявления
  const handleDeleteAnnouncement = async (id) => {
    const result = await deleteAnnouncement(id);

    if (!result.success) {
      Alert.alert(
        'Ошибка',
        result.message || 'Не удалось удалить объявление.'
      );
    }
  };

  // Применение фильтров
  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
  };

  // Ожидание восстановления хранилищ
  if (!announcementsHydrated || !userHydrated) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>
          Восстановление данных...
        </Text>
      </View>
    );
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      <AppNavigator
        isAuthenticated={isAuthenticated}
        announcements={announcements}
        filters={filters}
        selectedAnnouncement={currentSelectedAnnouncement}
        onCreateAnnouncement={handleCreateAnnouncement}
        onUpdateAnnouncement={handleUpdateAnnouncement}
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
