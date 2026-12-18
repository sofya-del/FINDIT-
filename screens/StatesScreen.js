
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView
} from 'react-native';

import ScreenTemplate from '../components/ScreenTemplate';
import COLORS from '../constants/colors';

const statuses = [
  {
    title: 'Активно',
    description: 'Объявление опубликовано и доступно пользователям.',
    color: '#16A34A',
    background: '#DCFCE7'
  },
  {
    title: 'На рассмотрении',
    description: 'Объявление ожидает проверки.',
    color: '#D97706',
    background: '#FEF3C7'
  },
  {
    title: 'Возвращено владельцу',
    description: 'Потерянная вещь нашла своего владельца.',
    color: '#2563EB',
    background: '#DBEAFE'
  },
  {
    title: 'Закрыто',
    description: 'Объявление больше неактуально.',
    color: '#64748B',
    background: '#E2E8F0'
  }
];

export default function StatesScreen() {
  return (
    <ScreenTemplate title="Состояния">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <Text style={styles.heading}>
          Статусы объявлений
        </Text>

        <Text style={styles.subtitle}>
          Здесь представлены возможные состояния объявлений FINDIT.
        </Text>

        {statuses.map((status, index) => (
          <View key={index} style={styles.card}>
            <View
              style={[
                styles.badge,
                { backgroundColor: status.background }
              ]}
            >
              <Text style={[
                styles.badgeText,
                { color: status.color }
              ]}>
                {status.title}
              </Text>
            </View>

            <Text style={styles.description}>
              {status.description}
            </Text>
          </View>
        ))}
      </ScrollView>
    </ScreenTemplate>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    paddingBottom: 30
  },
  heading: {
    fontSize: 21,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.secondaryText,
    lineHeight: 21,
    marginBottom: 20
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    marginBottom: 10
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600'
  },
  description: {
    fontSize: 14,
    color: COLORS.secondaryText,
    lineHeight: 20
  }
});
