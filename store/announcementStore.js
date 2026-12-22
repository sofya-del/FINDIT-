import { create } from 'zustand';

import {
  persist,
  createJSONStorage,
} from 'zustand/middleware';

import AsyncStorage from '@react-native-async-storage/async-storage';
import mockAnnouncements from '../constants/data';

const API_URL = 'https://findit-nine-iota.vercel.app/api';

const API_TIMEOUT = 10000;

const OLD_STORAGE_KEY = 'FINDIT_ANNOUNCEMENTS';
const STORE_KEY = 'FINDIT_ANNOUNCEMENTS_STORE';

// Имитация задержки
const delay = (milliseconds) => {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
};

// Подготовка объявления
const prepareAnnouncement = (item) => {
  return {
    ...item,

    status: item.status || 'Активно',
    priority: item.priority || 'medium',

    contact: item.contact || {
      name: item.author || 'Студент',
      phone: '',
      email: '',
    },

    address: item.address || {
      building: item.location || 'Не указан',
      floor: null,
      room: '',
      details: '',
    },

    coordinates: item.coordinates || {
      latitude: null,
      longitude: null,
    },

    statusHistory: item.statusHistory || [
      {
        status: item.status || 'Активно',
        date: item.date || 'Сегодня',
        comment: 'Объявление добавлено в систему.',
      },
    ],

    photos: item.photos || [
      {
        id: `${item.id}-photo-1`,
        uri: item.image || null,
        description: item.title,
        placeholderColor: item.color || '#DBEAFE',
      },
    ],
  };
};

// Перенос старых объявлений
const announcementStorage = {
  getItem: async (name) => {
    const savedData = await AsyncStorage.getItem(name);

    if (savedData !== null) {
      return savedData;
    }

    try {
      const oldData = await AsyncStorage.getItem(
        OLD_STORAGE_KEY
      );

      let announcements = [];

      if (oldData !== null) {
        const parsedData = JSON.parse(oldData);

        if (Array.isArray(parsedData)) {
          announcements = parsedData;
        }
      }

      const existingIds = new Set(
        announcements.map((item) => item.id)
      );

      const additionalMocks = mockAnnouncements.filter(
        (item) => !existingIds.has(item.id)
      );

      const allAnnouncements = [
        ...announcements,
        ...additionalMocks,
      ].map(prepareAnnouncement);

      const migratedData = JSON.stringify({
        state: {
          announcements: allAnnouncements,
          deletedAnnouncementIds: [],
          filters: {
            type: 'Все',
            category: 'Все',
            location: 'Все',
          },
        },
        version: 0,
      });

      await AsyncStorage.setItem(name, migratedData);

      return migratedData;
    } catch (error) {
      console.log('Ошибка переноса объявлений:', error);

      return JSON.stringify({
        state: {
          announcements: mockAnnouncements.map(
            prepareAnnouncement
          ),
          deletedAnnouncementIds: [],
          filters: {
            type: 'Все',
            category: 'Все',
            location: 'Все',
          },
        },
        version: 0,
      });
    }
  },

  setItem: async (name, value) => {
    await AsyncStorage.setItem(name, value);
  },

  removeItem: async (name) => {
    await AsyncStorage.removeItem(name);
  },
};

const useAnnouncementStore = create(
  persist(
    (set, get) => ({
      announcements: [],

      deletedAnnouncementIds: [],

      filters: {
        type: 'Все',
        category: 'Все',
        location: 'Все',
      },

      isLoading: false,
      hasHydrated: false,
      error: null,

      // Получение объявлений с API
      loadAnnouncements: async () => {
        set({
          isLoading: true,
          error: null,
        });

        const controller = new AbortController();

        const timeoutId = setTimeout(() => {
          controller.abort();
        }, API_TIMEOUT);

        try {
          const response = await fetch(API_URL, {
            method: 'GET',
            signal: controller.signal,
          });

          if (!response.ok) {
            throw new Error(
              `Ошибка сервера: ${response.status}`
            );
          }

          const data = await response.json();

          if (
            !data.success ||
            !Array.isArray(data.announcements)
          ) {
            throw new Error('Некорректные данные API');
          }

          const serverAnnouncements =
            data.announcements.map(prepareAnnouncement);

          const localAnnouncements = get().announcements;

          const deletedIds = get().deletedAnnouncementIds;

          const localById = new Map(
            localAnnouncements.map((item) => [
              item.id,
              item,
            ])
          );

          // Исключаем удалённые объявления
          const availableServerAnnouncements =
            serverAnnouncements.filter(
              (item) => !deletedIds.includes(item.id)
            );

          // Сохраняем локальные изменения
          const mergedAnnouncements =
            availableServerAnnouncements.map(
              (item) => localById.get(item.id) || item
            );

          const serverIds = new Set(
            availableServerAnnouncements.map(
              (item) => item.id
            )
          );

          // Добавляем объявления пользователя
          const localOnlyAnnouncements =
            localAnnouncements.filter(
              (item) =>
                !serverIds.has(item.id) &&
                !deletedIds.includes(item.id)
            );

          const allAnnouncements = [
            ...localOnlyAnnouncements,
            ...mergedAnnouncements,
          ];

          set({
            announcements: allAnnouncements,
            isLoading: false,
            error: null,
          });

          return allAnnouncements;
        } catch (error) {
          console.log('Ошибка загрузки API:', error);

          set({
            isLoading: false,
            error: 'Не удалось получить данные с сервера. Используются сохранённые объявления.',
          });

          return get().announcements;
        } finally {
          clearTimeout(timeoutId);
        }
      },

      // Добавление объявления
      addAnnouncement: async (newAnnouncement) => {
        try {
          await delay(200);

          const announcement = prepareAnnouncement({
            ...newAnnouncement,
            id: newAnnouncement.id || Date.now(),
            author: newAnnouncement.author || 'Вы',
            status: newAnnouncement.status || 'Активно',
          });

          set((state) => ({
            announcements: [
              announcement,
              ...state.announcements,
            ],

            deletedAnnouncementIds:
              state.deletedAnnouncementIds.filter(
                (id) => id !== announcement.id
              ),
          }));

          return {
            success: true,
            announcement,
          };
        } catch (error) {
          console.log('Ошибка добавления объявления:', error);

          return {
            success: false,
            message: 'Не удалось добавить объявление.',
          };
        }
      },

      // Обновление объявления
      updateAnnouncement: async (id, updatedFields) => {
        try {
          await delay(200);

          const currentAnnouncement =
            get().announcements.find(
              (item) => item.id === id
            );

          if (!currentAnnouncement) {
            return {
              success: false,
              message: 'Объявление не найдено.',
            };
          }

          const updatedAnnouncement = {
            ...currentAnnouncement,
            ...updatedFields,
          };

          if (
            updatedFields.status &&
            updatedFields.status !== currentAnnouncement.status
          ) {
            updatedAnnouncement.statusHistory = [
              ...(currentAnnouncement.statusHistory || []),
              {
                status: updatedFields.status,
                date: new Date().toLocaleDateString('ru-RU'),
                comment: 'Статус объявления изменён.',
              },
            ];
          }

          set((state) => ({
            announcements: state.announcements.map(
              (item) =>
                item.id === id
                  ? updatedAnnouncement
                  : item
            ),
          }));

          return {
            success: true,
            announcement: updatedAnnouncement,
          };
        } catch (error) {
          console.log('Ошибка обновления объявления:', error);

          return {
            success: false,
            message: 'Не удалось обновить объявление.',
          };
        }
      },

      // Удаление объявления
      deleteAnnouncement: async (id) => {
        try {
          await delay(200);

          set((state) => ({
            announcements: state.announcements.filter(
              (item) => item.id !== id
            ),

            deletedAnnouncementIds: [
              ...state.deletedAnnouncementIds.filter(
                (deletedId) => deletedId !== id
              ),
              id,
            ],
          }));

          return {
            success: true,
          };
        } catch (error) {
          console.log('Ошибка удаления объявления:', error);

          return {
            success: false,
            message: 'Не удалось удалить объявление.',
          };
        }
      },

      // Изменение фильтров
      setFilters: (newFilters) => {
        set({
          filters: newFilters,
        });
      },

      // Сброс фильтров
      resetFilters: () => {
        set({
          filters: {
            type: 'Все',
            category: 'Все',
            location: 'Все',
          },
        });
      },

      // Получение объявления по ID
      getAnnouncementById: (id) => {
        return (
          get().announcements.find(
            (item) => item.id === id
          ) || null
        );
      },
    }),
    {
      name: STORE_KEY,

      storage: createJSONStorage(
        () => announcementStorage
      ),

      // Сохраняем необходимые данные
      partialize: (state) => ({
        announcements: state.announcements,
        deletedAnnouncementIds:
          state.deletedAnnouncementIds,
        filters: state.filters,
      }),

      // Завершение восстановления данных
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.log(
            'Ошибка восстановления объявлений:',
            error
          );
        }

        useAnnouncementStore.setState({
          hasHydrated: true,
        });
      },
    }
  )
);

export default useAnnouncementStore;