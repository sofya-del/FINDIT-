
import React from 'react';

import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import COLORS from '../../constants/colors';

export default function AppBottomSheet({
  visible,
  onClose,
  title,
  children
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable
          style={styles.backdrop}
          onPress={onClose}
        />

        <Pressable
          style={styles.sheet}
          onPress={(event) => event.stopPropagation()}
        >
          {/* Индикатор панели */}
          <View style={styles.indicator} />

          {/* Заголовок */}
          <View style={styles.header}>
            <Text style={styles.title}>
              {title}
            </Text>

            <Pressable
              onPress={onClose}
              style={styles.closeButton}
              hitSlop={10}
            >
              <Ionicons
                name="close"
                size={24}
                color={COLORS.text || '#222222'}
              />
            </Pressable>
          </View>

          {/* Содержимое панели */}
          <View style={styles.content}>
            {children}
          </View>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end'
  },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)'
  },

  sheet: {
    width: '100%',
    backgroundColor: COLORS.white || '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 30,
    minHeight: 180
  },

  indicator: {
    width: 40,
    height: 5,
    borderRadius: 10,
    backgroundColor: '#D5D5D5',
    alignSelf: 'center',
    marginBottom: 18
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18
  },

  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text || '#222222'
  },

  closeButton: {
    padding: 4
  },

  content: {
    width: '100%'
  }
});
