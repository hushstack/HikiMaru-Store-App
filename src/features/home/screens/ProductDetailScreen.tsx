import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { ChevronDown, ChevronRight, Heart, Share2, Star } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Header } from '@/components/layout/Header';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { Button } from '@/components/ui/Button';
import { QuantityStepper } from '@/components/shared/QuantityStepper';
import { getProductById } from '@/features/home/mock';
import { useCartStore } from '@/store/useCartStore';
import { useFavoriteStore } from '@/store/useFavoriteStore';
import { colors, spacing, typography } from '@/theme';
import type { RootStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

export function ProductDetailScreen({ navigation, route }: Props) {
  const product = getProductById(route.params.productId);
  const addItem = useCartStore((state) => state.addItem);
  const toggleFavorite = useFavoriteStore((state) => state.toggleFavorite);
  const isFavorite = useFavoriteStore((state) =>
    product ? state.isFavorite(product.id) : false,
  );

  if (!product) {
    return (
      <ScreenContainer>
        <Header onBack={navigation.goBack} />
        <Text style={styles.missing}>Product not found.</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer contentStyle={styles.screen}>
      <Header
        onBack={navigation.goBack}
        right={
          <TouchableOpacity accessibilityLabel="Share product">
            <Share2 size={21} color={colors.text} />
          </TouchableOpacity>
        }
      />
      <View style={styles.imageWrap}>
        <Image source={{ uri: product.image }} style={styles.image} contentFit="contain" />
      </View>
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <View>
            <Text style={styles.title}>{product.name}</Text>
            <Text style={styles.amount}>{product.amount}</Text>
          </View>
          <TouchableOpacity onPress={() => toggleFavorite(product)} accessibilityLabel="Toggle favorite">
            <Heart
              size={24}
              color={isFavorite ? colors.primary : colors.textMuted}
              fill={isFavorite ? colors.primary : 'transparent'}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.buyRow}>
          <QuantityStepper value={1} onMinus={() => undefined} onPlus={() => addItem(product)} />
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        </View>
        <InfoRow title="Product Detail" open>
          <Text style={styles.description}>{product.description}</Text>
        </InfoRow>
        <InfoRow title="Nutritions" value={product.nutrition ?? '100g'} />
        <InfoRow title="Review" stars />
        <Button title="Add To Basket" onPress={() => addItem(product)} style={styles.button} />
      </View>
    </ScreenContainer>
  );
}

function InfoRow({
  title,
  children,
  value,
  open,
  stars,
}: {
  title: string;
  children?: React.ReactNode;
  value?: string;
  open?: boolean;
  stars?: boolean;
}) {
  return (
    <View style={styles.info}>
      <View style={styles.infoHeader}>
        <Text style={styles.infoTitle}>{title}</Text>
        {stars ? (
          <View style={styles.stars}>
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} size={14} color={colors.star} fill={colors.star} />
            ))}
            <ChevronRight size={18} color={colors.text} />
          </View>
        ) : value ? (
          <View style={styles.valueWrap}>
            <Text style={styles.valueText}>{value}</Text>
            <ChevronRight size={18} color={colors.text} />
          </View>
        ) : (
          <ChevronDown size={18} color={colors.text} />
        )}
      </View>
      {open ? children : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  imageWrap: {
    height: 260,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '86%',
    height: 220,
  },
  body: {
    flex: 1,
    padding: spacing.xl,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.lg,
  },
  title: {
    ...typography.h3,
    color: colors.text,
  },
  amount: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  buyRow: {
    marginVertical: spacing.xl,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
  },
  info: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingVertical: spacing.lg,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoTitle: {
    color: colors.text,
    fontWeight: '700',
  },
  description: {
    color: colors.textMuted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: spacing.sm,
  },
  valueWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  valueText: {
    color: colors.textMuted,
    fontSize: 10,
    backgroundColor: colors.surfaceMuted,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  stars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  button: {
    marginTop: 'auto',
  },
  missing: {
    padding: spacing.xl,
    color: colors.text,
  },
});
