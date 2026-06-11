import React from 'react';
import { Text, View } from 'react-native';

export default function ScreenBanner({ styles, eyebrow, title, subtitle, stats = [] }) {
  return (
    <View style={styles.bannerCard}>
      {eyebrow ? <Text style={styles.bannerEyebrow}>{eyebrow}</Text> : null}
      <Text style={styles.bannerTitle}>{title}</Text>
      {subtitle ? <Text style={styles.bannerSubtitle}>{subtitle}</Text> : null}

      {stats.length > 0 ? (
        <View style={styles.bannerStatsRow}>
          {stats.slice(0, 3).map((stat) => (
            <View key={stat.label} style={styles.bannerStat}>
              <Text style={styles.bannerStatValue}>{stat.value}</Text>
              <Text style={styles.bannerStatLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}
