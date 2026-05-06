import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { ChevronRight } from 'lucide-react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/StateViews';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { useCartStore } from '@/store/useCartStore';
import { useFavoriteStore } from '@/store/useFavoriteStore';
import { colors, spacing, typography } from '@/theme';
import type { Product } from '@/features/home/types';
import type { MainTabParamList, RootStackParamList } from '@/types/navigation';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Favourite'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function FavoritesScreen({ navigation }: Props) {
  const favorites = useFavoriteStore((state) => state.favorites);
  const addItem = useCartStore((state) => state.addItem);

  return (
    <ScreenContainer contentStyle={styles.screen}>
      <Text style={styles.title}>Favourite</Text>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState title="No favourites yet" message="Tap the heart on a product to save it here." />}
        renderItem={({ item }) => (
          <FavoriteRow product={item} onPress={() => navigation.navigate('ProductDetail', { productId: item.id })} />
        )}
      />
      {favorites.length ? (
        <Button
          title="Add All To Cart"
          onPress={() => favorites.forEach(addItem)}
          style={styles.footer}
        />
      ) : null}
    </ScreenContainer>
  );
}

function FavoriteRow({ product, onPress }: { product: Product; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.row}>
      <Image source={{ uri: product.image }} style={styles.image} contentFit="contain" />
      <View style={styles.info}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.amount}>{product.amount}</Text>
      </View>
      <Text style={styles.price}>${product.price.toFixed(2)}</Text>
      <ChevronRight size={18} color={colors.text} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  title: {
    ...typography.body,
    color: colors.text,
    fontWeight: '700',
    textAlign: 'center',
    paddingVertical: spacing.xl,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  list: {
    flexGrow: 1,
    paddingBottom: 120,
  },
  row: {
    minHeight: 94,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    gap: spacing.lg,
  },
  image: {
    width: 52,
    height: 64,
  },
  info: {
    flex: 1,
  },
  name: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  amount: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  price: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  footer: {
    position: 'absolute',
    left: spacing.xl,
    right: spacing.xl,
    bottom: 90,
  },
});
