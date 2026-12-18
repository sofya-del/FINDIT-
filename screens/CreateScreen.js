
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import COLORS from '../constants/colors';

export default function CreateScreen({ onCreate }) {
  const [type, setType] = useState('lost');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Техника');
  const [location, setLocation] = useState('Библиотека');
  const [date, setDate] = useState('');
  const [image, setImage] = useState(null);

  const categories = [
    'Техника',
    'Документы',
    'Аксессуары',
    'Одежда',
    'Другое',
  ];

  const locations = [
    'Библиотека',
    'Корпус А',
    'Столовая',
  ];

  // Форматирование даты при вводе
  const handleDateChange = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 8);

    let formattedDate = digits;

    if (digits.length > 4) {
      formattedDate =
        digits.slice(0, 2) + '.' +
        digits.slice(2, 4) + '.' +
        digits.slice(4);
    } else if (digits.length > 2) {
      formattedDate =
        digits.slice(0, 2) + '.' +
        digits.slice(2);
    }

    setDate(formattedDate);
  };

  // Проверка правильности даты
  const isValidDate = (value) => {
    if (!/^\d{2}\.\d{2}\.\d{4}$/.test(value)) {
      return false;
    }

    const [day, month, year] = value.split('.').map(Number);

    const enteredDate = new Date(year, month - 1, day);

    return (
      enteredDate.getFullYear() === year &&
      enteredDate.getMonth() === month - 1 &&
      enteredDate.getDate() === day
    );
  };

  const handlePickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Нет доступа',
        'Разрешите приложению доступ к фотографиям в настройках телефона.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets?.length > 0) {
      setImage(result.assets[0].uri);
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
  };

  const handlePublish = () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert(
        'Заполните поля',
        'Укажите название и описание объявления.'
      );
      return;
    }

    if (!date.trim()) {
      Alert.alert(
        'Укажите дату',
        'Введите дату в формате ДД.ММ.ГГГГ.'
      );
      return;
    }

    if (!isValidDate(date)) {
      Alert.alert(
        'Неверная дата',
        'Проверьте правильность даты. Например: 16.12.2026.'
      );
      return;
    }

    const newAnnouncement = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      type,
      category,
      location,
      date,
      color: type === 'lost' ? '#FEF3C7' : '#DCFCE7',
      image,
    };

    onCreate(newAnnouncement);

    setTitle('');
    setDescription('');
    setType('lost');
    setCategory('Техника');
    setLocation('Библиотека');
    setDate('');
    setImage(null);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >

      <Text style={styles.title}>
        Создание объявления
      </Text>

      <Text style={styles.subtitle}>
        Заполните информацию о потерянной или найденной вещи.
      </Text>

      <Text style={styles.label}>
        Тип объявления
      </Text>

      <View style={styles.typeContainer}>

        <TouchableOpacity
          style={[
            styles.typeButton,
            type === 'lost' && styles.activeLost,
          ]}
          onPress={() => setType('lost')}
        >
          <Text
            style={[
              styles.typeText,
              type === 'lost' && styles.activeTypeText,
            ]}
          >
            Потеряно
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.typeButton,
            type === 'found' && styles.activeFound,
          ]}
          onPress={() => setType('found')}
        >
          <Text
            style={[
              styles.typeText,
              type === 'found' && styles.activeTypeText,
            ]}
          >
            Найдено
          </Text>
        </TouchableOpacity>

      </View>

      <Text style={styles.label}>
        Фотография вещи
      </Text>

      {image ? (

        <View style={styles.imageContainer}>
          <Image
            source={{ uri: image }}
            style={styles.previewImage}
            resizeMode="cover"
          />

          <TouchableOpacity
            style={styles.removeImageButton}
            onPress={handleRemoveImage}
          >
            <Text style={styles.removeImageText}>
              Удалить фотографию
            </Text>
          </TouchableOpacity>
        </View>

      ) : (

        <TouchableOpacity
          style={styles.uploadButton}
          onPress={handlePickImage}
        >
          <Text style={styles.uploadIcon}>＋</Text>

          <Text style={styles.uploadTitle}>
            Добавить фото
          </Text>

          <Text style={styles.uploadSubtitle}>
            До 5 изображений
          </Text>
        </TouchableOpacity>

      )}

      <Text style={styles.label}>
        Название вещи
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Например, ключи"
        placeholderTextColor={COLORS.secondaryText}
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>
        Категория
      </Text>

      <View style={styles.optionsContainer}>
        {categories.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.optionButton,
              category === item && styles.activeOption,
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.optionText,
                category === item && styles.activeOptionText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>
        Дата
      </Text>

      <TextInput
        style={styles.input}
        placeholder="ДД.ММ.ГГГГ"
        placeholderTextColor={COLORS.secondaryText}
        value={date}
        onChangeText={handleDateChange}
        keyboardType="number-pad"
        maxLength={10}
      />

      <Text style={styles.label}>
        Место
      </Text>

      <View style={styles.optionsContainer}>
        {locations.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.optionButton,
              location === item && styles.activeOption,
            ]}
            onPress={() => setLocation(item)}
          >
            <Text
              style={[
                styles.optionText,
                location === item && styles.activeOptionText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>
        Описание
      </Text>

      <TextInput
        style={[styles.input, styles.descriptionInput]}
        placeholder="Кратко опишите вещь..."
        placeholderTextColor={COLORS.secondaryText}
        value={description}
        onChangeText={setDescription}
        multiline
        textAlignVertical="top"
      />

      <TouchableOpacity
        style={styles.publishButton}
        onPress={handlePublish}
        activeOpacity={0.85}
      >
        <Text style={styles.publishButtonText}>
          Опубликовать
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 12,
  },

  subtitle: {
    fontSize: 13,
    color: COLORS.secondaryText,
    marginTop: 7,
    marginBottom: 18,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 9,
    marginTop: 17,
  },

  typeContainer: {
    flexDirection: 'row',
    gap: 10,
  },

  typeButton: {
    flex: 1,
    padding: 13,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  activeFound: {
    backgroundColor: '#D1FAE5',
    borderColor: '#10B981',
  },

  activeLost: {
    backgroundColor: '#FEF3C7',
    borderColor: '#D97706',
  },

  typeText: {
    color: COLORS.secondaryText,
    fontSize: 13,
    fontWeight: '600',
  },

  activeTypeText: {
    color: COLORS.text,
  },

  input: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 13,
    height: 47,
    fontSize: 13,
    color: COLORS.text,
  },

  descriptionInput: {
    height: 100,
    paddingTop: 13,
  },

  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },

  optionButton: {
    paddingVertical: 10,
    paddingHorizontal: 13,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  activeOption: {
    backgroundColor: '#EFF6FF',
    borderColor: COLORS.primary,
  },

  optionText: {
    color: COLORS.secondaryText,
    fontSize: 12,
    fontWeight: '500',
  },

  activeOptionText: {
    color: COLORS.primary,
    fontWeight: '700',
  },

  uploadButton: {
    height: 105,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  uploadIcon: {
    fontSize: 25,
    color: COLORS.primary,
    marginBottom: 3,
  },

  uploadTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },

  uploadSubtitle: {
    fontSize: 10,
    color: COLORS.secondaryText,
    marginTop: 4,
  },

  imageContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  previewImage: {
    width: '100%',
    height: 180,
    borderRadius: 10,
  },

  removeImageButton: {
    padding: 10,
    alignItems: 'center',
  },

  removeImageText: {
    color: COLORS.error,
    fontSize: 12,
    fontWeight: '600',
  },

  publishButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 28,
  },

  publishButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },

});
