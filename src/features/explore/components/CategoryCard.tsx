import { StyleSheet, Text } from 'react-native';
import { Image } from 'expo-image';
import { AnimatedPressable } from '@/components/ui/AnimatedPressable';
import { radius, spacing, colors } from '@/theme';
import type { Category } from '@/features/home/types';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <AnimatedPressable
      onPress={() => onPress(category)}
      style={[
        styles.card,
        { backgroundColor: category.backgroundColor, borderColor: category.borderColor },
      ]}
    >
      <Image source={{ uri: category.image }} style={styles.image} contentFit="cover" />
      <Text style={styles.name}>{category.name}</Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 172,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: 84,
    marginBottom: spacing.md,
    borderRadius: radius.md,
  },
  name: {
    color: colors.text,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 18,
  },
});
