import { FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SlidersHorizontal } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Header } from '@/components/layout/Header';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { ProductCard } from '@/features/home/components/ProductCard';
import { categories, getProductsByCategory } from '@/features/home/mock';
import { useCartStore } from '@/store/useCartStore';
import { colors, spacing } from '@/theme';
import type { RootStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'CategoryProducts'>;

export function CategoryProductsScreen({ navigation, route }: Props) {
  const addItem = useCartStore((state) => state.addItem);
  const category = categories.find((item) => item.id === route.params.categoryId);
  const data = getProductsByCategory(route.params.categoryId);

  return (
    <ScreenContainer contentStyle={styles.screen}>
      <Header
        title={category?.name.replace('\n', ' ') ?? 'Products'}
        onBack={navigation.goBack}
        right={
          <TouchableOpacity onPress={() => navigation.navigate('Filters')} accessibilityLabel="Open filters">
            <SlidersHorizontal size={21} color={colors.text} />
          </TouchableOpacity>
        }
      />
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No products in this category yet.</Text>}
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
  list: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  row: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  empty: {
    color: colors.textMuted,
    textAlign: 'center',
    padding: spacing.xl,
  },
});
