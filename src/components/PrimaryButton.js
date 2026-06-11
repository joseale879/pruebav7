import React from 'react';
import { Pressable, Text } from 'react-native';

export default function PrimaryButton({ label, onPress, styles, align = 'center' }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryButton,
        pressed && styles.primaryButtonPressed,
        align === 'flex-start' && { alignSelf: 'flex-start' },
        align === 'stretch' && { alignSelf: 'stretch' },
      ]}
    >
      <Text style={styles.primaryButtonText}>{label}</Text>
    </Pressable>
  );
}
