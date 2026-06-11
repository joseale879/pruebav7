import React from 'react';
import { View } from 'react-native';
import ScreenBanner from '../../../components/ScreenBanner';

export default function DetailInfoCard({ styles }) {
  return (
    <View style={styles.sectionCard}>
      <ScreenBanner
        styles={styles}
        eyebrow="Stack Navigation"
        title="Detalle"
        subtitle="Pantalla de detalle para navegar desde Home y volver facilmente."
      />
    </View>
  );
}
