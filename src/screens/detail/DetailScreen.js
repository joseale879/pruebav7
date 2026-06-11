import React from 'react';
import { SafeAreaView, ScrollView } from 'react-native';
import styles from '../../styles/DetailScreenStyles';
import { routes } from '../../constants/routes';
import DetailInfoCard from './components/DetailInfoCard';
import DetailHighlightsList from './components/DetailHighlightsList';
import DetailActions from './components/DetailActions';
import { detailHighlights } from './constants/detailHighlights';
import useDetailNavigation from './hooks/useDetailNavigation';

export default function DetailScreen({ navigation }) {
  const { goBack } = useDetailNavigation(navigation, routes.home);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <DetailInfoCard styles={styles} />
        <DetailHighlightsList styles={styles} items={detailHighlights} />
        <DetailActions styles={styles} onBack={goBack} />
      </ScrollView>
    </SafeAreaView>
  );
}
