
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';

export default function DetailsScreen({ item, onBack }) {
  if (!item) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>
          Объявление не найдено
        </Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.backText}>
            Вернуться назад
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isFound = item.type === 'found' || item.type === 'Найдено';

  const handleContact = () => {
    Alert.alert(
      'Связаться с автором',
      'Возможность отправлять сообщения появится на следующем этапе разработки.'
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backText}>‹ Назад</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Объявление
        </Text>

        <View style={{ width: 55 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {item.image ? (
          <Image
            source={{ uri: item.image }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View
            style={[
              styles.image,
              {
                backgroundColor: item.color || '#DBEAFE',
              },
            ]}
          >
            <Text style={styles.imageIcon}>▧</Text>
          </View>
        )}

        <View style={styles.content}>
          <View
            style={[
              styles.badge,
              isFound ? styles.foundBadge : styles.lostBadge,
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                isFound ? styles.foundText : styles.lostText,
              ]}
            >
              {isFound ? 'Найдено' : 'Потеряно'}
            </Text>
          </View>

          <Text style={styles.title}>
            {item.title}
          </Text>

          <Text style={styles.sectionTitle}>
            Описание
          </Text>

          <Text style={styles.description}>
            {item.description}
          </Text>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>⌖</Text>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Место</Text>
                <Text style={styles.infoValue}>
                  {item.location}
                </Text>
              </View>
            </View>

            <View style={styles.separator} />

            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>▤</Text>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Категория</Text>
                <Text style={styles.infoValue}>
                  {item.category}
                </Text>
              </View>
            </View>

            <View style={styles.separator} />

            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>◷</Text>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>
                  Дата публикации
                </Text>

                <Text style={styles.infoValue}>
                  {item.date}
                </Text>
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={styles.contactButton}
            onPress={handleContact}
          >
            <Text style={styles.contactButtonText}>
              Связаться с автором
            </Text>
          </TouchableOpacity>

          <Text style={styles.note}>
            FINDIT — бюро находок кампуса
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: 55,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  backText: {
    color: '#1E40AF',
    fontSize: 15,
    fontWeight: '600',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },

  image: {
    height: 260,
    width: 'auto',
    marginHorizontal: 20,
    borderRadius: 16,
    backgroundColor: '#DBEAFE',
  },

  imageIcon: {
    fontSize: 75,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 260,
  },

  content: {
    padding: 20,
  },

  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 7,
    marginBottom: 13,
  },

  foundBadge: {
    backgroundColor: '#DCFCE7',
  },

  lostBadge: {
    backgroundColor: '#FCE7F3',
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },

  foundText: {
    color: '#15803D',
  },

  lostText: {
    color: '#BE185E',
  },

  title: {
    fontSize: 23,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 22,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 9,
  },

  description: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 22,
    marginBottom: 22,
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
  },

  infoIcon: {
    fontSize: 23,
    color: '#1E40AF',
    width: 40,
  },

  infoContent: {
    flex: 1,
  },

  infoLabel: {
    fontSize: 11,
    color: '#94A3B8',
    marginBottom: 4,
  },

  infoValue: {
    fontSize: 14,
    color: '#1E293B',
    fontWeight: '600',
  },

  separator: {
    height: 1,
    backgroundColor: '#E2E8F0',
  },

  contactButton: {
    backgroundColor: '#1E40AF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 22,
  },

  contactButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  note: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 20,
    marginBottom: 25,
  },

  backButton: {
    backgroundColor: '#1E40AF',
    padding: 14,
    borderRadius: 12,
    margin: 20,
  },
});
