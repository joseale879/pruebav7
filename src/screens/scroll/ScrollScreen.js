import React from 'react';
import { SafeAreaView } from 'react-native';
import styles from '../../styles/HomeScreenStyles';
import ScreenBanner from '../../components/ScreenBanner';
import HomeItemsList from '../home/components/HomeItemsList';
import useInfiniteItems from '../home/hooks/useInfiniteItems';

export default function ScrollScreen() {
  const { items, loading, loadMoreItems } = useInfiniteItems();

  return (
    <SafeAreaView style={styles.container}>
      <HomeItemsList
        styles={styles}
        items={items}
        loading={loading}
        loadMoreItems={loadMoreItems}
        headerComponent={
          <>
            <ScreenBanner
              styles={styles}
              eyebrow="Scroll Loading"
              title="Lista con carga progresiva"
              subtitle="Desliza hacia abajo para cargar mas elementos."
            />
          </>
        }
      />
    </SafeAreaView>
  );
}
