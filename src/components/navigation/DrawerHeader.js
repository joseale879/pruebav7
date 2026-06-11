import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';

export default function DrawerHeader() {
  return (
    <View
      style={{
        backgroundColor: colors.primary,
        height: 190,
        alignItems: 'center',
        justifyContent: 'center',
        borderBottomRightRadius: 28,
      }}
    >
      <View
        style={{
          width: 74,
          height: 74,
          borderRadius: 37,
          backgroundColor: 'rgba(255,255,255,0.22)',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 14,
        }}
      >
        <Ionicons name="person" size={40} color="#ffffff" />
      </View>
      <Text style={{ color: '#ffffff', fontSize: 18, fontWeight: '800' }}>React Native Demo</Text>
      <Text style={{ color: 'rgba(255,255,255,0.85)', marginTop: 6 }}>Drawer, Tabs y Stack</Text>
    </View>
  );
}
