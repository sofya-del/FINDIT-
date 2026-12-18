
import React, { useMemo, useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image
} from 'react-native';

import COLORS from '../constants/colors';

const DEFAULT_LOCATIONS = [
  'Библиотека',
  'Корпус А',
  'Столовая'
];

export default function MapScreen({
  announcements = [],
  onOpenAnnouncement,
}) {
  const [selectedLocation, setSelectedLocation] = useState('Все места');

  const locations = useMemo(() => {
    const savedLocations = announcements
      .map((item) => item.location)
      .filter((location) => location && location.trim() !== '');

    return [
      'Все места',
      ...new Set([...DEFAULT_LOCATIONS, ...savedLocations]),
    ];
  }, [announcements]);

  const filteredAnnouncements =
    selectedLocation === 'Все места'
      ? announcements
      : announcements.filter(
          (item) => item.location === selectedLocation
        );

  const getTypeLabel = (type) => {
    return type === 'lost' || type === 'Потеряно'
      ? 'Потеряно'
      : 'Найдено';
  };

  const getTypeColor = (type) => {
    return type === 'lost' || type === 'Потеряно'
      ? '#F59E0B'
      : '#16A34A';
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Карта кампуса</Text>

      <Text style={styles.subtitle}>
        Выберите место, чтобы посмотреть объявления
      </Text>

      <View style={styles.map}>
        <View style={styles.mapRoadVertical} />
        <View style={styles.mapRoadHorizontal} />

        <TouchableOpacity
          style={[
            styles.locationCard,
            styles.library,
            selectedLocation === 'Библиотека' && styles.selectedLocation,
          ]}
          onPress={() => setSelectedLocation('Библиотека')}
        >
          <Text style={styles.locationEmoji}>📚</Text>
          <Text style={styles.locationName}>Библиотека</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.locationCard,
            styles.building,
            selectedLocation === 'Корпус А' && styles.selectedLocation,
          ]}
          onPress={() => setSelectedLocation('Корпус А')}
        >
          <Text style={styles.locationEmoji}>🏫</Text>
          <Text style={styles.locationName}>Корпус А</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.locationCard,
            styles.canteen,
            selectedLocation === 'Столовая' && styles.selectedLocation,
          ]}
          onPress={() => setSelectedLocation('Столовая')}
        >
          <Text style={styles.locationEmoji}>🍽️</Text>
          <Text style={styles.locationName}>Столовая</Text>
        </TouchableOpacity>

        <View style={styles.mapLabel}>
          <Text style={styles.mapLabelText}>СХЕМА КАМПУСА</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Места кампуса</Text>

      <View style={styles.locationsList}>
        {locations.map((location) => {
          const count =
            location === 'Все места'
              ? announcements.length
              : announcements.filter(
                  (item) => item.location === location
                ).length;

          return (
            <TouchableOpacity
              key={location}
              style={[
                styles.locationButton,
                selectedLocation === location &&
                  styles.activeLocationButton,
              ]}
              onPress={() => setSelectedLocation(location)}
            >
              <Text
                style={[
                  styles.locationButtonText,
                  selectedLocation === location &&
                    styles.activeLocationButtonText,
                ]}
              >
                {location}
              </Text>

              <Text
                style={[
                  styles.locationCount,
                  selectedLocation === location &&
                    styles.activeLocationButtonText,
                ]}
              >
                {count}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.announcementsHeader}>
        <Text style={styles.sectionTitle}>
          Объявления
        </Text>

        <Text style={styles.resultCount}>
          {filteredAnnouncements.length}
        </Text>
      </View>

      {filteredAnnouncements.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyEmoji}>🔎</Text>

          <Text style={styles.emptyTitle}>
            Здесь пока нет объявлений
          </Text>

          <Text style={styles.emptyText}>
            Попробуйте выбрать другое место или создать объявление.
          </Text>
        </View>
      ) : (
        filteredAnnouncements.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.announcementCard}
            onPress={() => onOpenAnnouncement(item)}
            activeOpacity={0.8}
          >
            <View style={styles.announcementTop}>
              <Text
                style={[
                  styles.typeBadge,
                  {
                    color: getTypeColor(item.type),
                    backgroundColor:
                      item.type === 'lost' || item.type === 'Потеряно'
                        ? '#FEF3C7'
                        : '#DCFCE7',
                  },
                ]}
              >
                {getTypeLabel(item.type)}
              </Text>

              <Text style={styles.date}>
                {item.date}
              </Text>
            </View>

            {item.image ? (
              <Image
                source={{ uri: item.image }}
                style={styles.announcementImage}
                resizeMode="cover"
                onError={(error) => {
                  console.log(
                    'Ошибка загрузки фото на карте:',
                    error.nativeEvent
                  );
                }}
              />
            ) : null}

            <Text style={styles.announcementTitle}>
              {item.title}
            </Text>

            <Text
              style={styles.announcementDescription}
              numberOfLines={2}
            >
              {item.description}
            </Text>

            <View style={styles.announcementBottom}>
              <Text style={styles.announcementLocation}>
                📍 {item.location}
              </Text>

              <Text style={styles.detailsLink}>
                Подробнее →
              </Text>
            </View>
          </TouchableOpacity>
        ))
      )}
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
    paddingBottom: 35,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 12,
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.secondaryText,
    marginTop: 7,
    marginBottom: 20,
  },

  map: {
    height: 310,
    backgroundColor: '#E8F0E8',
    borderRadius: 22,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#D5E2D5',
  },

  mapRoadVertical: {
    position: 'absolute',
    width: 35,
    height: '120%',
    backgroundColor: '#FFFFFF',
    left: '48%',
    top: '-10%',
    transform: [{ rotate: '12deg' }],
  },

  mapRoadHorizontal: {
    position: 'absolute',
    height: 32,
    width: '120%',
    backgroundColor: '#FFFFFF',
    top: '48%',
    left: '-10%',
    transform: [{ rotate: '-8deg' }],
  },

  locationCard: {
    position: 'absolute',
    width: 112,
    height: 82,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#DCE5E9',
    elevation: 3,
  },

  library: {
    top: 28,
    left: 18,
  },

  building: {
    top: 115,
    right: 18,
  },

  canteen: {
    bottom: 25,
    left: 25,
  },

  selectedLocation: {
    borderColor: COLORS.primary,
    backgroundColor: '#EFF6FF',
    borderWidth: 3,
  },

  locationEmoji: {
    fontSize: 25,
    marginBottom: 5,
  },

  locationName: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
  },

  mapLabel: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },

  mapLabelText: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.secondaryText,
    letterSpacing: 1,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 25,
    marginBottom: 13,
  },

  locationsList: {
    gap: 9,
  },

  locationButton: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  activeLocationButton: {
    backgroundColor: '#EFF6FF',
    borderColor: COLORS.primary,
  },

  locationButtonText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },

  activeLocationButtonText: {
    color: COLORS.primary,
  },

  locationCount: {
    color: COLORS.secondaryText,
    fontSize: 13,
    fontWeight: '600',
  },

  announcementsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  resultCount: {
    marginTop: 12,
    color: COLORS.secondaryText,
    fontSize: 13,
  },

  emptyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  emptyEmoji: {
    fontSize: 32,
    marginBottom: 10,
  },

  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
  },

  emptyText: {
    fontSize: 13,
    color: COLORS.secondaryText,
    textAlign: 'center',
    marginTop: 7,
    lineHeight: 19,
  },

  announcementCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  announcementTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 11,
  },

  typeBadge: {
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 7,
    overflow: 'hidden',
  },

  date: {
    color: COLORS.secondaryText,
    fontSize: 11,
  },

  announcementImage: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#DBEAFE',
  },

  announcementTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
  },

  announcementDescription: {
    color: COLORS.secondaryText,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },

  announcementBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },

  announcementLocation: {
    color: COLORS.secondaryText,
    fontSize: 12,
  },

  detailsLink: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },
});
