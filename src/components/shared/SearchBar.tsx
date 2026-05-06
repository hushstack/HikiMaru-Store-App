import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { Search, SlidersHorizontal, X } from 'lucide-react-native';
import { colors, radius, spacing } from '@/theme';

type SearchBarProps = {
  value?: string;
  placeholder?: string;
  onChangeText?: (text: string) => void;
  onFilterPress?: () => void;
  showClear?: boolean;
};

export function SearchBar({
  value,
  placeholder = 'Search Store',
  onChangeText,
  onFilterPress,
  showClear,
}: SearchBarProps) {
  return (
    <View style={styles.outer}>
      <View style={styles.field}>
        <Search size={18} color={colors.text} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          returnKeyType="search"
        />
        {showClear && value ? (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            onPress={() => onChangeText?.('')}
            hitSlop={8}
          >
            <X size={14} color={colors.textMuted} />
          </TouchableOpacity>
        ) : null}
      </View>
      {onFilterPress ? (
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Open filters"
          onPress={onFilterPress}
          style={styles.filterButton}
        >
          <SlidersHorizontal size={20} color={colors.text} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    width: '100%',
    flexDirection: 'row',
    gap: spacing.md,
  },
  field: {
    flex: 1,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
  },
  filterButton: {
    height: 52,
    width: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
