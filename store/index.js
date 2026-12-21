
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OLD_USER_KEY = 'FINDIT_USER';
const USER_STORE_KEY = 'FINDIT_USER_STORE';

// Перенос старого аккаунта в новое хранилище
const userStorage = {
  getItem: async (name) => {
    const savedData = await AsyncStorage.getItem(name);

    if (savedData !== null) {
      return savedData;
    }

    const oldData = await AsyncStorage.getItem(OLD_USER_KEY);

    if (oldData !== null) {
      try {
        const oldUser = JSON.parse(oldData);

        const migratedData = JSON.stringify({
          state: {
            user: oldUser,
            isAuthenticated: false,
          },
          version: 0,
        });

        await AsyncStorage.setItem(name, migratedData);

        return migratedData;
      } catch (error) {
        console.log('Ошибка переноса старого аккаунта:', error);
      }
    }

    return null;
  },

  setItem: async (name, value) => {
    await AsyncStorage.setItem(name, value);
  },

  removeItem: async (name) => {
    await AsyncStorage.removeItem(name);
  },
};

const useUserStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      hasHydrated: false,

      // Регистрация
      registerUser: async (userData) => {
        set({ isLoading: true });

        try {
          const currentUser = get().user;

          if (
            currentUser &&
            currentUser.email.toLowerCase() ===
              userData.email.trim().toLowerCase()
          ) {
            set({ isLoading: false });

            return {
              success: false,
              message: 'Пользователь с таким email уже существует.',
            };
          }

          const newUser = {
            firstName: userData.firstName.trim(),
            lastName: userData.lastName.trim(),
            email: userData.email.trim().toLowerCase(),
            password: userData.password,
          };

          set({
            user: newUser,
            isAuthenticated: false,
            isLoading: false,
          });

          return {
            success: true,
            message: 'Регистрация успешно завершена.',
          };
        } catch (error) {
          console.log('Ошибка регистрации:', error);

          set({ isLoading: false });

          return {
            success: false,
            message: 'Не удалось зарегистрировать пользователя.',
          };
        }
      },

      // Вход
      loginUser: async (email, password) => {
        set({ isLoading: true });

        try {
          const currentUser = get().user;

          if (!currentUser) {
            set({ isLoading: false });

            return {
              success: false,
              message: 'Аккаунт не найден. Сначала зарегистрируйтесь.',
            };
          }

          const isEmailCorrect =
            currentUser.email.toLowerCase() ===
            email.trim().toLowerCase();

          const isPasswordCorrect =
            currentUser.password === password;

          if (!isEmailCorrect || !isPasswordCorrect) {
            set({ isLoading: false });

            return {
              success: false,
              message: 'Неверный email или пароль.',
            };
          }

          set({
            isAuthenticated: true,
            isLoading: false,
          });

          return {
            success: true,
            message: 'Вход выполнен успешно.',
          };
        } catch (error) {
          console.log('Ошибка входа:', error);

          set({ isLoading: false });

          return {
            success: false,
            message: 'Не удалось выполнить вход.',
          };
        }
      },

      // Выход
      logoutUser: () => {
        set({
          isAuthenticated: false,
        });
      },

      // Обновление профиля
      updateUser: (updatedData) => {
        const currentUser = get().user;

        if (!currentUser) {
          return;
        }

        set({
          user: {
            ...currentUser,
            ...updatedData,
          },
        });
      },

      // Проверка наличия аккаунта
      hasAccount: () => {
        return get().user !== null;
      },
    }),
    {
      name: USER_STORE_KEY,
      storage: createJSONStorage(() => userStorage),

      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),

      // Отмечаем завершение восстановления данных
      onRehydrateStorage: () => {
        return (state, error) => {
          if (error) {
            console.log('Ошибка восстановления пользователя:', error);
          }

          useUserStore.setState({
            hasHydrated: true,
          });
        };
      },
    }
  )
);

export default useUserStore;
