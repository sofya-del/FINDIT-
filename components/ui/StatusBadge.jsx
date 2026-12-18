
import React from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

const STATUS_CONFIG = {
  pending: {
    title: 'На рассмотрении',
    backgroundColor: '#FFF4D6',
    textColor: '#B7791F'
  },

  in_progress: {
    title: 'В процессе',
    backgroundColor: '#E5EDFF',
    textColor: '#4056A1'
  },

  completed: {
    title: 'Завершено',
    backgroundColor: '#DDF5E7',
    textColor: '#218653'
  },

  cancelled: {
    title: 'Отменено',
    backgroundColor: '#FDE2E2',
    textColor: '#C53030'
  }
};

export function getStatusConfig(status) {
  return STATUS_CONFIG[status] || {
    title: 'Неизвестно',
    backgroundColor: '#EEEEEE',
    textColor: '#666666'
  };
}

export default function StatusBadge({ status }) {
  const config = getStatusConfig(status);

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: config.backgroundColor }
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: config.textColor }
        ]}
      >
        {config.title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 100
  },

  text: {
    fontSize: 12,
    fontWeight: '700'
  }
});
