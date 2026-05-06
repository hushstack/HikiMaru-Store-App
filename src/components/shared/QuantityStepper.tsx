import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { colors, radius, spacing } from '@/theme';

type QuantityStepperProps = {
  value: number;
  onMinus: () => void;
  onPlus: () => void;
};

export function QuantityStepper({ value, onMinus, onPlus }: QuantityStepperProps) {
  return (
    <View style={styles.row}>
      <TouchableOpacity accessibilityLabel="Decrease quantity" onPress={onMinus} style={styles.box}>
        <Minus size={18} color={colors.textMuted} />
      </TouchableOpacity>
      <Text style={styles.value}>{value}</Text>
      <TouchableOpacity accessibilityLabel="Increase quantity" onPress={onPlus} style={styles.box}>
        <Plus size={18} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  box: {
    width: 36,
    height: 36,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    minWidth: 16,
    textAlign: 'center',
    color: colors.text,
    fontSize: 15,
  },
});
