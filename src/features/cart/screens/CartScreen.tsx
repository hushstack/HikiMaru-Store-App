import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { X } from 'lucide-react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/StateViews';
import { QuantityStepper } from '@/components/shared/QuantityStepper';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { useCartStore, type CartItem } from '@/store/useCartStore';
import { colors, spacing, typography } from '@/theme';
import type { MainTabParamList, RootStackParamList } from '@/types/navigation';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Cart'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function CartScreen({ navigation }: Props) {
  const items = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.total());
  const increment = useCartStore((state) => state.increment);
  const decrement = useCartStore((state) => state.decrement);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <ScreenContainer contentStyle={styles.screen}>
      <Text style={styles.title}>My Cart</Text>
      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState title="Your cart is empty" message="Add grocery items to start checkout." />}
        renderItem={({ item }) => (
          <CartRow
            item={item}
            onPlus={() => increment(item.product.id)}
            onMinus={() => decrement(item.product.id)}
            onRemove={() => removeItem(item.product.id)}
          />
        )}
      />
      {items.length ? (
        <View style={styles.footer}>
          <Button
            title="Go to Checkout"
            onPress={() => navigation.navigate('Checkout')}
            style={styles.checkoutButton}
          />
          <View style={styles.totalPill}>
            <Text style={styles.totalPillText}>${total.toFixed(2)}</Text>
          </View>
        </View>
      ) : null}
    </ScreenContainer>
  );
}

function CartRow({
  item,
  onPlus,
  onMinus,
  onRemove,
}: {
  item: CartItem;
  onPlus: () => void;
  onMinus: () => void;
  onRemove: () => void;
}) {
  return (
    <View style={styles.row}>
      <Image source={{ uri: item.product.image }} style={styles.image} contentFit="contain" />
      <View style={styles.details}>
        <View style={styles.rowTop}>
          <View>
            <Text style={styles.name}>{item.product.name}</Text>
            <Text style={styles.amount}>{item.product.amount}</Text>
          </View>
          <TouchableOpacity onPress={onRemove} accessibilityLabel={`Remove ${item.product.name}`}>
            <X size={18} color={colors.textMuted} />
          </TouchableOpacity>
        </View>
        <View style={styles.rowBottom}>
          <QuantityStepper value={item.quantity} onPlus={onPlus} onMinus={onMinus} />
          <Text style={styles.price}>${(item.product.price * item.quantity).toFixed(2)}</Text>
        </View>
      </View>
    </View>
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
    flexDirection: 'row',
    padding: spacing.xl,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    gap: spacing.lg,
  },
  image: {
    width: 72,
    height: 72,
  },
  details: {
    flex: 1,
    gap: spacing.lg,
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  rowBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  footer: {
    position: 'absolute',
    left: spacing.xl,
    right: spacing.xl,
    bottom: spacing.xl,
  },
  checkoutButton: {
    height: 52,
  },
  totalPill: {
    position: 'absolute',
    right: spacing.lg,
    top: 14,
    backgroundColor: '#489E67',
    borderRadius: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  totalPillText: {
    color: colors.surface,
    fontSize: 10,
    fontWeight: '700',
  },
});
