
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import COLORS from '../../constants/colors';

export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  icon,
  isPassword = false,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  ...restProps
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const getBorderColor = () => {
    if (error) {
      return COLORS.error || '#DC2626';
    }

    if (isFocused) {
      return COLORS.primary || '#4056A1';
    }

    return COLORS.border || '#D9DDE5';
  };

  return (
    <View style={styles.container}>
      {label && (
        <Text style={styles.label}>
          {label}
        </Text>
      )}

      <View
        style={[
          styles.inputContainer,
          {
            borderColor: getBorderColor(),
            backgroundColor: COLORS.white || '#FFFFFF'
          },
          multiline && styles.multilineContainer
        ]}
      >
        {icon && (
          <View style={styles.leftIcon}>
            {typeof icon === 'string' ? (
              <Ionicons
                name={icon}
                size={20}
                color={COLORS.secondaryText || '#777777'}
              />
            ) : (
              icon
            )}
          </View>
        )}

        <TextInput
          style={[
            styles.input,
            multiline && styles.multilineInput
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.secondaryText || '#999999'}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
          secureTextEntry={isPassword && !isPasswordVisible}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          textAlignVertical={multiline ? 'top' : 'center'}
          {...restProps}
        />

        {isPassword && (
          <TouchableOpacity
            style={styles.passwordButton}
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
          >
            <Ionicons
              name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
              size={21}
              color={COLORS.secondaryText || '#777777'}
            />
          </TouchableOpacity>
        )}
      </View>

      {error ? (
        <Text style={styles.errorText}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 16
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text || '#222222',
    marginBottom: 8
  },

  inputContainer: {
    minHeight: 48,
    borderWidth: 1.5,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14
  },

  leftIcon: {
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },

  input: {
    flex: 1,
    minHeight: 46,
    fontSize: 14,
    color: COLORS.text || '#222222',
    paddingVertical: 10
  },

  multilineContainer: {
    alignItems: 'flex-start',
    minHeight: 110,
    paddingTop: 10
  },

  multilineInput: {
    minHeight: 90,
    textAlignVertical: 'top'
  },

  passwordButton: {
    padding: 5,
    marginLeft: 8
  },

  errorText: {
    color: COLORS.error || '#DC2626',
    fontSize: 12,
    marginTop: 5
  }
});
