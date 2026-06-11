import React from 'react';
import { Pressable, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';

export default function DrawerItem({ icon, label, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 18,
        marginHorizontal: 10,
        borderRadius: 16,
        backgroundColor: pressed ? '#eef5e6' : 'transparent',
      })}
    >
      <Ionicons name={icon} size={22} color={colors.dark} />
      <Text style={{ marginLeft: 14, fontWeight: '700', color: colors.dark }}>{label}</Text>
    </Pressable>
  );
}
