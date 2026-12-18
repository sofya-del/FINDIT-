
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable
} from 'react-native';

import COLORS from '../constants/colors';

export default function ScreenTemplate({
  title,
  buttonText,
  onButtonPress
}) {

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        {title}
      </Text>

      {buttonText && (

        <Pressable
          style={styles.button}
          onPress={onButtonPress}
        >

          <Text style={styles.buttonText}>
            {buttonText}
          </Text>

        </Pressable>

      )}

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 25,
  },

  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },

  buttonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },

});
