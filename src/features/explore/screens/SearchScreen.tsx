import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Header } from '@/components/layout/Header';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { SearchBar } from '@/components/shared/SearchBar';
import { ProductCard } from '@/features/home/components/ProductCard';
import { products } from '@/features/home/mock';
import { useCartStore } from '@/store/useCartStore';
import { colors, spacing } from '@/theme';
import type { RootStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Search'>;

export function SearchScreen({ navigation }: Props) {
  const [query, setQuery] = useState('Egg');
  const addItem = useCartStore((state) => state.addItem);
  const data = useMemo(
    () => products.filter((product) => product.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <ScreenContainer contentStyle={styles.screen}>
      <Header onBack={navigation.goBack} />
      <View style={styles.search}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          onFilterPress={() => navigation.navigate('Filters')}
          showClear
        />
      </View>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
            onAdd={addItem}
          />
        )}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  search: {
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },
  list: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
  },
  row: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
});
