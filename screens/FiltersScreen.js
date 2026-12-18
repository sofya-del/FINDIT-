
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet
} from 'react-native';

export default function FiltersScreen({ onBack, onApply, filters }) {
  const [type, setType] = useState(filters?.type || 'Все');
  const [category, setCategory] = useState(filters?.category || 'Все');
  const [location, setLocation] = useState(filters?.location || 'Все');

  const types = ['Все', 'Найдено', 'Потеряно'];
  const categories = ['Все', 'Техника', 'Документы', 'Аксессуары', 'Одежда', 'Другое'];
  const locations = ['Все', 'Библиотека', 'Корпус А', 'Столовая'];

  const OptionButton = ({ title, selected, onPress }) => (
    <TouchableOpacity
      style={[styles.option, selected && styles.selectedOption]}
      onPress={onPress}
    >
      <Text style={[styles.optionText, selected && styles.selectedText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  const resetFilters = () => {
    setType('Все');
    setCategory('Все');
    setLocation('Все');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>‹ Назад</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Фильтры</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Тип объявления</Text>
        <View style={styles.options}>
          {types.map(item => (
            <OptionButton
              key={item}
              title={item}
              selected={type === item}
              onPress={() => setType(item)}
            />
          ))}
        </View>

        <Text style={styles.sectionTitle}>Категория</Text>
        <View style={styles.options}>
          {categories.map(item => (
            <OptionButton
              key={item}
              title={item}
              selected={category === item}
              onPress={() => setCategory(item)}
            />
          ))}
        </View>

        <Text style={styles.sectionTitle}>Место</Text>
        <View style={styles.options}>
          {locations.map(item => (
            <OptionButton
              key={item}
              title={item}
              selected={location === item}
              onPress={() => setLocation(item)}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.resetButton} onPress={resetFilters}>
          <Text style={styles.resetText}>Сбросить фильтры</Text>
        </TouchableOpacity>
      </ScrollView>

      <TouchableOpacity
        style={styles.applyButton}
        onPress={() => onApply({ type, category, location })}
      >
        <Text style={styles.applyText}>Показать результаты</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 20
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30
  },
  back: {
    color: '#1E40AF',
    fontSize: 15
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1E293B'
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 13,
    marginTop: 15
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9
  },
  option: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 9,
    paddingHorizontal: 14,
    paddingVertical: 11
  },
  selectedOption: {
    backgroundColor: '#DBEAFE',
    borderColor: '#1E40AF'
  },
  optionText: {
    color: '#64748B',
    fontSize: 13
  },
  selectedText: {
    color: '#1E40AF',
    fontWeight: '700'
  },
  resetButton: {
    marginTop: 30,
    alignItems: 'center',
    padding: 14
  },
  resetText: {
    color: '#DC2626',
    fontSize: 14
  },
  applyButton: {
    backgroundColor: '#1E40AF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15
  },
  applyText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700'
  }
});
