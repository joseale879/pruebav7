import React from 'react';
import { Pressable, Text } from 'react-native';

export default function ActionButton({ label, description, onPress, styles }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.actionButton, pressed && styles.actionButtonPressed]}
    >
      <Text style={styles.actionButtonText}>{label}</Text>
      {description ? <Text style={styles.actionButtonNote}>{description}</Text> : null}
    </Pressable>
  );
}
