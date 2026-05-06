import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { SearchBar } from '@/components/shared/SearchBar';
import { CategoryCard } from '@/features/explore/components/CategoryCard';
import { categories } from '@/features/home/mock';
import { colors, spacing, typography } from '@/theme';
import type { MainTabParamList, RootStackParamList } from '@/types/navigation';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Explore'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function ExploreScreen({ navigation }: Props) {
  return (
    <ScreenContainer contentStyle={styles.screen}>
      <Text style={styles.title}>Find Products</Text>
      <View style={styles.search}>
        <SearchBar onChangeText={() => navigation.navigate('Search')} />
      </View>
      <FlatList
        data={categories.slice(0, 6)}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <CategoryCard
            category={item}
            onPress={() => navigation.navigate('CategoryProducts', { categoryId: item.id })}
          />
        )}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
    paddingTop: spacing.lg,
  },
  title: {
    ...typography.body,
    color: colors.text,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  search: {
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },
  list: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 96,
    gap: spacing.md,
  },
  row: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
});
