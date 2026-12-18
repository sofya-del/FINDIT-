
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
} from 'react-native';

export default function HomeScreen({
  onOpenFilters,
  filters,
  onOpenAnnouncement,
  announcements = [],
}) {
  const [searchText, setSearchText] = useState('');

  const filteredAnnouncements = announcements.filter((item) => {
    const search = searchText.toLowerCase().trim();

    const matchesSearch =
      (item.title || '').toLowerCase().includes(search) ||
      (item.description || '').toLowerCase().includes(search) ||
      (item.location || '').toLowerCase().includes(search);

    const matchesType =
      !filters ||
      filters.type === 'Все' ||
      item.type === filters.type;

    const matchesCategory =
      !filters ||
      filters.category === 'Все' ||
      item.category === filters.category;

    const matchesLocation =
      !filters ||
      filters.location === 'Все' ||
      item.location === filters.location;

    return (
      matchesSearch &&
      matchesType &&
      matchesCategory &&
      matchesLocation
    );
  });

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>FINDIT</Text>
            <Text style={styles.subtitle}>
              Бюро находок кампуса
            </Text>
          </View>

          <View style={styles.profileCircle}>
            <Text style={styles.profileLetter}>S</Text>
          </View>
        </View>

        <Text style={styles.heading}>
          Найди то, что потерял
        </Text>

        <Text style={styles.description}>
          Объявления о потерянных и найденных вещах
        </Text>

        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Поиск объявлений..."
            placeholderTextColor="#94A3B8"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        <TouchableOpacity
          style={styles.filterButton}
          onPress={onOpenFilters}
        >
          <Text style={styles.filterIcon}>☷</Text>
          <Text style={styles.filterText}>Фильтры</Text>
          <Text style={styles.filterArrow}>›</Text>
        </TouchableOpacity>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Последние объявления
          </Text>

          <Text style={styles.count}>
            {filteredAnnouncements.length} найдено
          </Text>
        </View>

        {filteredAnnouncements.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>⌕</Text>

            <Text style={styles.emptyTitle}>
              Ничего не найдено
            </Text>

            <Text style={styles.emptyText}>
              Попробуй изменить запрос или параметры фильтрации.
            </Text>
          </View>
        ) : (
          filteredAnnouncements.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              activeOpacity={0.8}
              onPress={() => onOpenAnnouncement(item)}
            >
              {item.image ? (
                <Image
                  source={{ uri: item.image }}
                  style={styles.cardImage}
                  resizeMode="cover"
                />
              ) : (
                <View
                  style={[
                    styles.cardImage,
                    {
                      backgroundColor: item.color || '#DBEAFE',
                    },
                  ]}
                >
                  <Text style={styles.cardImageIcon}>▧</Text>
                </View>
              )}

              <View style={styles.cardContent}>
                <View
                  style={[
                    styles.typeBadge,
                    item.type === 'found'
                      ? styles.foundBadge
                      : styles.lostBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.typeText,
                      item.type === 'found'
                        ? styles.foundText
                        : styles.lostText,
                    ]}
                  >
                    {item.type === 'found' ? 'Найдено' : 'Потеряно'}
                  </Text>
                </View>

                <Text style={styles.cardTitle}>
                  {item.title}
                </Text>

                <Text
                  style={styles.cardDescription}
                  numberOfLines={2}
                >
                  {item.description}
                </Text>

                <View style={styles.cardFooter}>
                  <Text style={styles.location}>
                    ⌖ {item.location}
                  </Text>

                  <Text style={styles.date}>
                    {item.date}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 55,
    marginBottom: 30,
  },

  logo: {
    fontSize: 25,
    fontWeight: '800',
    color: '#1E40AF',
    letterSpacing: 2,
  },

  subtitle: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 3,
  },

  profileCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileLetter: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E40AF',
  },

  heading: {
    fontSize: 23,
    fontWeight: '700',
    color: '#1E293B',
  },

  description: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 7,
    marginBottom: 22,
  },

  searchContainer: {
    height: 50,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },

  searchIcon: {
    fontSize: 25,
    color: '#64748B',
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1E293B',
  },

  filterButton: {
    height: 46,
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  filterIcon: {
    fontSize: 20,
    color: '#1E40AF',
    marginRight: 10,
  },

  filterText: {
    flex: 1,
    color: '#1E293B',
    fontSize: 14,
    fontWeight: '600',
  },

  filterArrow: {
    fontSize: 25,
    color: '#64748B',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E293B',
  },

  count: {
    fontSize: 11,
    color: '#64748B',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 13,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  cardImage: {
    width: 82,
    height: 100,
    borderRadius: 10,
    marginRight: 12,
  },

  cardImageIcon: {
    fontSize: 35,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 100,
  },

  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },

  typeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 7,
  },

  foundBadge: {
    backgroundColor: '#DCFCE7',
  },

  lostBadge: {
    backgroundColor: '#FCE7F3',
  },

  typeText: {
    fontSize: 10,
    fontWeight: '600',
  },

  foundText: {
    color: '#15803D',
  },

  lostText: {
    color: '#BE185D',
  },

  cardTitle: {
    color: '#1E293B',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },

  cardDescription: {
    color: '#64748B',
    fontSize: 11,
    lineHeight: 16,
  },

  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 9,
  },

  location: {
    color: '#64748B',
    fontSize: 10,
  },

  date: {
    color: '#94A3B8',
    fontSize: 10,
  },

  emptyContainer: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginTop: 5,
  },

  emptyIcon: {
    fontSize: 35,
    color: '#94A3B8',
  },

  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginTop: 10,
  },

  emptyText: {
    color: '#64748B',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
});
