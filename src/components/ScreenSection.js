import React from 'react';
import { Text } from 'react-native';
import ScreenCard from './ScreenCard';

export default function ScreenSection({ title, children, styles }) {
  return (
    <ScreenCard style={styles.card}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </ScreenCard>
  );
}
