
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

export default function RegisterScreen({ navigation }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = async () => {
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert('Заполните поля', 'Необходимо заполнить все поля.');
      return;
    }

    const emailValue = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      Alert.alert('Некорректная почта', 'Проверьте правильность Email.');
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        'Слишком короткий пароль',
        'Пароль должен содержать минимум 6 символов.'
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Ошибка', 'Пароли не совпадают.');
      return;
    }

    try {
      const existingUser = await AsyncStorage.getItem(STORAGE_KEY);

      if (existingUser) {
        const user = JSON.parse(existingUser);

        if (user.email === emailValue) {
          Alert.alert(
            'Аккаунт уже существует',
            'Для этой почты уже зарегистрирован аккаунт.'
          );
          return;
        }
      }

      const newUser = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: emailValue,
        password: password,
      };

      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(newUser)
      );

      Alert.alert(
        'Регистрация завершена!',
        'Теперь вы можете войти в свой аккаунт.',
        [
          {
            text: 'Перейти ко входу',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'Ошибка',
        'Не удалось сохранить аккаунт. Попробуйте ещё раз.'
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
          <Text style={styles.subtitle}>Создание аккаунта</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Имя</Text>
          <TextInput
            style={styles.input}
            placeholder="Введите имя"
            placeholderTextColor="#A0A8B5"
            value={firstName}
            onChangeText={setFirstName}
          />

          <Text style={styles.label}>Фамилия</Text>
          <TextInput
            style={styles.input}
            placeholder="Введите фамилию"
            placeholderTextColor="#A0A8B5"
            value={lastName}
            onChangeText={setLastName}
          />

          <Text style={styles.label}>Электронная почта</Text>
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
            placeholder="Минимум 6 символов"
            placeholderTextColor="#A0A8B5"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <Text style={styles.label}>Повторите пароль</Text>
          <TextInput
            style={styles.input}
            placeholder="Введите пароль ещё раз"
            placeholderTextColor="#A0A8B5"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.registerButton}
            onPress={handleRegister}
            activeOpacity={0.85}
          >
            <Text style={styles.registerButtonText}>
              Зарегистрироваться
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>Уже есть аккаунт? Войти</Text>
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
    paddingVertical: 30,
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 35,
  },

  logo: {
    fontSize: 27,
    fontWeight: '800',
    color: '#2448B5',
    letterSpacing: 0.5,
  },

  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 9,
  },

  form: {
    width: '100%',
  },

  label: {
    fontSize: 12,
    color: '#334155',
    marginBottom: 8,
    marginLeft: 2,
  },

  input: {
    height: 46,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 9,
    paddingHorizontal: 13,
    fontSize: 13,
    color: '#1E293B',
    marginBottom: 17,
    backgroundColor: '#FFFFFF',
  },

  registerButton: {
    height: 48,
    backgroundColor: '#2448B5',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    elevation: 3,
  },

  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  backButton: {
    alignItems: 'center',
    paddingVertical: 17,
  },

  backText: {
    color: '#2448B5',
    fontSize: 12,
    fontWeight: '600',
  },
});
