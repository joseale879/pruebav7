import React from 'react';
import { Text, View } from 'react-native';

export default function DetailHighlightsList({ styles, items }) {
  return (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>Lo que demuestra</Text>
      <View style={styles.list}>
        {items.map((item) => (
          <Text key={item} style={styles.listItem}>
            - {item}
          </Text>
        ))}
      </View>
    </View>
  );
}
