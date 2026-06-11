import React from 'react';
import { View, Text } from 'react-native';
import PrimaryButton from '../../../components/PrimaryButton';

export default function DetailActions({ styles, onBack }) {
  return (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>Navegacion</Text>
      <PrimaryButton label="Volver" onPress={onBack} styles={styles} align="stretch" />
    </View>
  );
}
