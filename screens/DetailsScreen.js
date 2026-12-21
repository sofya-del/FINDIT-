
import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Image,
  ActivityIndicator,
} from 'react-native';

const STATUSES = [
  { value: 'active', label: 'Активно' },
  { value: 'in_progress', label: 'В процессе' },
  { value: 'resolved', label: 'Решено' },
];

const STATUS_LABELS = {
  active: 'Активно',
  in_progress: 'В процессе',
  resolved: 'Решено',
};

export default function DetailsScreen({
  item,
  onBack,
  onUpdateAnnouncement,
}) {
  const [isUpdating, setIsUpdating] = useState(false);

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

  const isFound =
    item.type === 'found' || item.type === 'Найдено';

  const status = item.status || 'active';

  const handleContact = () => {
    const contact = item.contact || {};

    Alert.alert(
      'Контакты автора',
      `Имя: ${contact.name || 'Не указано'}\nТелефон: ${contact.phone || 'Не указан'}\nEmail: ${contact.email || 'Не указан'}`
    );
  };

  const handleChangeStatus = () => {
    if (isUpdating) return;

    Alert.alert(
      'Изменить статус',
      'Выберите новый статус объявления',
      [
        ...STATUSES
          .filter((statusItem) => statusItem.value !== status)
          .map((statusItem) => ({
            text: statusItem.label,
            onPress: () => updateStatus(statusItem.value),
          })),
        {
          text: 'Отмена',
          style: 'cancel',
        },
      ]
    );
  };

  const updateStatus = async (newStatus) => {
    if (!onUpdateAnnouncement) {
      Alert.alert(
        'Ошибка',
        'Функция обновления объявления не подключена.'
      );
      return;
    }

    setIsUpdating(true);

    try {
      const result = await onUpdateAnnouncement(item.id, {
        status: newStatus,
      });

      if (result && result.success) {
        Alert.alert(
          'Готово!',
          'Статус объявления успешно изменён.'
        );
      } else {
        Alert.alert(
          'Ошибка',
          result?.message || 'Не удалось изменить статус.'
        );
      }
    } catch (error) {
      Alert.alert(
        'Ошибка',
        'Не удалось сохранить новый статус.'
      );
    } finally {
      setIsUpdating(false);
    }
  };

  const address = item.address || {};
  const coordinates = item.coordinates || {};
  const history = item.statusHistory || [];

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
            <Text style={styles.sectionTitle}>
              Информация
            </Text>

            <InfoRow label="Место" value={item.location} />
            <InfoRow label="Категория" value={item.category} />
            <InfoRow label="Дата публикации" value={item.date} />
            <InfoRow
              label="Приоритет"
              value={item.priority || 'Обычный'}
            />

            <View style={styles.separator} />

            <Text style={styles.sectionTitle}>
              Адрес
            </Text>

            <InfoRow
              label="Корпус"
              value={address.building}
            />
            <InfoRow
              label="Этаж"
              value={address.floor}
            />
            <InfoRow
              label="Кабинет"
              value={address.room}
            />
            <InfoRow
              label="Дополнительно"
              value={address.details}
            />

            <View style={styles.separator} />

            <Text style={styles.sectionTitle}>
              Координаты
            </Text>

            <InfoRow
              label="Широта"
              value={coordinates.latitude}
            />
            <InfoRow
              label="Долгота"
              value={coordinates.longitude}
            />

            <View style={styles.separator} />

            <Text style={styles.sectionTitle}>
              Автор объявления
            </Text>

            <InfoRow
              label="Имя"
              value={item.contact?.name}
            />
            <InfoRow
              label="Телефон"
              value={item.contact?.phone}
            />
            <InfoRow
              label="Email"
              value={item.contact?.email}
            />
          </View>

          <View style={styles.statusCard}>
            <Text style={styles.sectionTitle}>
              Текущий статус
            </Text>

            <Text style={styles.statusValue}>
              {STATUS_LABELS[status] || status}
            </Text>

            <TouchableOpacity
              style={styles.changeButton}
              onPress={handleChangeStatus}
              disabled={isUpdating}
            >
              {isUpdating ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.changeButtonText}>
                  Изменить статус
                </Text>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.historyCard}>
            <Text style={styles.sectionTitle}>
              История статусов
            </Text>

            {history.length === 0 ? (
              <Text style={styles.emptyText}>
                История пока пуста.
              </Text>
            ) : (
              history.map((entry, index) => (
                <View
                  key={`${entry.date || 'history'}-${index}`}
                  style={styles.historyItem}
                >
                  <View style={styles.historyDot} />

                  <View style={styles.historyContent}>
                    <Text style={styles.historyStatus}>
                      {STATUS_LABELS[entry.status] ||
                        entry.status ||
                        'Статус изменён'}
                    </Text>

                    <Text style={styles.historyDate}>
                      {entry.date || 'Дата не указана'}
                    </Text>
                  </View>
                </View>
              ))
            )}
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

function InfoRow({ label, value }) {
  const displayValue =
    value === null || value === undefined || value === ''
      ? 'Не указано'
      : String(value);

  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>
        {label}
      </Text>

      <Text style={styles.infoValue}>
        {displayValue}
      </Text>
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
    marginBottom: 12,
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
    marginBottom: 16,
  },

  infoRow: {
    paddingVertical: 9,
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
    marginVertical: 14,
  },

  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },

  statusValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F766E',
    marginBottom: 14,
  },

  changeButton: {
    backgroundColor: '#1E40AF',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  changeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },

  historyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 10,
  },

  historyDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#0F766E',
    marginTop: 5,
    marginRight: 12,
  },

  historyContent: {
    flex: 1,
  },

  historyStatus: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },

  historyDate: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },

  emptyText: {
    fontSize: 13,
    color: '#94A3B8',
  },

  contactButton: {
    backgroundColor: '#1E40AF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 6,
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
