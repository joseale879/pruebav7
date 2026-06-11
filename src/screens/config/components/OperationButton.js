import React from 'react';
import { Pressable, Text } from 'react-native';

export default function OperationButton({ operation, onPress, styles }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.opButton, operation.color, pressed && styles.opButtonPressed]}
    >
      <Text style={styles.opSymbol}>{operation.symbol}</Text>
      <Text style={styles.opLabel}>{operation.label}</Text>
    </Pressable>
  );
}
