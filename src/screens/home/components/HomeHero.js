import React from 'react';
import { Text } from 'react-native';
import ScreenBanner from '../../../components/ScreenBanner';

export default function HomeHero({ styles }) {
  return (
    <ScreenBanner
      styles={styles}
      eyebrow="Inicio"
      title="Android e iOS"
      subtitle="En esta app encontraras botones, modal, dropdown, calculadora, scroll loading y navegacion, todo compatible con Android e iOS."
      stats={[
        { value: '6', label: 'temas' },
        { value: '2', label: 'plataformas' },
        { value: '1', label: 'app' },
      ]}
    />
  );
}
