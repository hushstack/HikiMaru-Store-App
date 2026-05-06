import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { MapPin } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { AppLogo } from '@/components/shared/AppLogo';
import { SearchBar } from '@/components/shared/SearchBar';
import { ProductCard } from '@/features/home/components/ProductCard';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { banners, categories, products } from '@/features/home/mock';
import { useCartStore } from '@/store/useCartStore';
import { colors, radius, spacing, typography } from '@/theme';
import type { MainTabParamList, RootStackParamList } from '@/types/navigation';
import type { Product } from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Shop'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function HomeScreen({ navigation }: Props) {
  const addItem = useCartStore((state) => state.addItem);
  const exclusive = products.slice(0, 2);
  const bestSelling = products.slice(2, 6);

  const openProduct = (product: Product) =>
    navigation.navigate('ProductDetail', { productId: product.id });

  return (
    <ScreenContainer scroll contentStyle={styles.content}>
      <View style={styles.top}>
        <AppLogo compact />
        <View style={styles.location}>
          <MapPin size={16} color={colors.textMuted} fill={colors.textMuted} />
          <Text style={styles.locationText}>Dhaka, Banassre</Text>
        </View>
        <SearchBar onChangeText={() => navigation.navigate('Search')} />
      </View>

      <View style={styles.banner}>
        <Image source={{ uri: banners[0].image }} style={styles.bannerImage} contentFit="cover" />
        <LinearGradient
          colors={['rgba(255,255,255,0.92)', 'rgba(255,255,255,0.35)', 'rgba(255,255,255,0)']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.bannerFade}
        />
        <View style={styles.bannerCopy}>
          <Text style={styles.bannerTitle}>{banners[0].title}</Text>
          <Text style={styles.bannerSubtitle}>{banners[0].subtitle}</Text>
        </View>
      </View>

      <SectionTitle title="Exclusive Offer" />
      <FlatList
        data={exclusive}
        horizontal
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
        renderItem={({ item }) => (
          <View style={styles.horizontalCard}>
            <ProductCard product={item} onPress={openProduct} onAdd={addItem} />
          </View>
        )}
      />

      <SectionTitle title="Best Selling" />
      <FlatList
        data={bestSelling}
        horizontal
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
        renderItem={({ item }) => (
          <View style={styles.horizontalCard}>
            <ProductCard product={item} onPress={openProduct} onAdd={addItem} />
          </View>
        )}
      />

      <SectionTitle title="Groceries" />
      <FlatList
        data={categories.slice(4, 6)}
        horizontal
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('CategoryProducts', { categoryId: item.id })}
            style={[styles.groceryChip, { backgroundColor: item.backgroundColor }]}
          >
            <Image source={{ uri: item.image }} style={styles.groceryImage} contentFit="cover" />
            <Text style={styles.groceryName}>{item.name.replace('\n', ' ')}</Text>
          </TouchableOpacity>
        )}
      />
    </ScreenContainer>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.seeAll}>See all</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 92,
  },
  top: {
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  location: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  locationText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  banner: {
    height: 118,
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginHorizontal: spacing.xl,
    marginTop: spacing.lg,
    backgroundColor: colors.paleGreen,
  },
  bannerImage: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.95,
  },
  bannerFade: {
    ...StyleSheet.absoluteFillObject,
  },
  bannerCopy: {
    flex: 1,
    justifyContent: 'center',
    paddingLeft: spacing.xl,
    paddingRight: '34%',
  },
  bannerTitle: {
    ...typography.h3,
    color: colors.text,
    textShadowColor: 'rgba(255,255,255,0.55)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  bannerSubtitle: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  sectionHeader: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
  },
  seeAll: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  horizontalList: {
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
    paddingTop: spacing.md,
  },
  horizontalCard: {
    width: 156,
  },
  groceryChip: {
    width: 188,
    height: 86,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },
  groceryImage: {
    width: 62,
    height: 62,
    borderRadius: radius.pill,
  },
  groceryName: {
    flex: 1,
    color: colors.text,
    fontWeight: '700',
  },
});
