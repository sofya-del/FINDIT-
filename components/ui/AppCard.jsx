
import React from 'react';

import {
  View,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import COLORS from '../../constants/colors';

export default function AppCard({
  children,
  onPress,
  style
}) {
  if (onPress) {
    return (
      <TouchableOpacity
        style={[styles.card, style]}
        onPress={onPress}
        activeOpacity={0.85}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white || '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3
  }
});
