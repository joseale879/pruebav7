import { useEffect, useRef, useState } from 'react';

const PAGE_SIZE = 12;
export const MAX_ITEMS = 1000;

export default function useInfiniteItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const timeoutRef = useRef(null);

  const loadMoreItems = () => {
    if (loading || items.length >= MAX_ITEMS) return;

    setLoading(true);
    timeoutRef.current = setTimeout(() => {
      setItems((currentItems) => {
        const startIndex = currentItems.length + 1;
        const newItems = Array.from({ length: PAGE_SIZE }, (_, index) => ({
          id: String(startIndex + index),
          title: `Elemento ${startIndex + index}`,
          subtitle: 'Scroll Loading con FlatList',
        }));

        return [...currentItems, ...newItems];
      });
      setLoading(false);
    }, 900);
  };

  useEffect(() => {
    loadMoreItems();

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    items,
    loading,
    loadMoreItems,
  };
}
