import { ReactNode } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { colors, spacing, typography } from '@/theme';

type HeaderProps = {
  title?: string;
  left?: ReactNode;
  right?: ReactNode;
  onBack?: () => void;
};

export function Header({ title, left, right, onBack }: HeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.side}>
        {left ??
          (onBack ? (
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Go back"
              onPress={onBack}
              hitSlop={12}
            >
              <ChevronLeft size={24} color={colors.text} />
            </TouchableOpacity>
          ) : null)}
      </View>
      {title ? <Text style={styles.title}>{title}</Text> : <View />}
      <View style={[styles.side, styles.right]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  side: {
    width: 44,
    alignItems: 'flex-start',
  },
  right: {
    alignItems: 'flex-end',
  },
  title: {
    ...typography.body,
    flex: 1,
    color: colors.text,
    fontWeight: '700',
    textAlign: 'center',
  },
});
