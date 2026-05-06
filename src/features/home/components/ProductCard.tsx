import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Plus } from 'lucide-react-native';
import { AnimatedPressable } from '@/components/ui/AnimatedPressable';
import { Card } from '@/components/ui/Card';
import { colors, radius, spacing } from '@/theme';
import type { Product } from '../types';

type ProductCardProps = {
  product: Product;
  onPress: (product: Product) => void;
  onAdd: (product: Product) => void;
};

export const ProductCard = memo(function ProductCard({
  product,
  onPress,
  onAdd,
}: ProductCardProps) {
  return (
    <AnimatedPressable onPress={() => onPress(product)} style={styles.pressable}>
      <Card style={styles.card}>
        <View style={styles.imageFrame}>
          <Image source={{ uri: product.image }} style={styles.image} contentFit="cover" />
        </View>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.amount} numberOfLines={1}>
          {product.amount}
        </Text>
        <View style={styles.bottom}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <AnimatedPressable
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name} to cart`}
            onPress={(event) => {
              event.stopPropagation();
              onAdd(product);
            }}
            style={styles.add}
            pressedScale={0.9}
          >
            <Plus size={22} color={colors.surface} />
          </AnimatedPressable>
        </View>
      </Card>
    </AnimatedPressable>
  );
});

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
  },
  card: {
    minHeight: 188,
    padding: spacing.md,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: radius.sm,
  },
  imageFrame: {
    width: '100%',
    height: 82,
    marginBottom: spacing.sm,
    overflow: 'hidden',
    borderRadius: radius.sm,
    backgroundColor: '#FAFAFA',
  },
  name: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
    minHeight: 34,
  },
  amount: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  bottom: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  add: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
