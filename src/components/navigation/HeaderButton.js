import React from 'react';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';

export default function HeaderButton({ icon, label, onPress, align = 'left' }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        marginLeft: align === 'left' ? 14 : 0,
        marginRight: align === 'right' ? 14 : 0,
        padding: 6,
        opacity: pressed ? 0.7 : 1,
      })}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Ionicons name={icon} size={26} color={colors.dark} />
    </Pressable>
  );
}
