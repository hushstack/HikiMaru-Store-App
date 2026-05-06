import { StyleSheet, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Header } from '@/components/layout/Header';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { AnimatedPressable } from '@/components/ui/AnimatedPressable';
import { colors, radius, spacing, typography } from '@/theme';
import type { AuthStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'PhoneNumber'>;

export function PhoneNumberScreen({ navigation }: Props) {
  return (
    <ScreenContainer contentStyle={styles.screen}>
      <Header onBack={navigation.goBack} />
      <View style={styles.content}>
        <Text style={styles.title}>Enter your mobile number</Text>
        <Text style={styles.label}>Mobile Number</Text>
        <View style={styles.row}>
          <Text style={styles.flag}>🇧🇩</Text>
          <Text style={styles.phone}>+880</Text>
        </View>
      </View>
      <AnimatedPressable
        accessibilityRole="button"
        accessibilityLabel="Continue to verification"
        onPress={() => navigation.navigate('Verification', { phone: '+880' })}
        style={styles.next}
      >
        <ChevronRight size={28} color={colors.surface} />
      </AnimatedPressable>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['3xl'],
  },
  title: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.xl,
  },
  label: {
    color: colors.textMuted,
    fontSize: 13,
  },
  row: {
    height: 48,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  flag: {
    fontSize: 20,
  },
  phone: {
    color: colors.text,
    fontSize: 16,
  },
  next: {
    position: 'absolute',
    right: spacing.xl,
    bottom: 32,
    width: 58,
    height: 58,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
});
