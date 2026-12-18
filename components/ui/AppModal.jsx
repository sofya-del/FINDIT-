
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

export default function AppModal({
  visible,
  onClose,
  title,
  children
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        style={styles.backdrop}
        onPress={onClose}
      >
        <Pressable
          style={styles.modal}
          onPress={(event) => event.stopPropagation()}
        >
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

          <View style={styles.content}>
            {children}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },

  modal: {
    width: '100%',
    maxWidth: 450,
    backgroundColor: COLORS.white || '#FFFFFF',
    borderRadius: 20,
    padding: 20
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16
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
