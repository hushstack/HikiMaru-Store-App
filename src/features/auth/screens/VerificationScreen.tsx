import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Header } from '@/components/layout/Header';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { AnimatedPressable } from '@/components/ui/AnimatedPressable';
import { colors, radius, spacing, typography } from '@/theme';
import type { AuthStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Verification'>;

export function VerificationScreen({ navigation }: Props) {
  return (
    <ScreenContainer contentStyle={styles.screen}>
      <Header onBack={navigation.goBack} />
      <View style={styles.content}>
        <Text style={styles.title}>Enter your 4-digit code</Text>
        <Text style={styles.label}>Code</Text>
        <TextInput
          accessibilityLabel="Verification code"
          keyboardType="number-pad"
          maxLength={4}
          placeholder="- - - -"
          placeholderTextColor={colors.text}
          style={styles.input}
        />
      </View>
      <TouchableOpacity style={styles.resend}>
        <Text style={styles.resendText}>Resend Code</Text>
      </TouchableOpacity>
      <AnimatedPressable
        accessibilityRole="button"
        accessibilityLabel="Verify code"
        onPress={() => navigation.navigate('SelectLocation')}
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
  input: {
    height: 48,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    color: colors.text,
    fontSize: 18,
  },
  resend: {
    position: 'absolute',
    left: spacing.xl,
    bottom: 44,
  },
  resendText: {
    color: colors.primary,
    fontSize: 15,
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
