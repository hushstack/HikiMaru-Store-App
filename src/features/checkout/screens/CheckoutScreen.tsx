import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ChevronRight, X } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/useCartStore';
import { colors, radius, spacing, typography } from '@/theme';
import type { RootStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Checkout'>;

export function CheckoutScreen({ navigation }: Props) {
  const total = useCartStore((state) => state.total());

  return (
    <View style={styles.overlay}>
      <View style={styles.sheet}>
        <View style={styles.header}>
          <Text style={styles.title}>Checkout</Text>
          <TouchableOpacity onPress={navigation.goBack} accessibilityLabel="Close checkout">
            <X size={22} color={colors.text} />
          </TouchableOpacity>
        </View>
        <CheckoutRow label="Delivery" value="Select Method" />
        <CheckoutRow label="Payment" value="💳" />
        <CheckoutRow label="Promo Code" value="Pick discount" />
        <CheckoutRow label="Total Cost" value={`$${total.toFixed(2)}`} strong />
        <Text style={styles.terms}>
          By placing an order you agree to our{'\n'}
          <Text style={styles.termsStrong}>Terms And Conditions</Text>
        </Text>
        <Button
          title="Place Order"
          onPress={() => navigation.replace('OrderAccepted')}
          style={styles.button}
        />
      </View>
    </View>
  );
}

function CheckoutRow({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <TouchableOpacity style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <View style={styles.rowValue}>
        <Text style={[styles.rowValueText, strong && styles.strong]}>{value}</Text>
        <ChevronRight size={18} color={colors.text} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: '#F6F7F6',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing['3xl'],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.h2,
    color: colors.text,
  },
  row: {
    height: 56,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowLabel: {
    color: colors.textMuted,
    fontSize: 15,
    fontWeight: '600',
  },
  rowValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  rowValueText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
  },
  strong: {
    fontSize: 14,
  },
  terms: {
    color: colors.textMuted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: spacing.lg,
  },
  termsStrong: {
    color: colors.text,
    fontWeight: '700',
  },
  button: {
    marginTop: spacing.xl,
    borderRadius: radius.md,
  },
});
