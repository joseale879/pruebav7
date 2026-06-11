import React from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import { MAX_ITEMS } from '../hooks/useInfiniteItems';

function HomeItem({ item, styles }) {
  return (
    <View style={styles.listItem}>
      <Text style={styles.listItemTitle}>{item.title}</Text>
      <Text style={styles.listItemSubtitle}>{item.subtitle}</Text>
    </View>
  );
}

function HomeFooter({ styles, loading, items }) {
  return (
    <View style={styles.footer}>
      {loading ? (
        <>
          <ActivityIndicator size="small" color="#7cb342" />
          <Text style={styles.footerText}>Cargando mas elementos...</Text>
        </>
      ) : (
        <Text style={styles.footerText}>
          {items.length >= MAX_ITEMS ? 'No hay mas elementos por cargar' : 'Toca mas abajo para continuar'}
        </Text>
      )}
    </View>
  );
}

export default function HomeItemsList({ styles, items, loading, loadMoreItems, headerComponent }) {
  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      onEndReached={loadMoreItems}
      onEndReachedThreshold={0.25}
      ListHeaderComponent={headerComponent}
      renderItem={({ item }) => <HomeItem item={item} styles={styles} />}
      ListFooterComponent={<HomeFooter styles={styles} loading={loading} items={items} />}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    />
  );
}
