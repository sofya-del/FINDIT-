
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'FINDIT_USER';

export default function LoginScreen({ onLogin, onOpenRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert(
        'Заполните поля',
        'Введите электронную почту и пароль.'
      );
      return;
    }

    try {
      const savedUser = await AsyncStorage.getItem(STORAGE_KEY);

      if (!savedUser) {
        Alert.alert(
          'Аккаунт не найден',
          'Сначала зарегистрируйтесь.'
        );
        return;
      }

      const user = JSON.parse(savedUser);

      if (
        user.email !== email.trim().toLowerCase() ||
        user.password !== password
      ) {
        Alert.alert(
          'Ошибка авторизации',
          'Неправильная почта или пароль.'
        );
        return;
      }

      onLogin();
    } catch (error) {
      Alert.alert(
        'Ошибка',
        'Не удалось выполнить вход. Попробуйте ещё раз.'
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>FINDIT</Text>
          <Text style={styles.logoSubtitle}>
            Бюро находок кампуса
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Логин или Email</Text>

          <TextInput
            style={styles.input}
            placeholder="student@university.ru"
            placeholderTextColor="#A0A8B5"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.label}>Пароль</Text>

          <TextInput
            style={styles.input}
            placeholder="Введите пароль"
            placeholderTextColor="#A0A8B5"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
            activeOpacity={0.85}
          >
            <Text style={styles.loginButtonText}>Войти</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.linkButton}
            onPress={() =>
              Alert.alert(
                'Восстановление пароля',
                'Функция восстановления пароля пока не подключена.'
              )
            }
          >
            <Text style={styles.linkText}>Забыли пароль?</Text>
          </TouchableOpacity>

          <View style={styles.separator} />

          <TouchableOpacity
            style={styles.registerButton}
            onPress={onOpenRegister}
            activeOpacity={0.85}
          >
            <Text style={styles.registerButtonText}>
              Зарегистрироваться
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 35,
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 85,
  },

  logo: {
    fontSize: 27,
    fontWeight: '800',
    color: '#2448B5',
    letterSpacing: 0.5,
  },

  logoSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 9,
  },

  form: {
    width: '100%',
  },

  label: {
    fontSize: 12,
    color: '#334155',
    marginBottom: 9,
    marginLeft: 2,
  },

  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 9,
    paddingHorizontal: 13,
    fontSize: 13,
    color: '#1E293B',
    marginBottom: 24,
    backgroundColor: '#FFFFFF',
  },

  loginButton: {
    height: 48,
    backgroundColor: '#2448B5',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 7,
    elevation: 3,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  linkButton: {
    alignItems: 'center',
    paddingVertical: 15,
  },

  linkText: {
    color: '#2448B5',
    fontSize: 12,
    fontWeight: '600',
  },

  separator: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 10,
  },

  registerButton: {
    height: 48,
    borderWidth: 1,
    borderColor: '#2448B5',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  registerButtonText: {
    color: '#2448B5',
    fontSize: 14,
    fontWeight: '700',
  },
});
