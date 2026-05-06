import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Check } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '@/components/ui/Button';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { colors, radius, spacing, typography } from '@/theme';
import type { RootStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderAccepted'>;

export function OrderAcceptedScreen({ navigation }: Props) {
  return (
    <ScreenContainer contentStyle={styles.screen}>
      <View style={styles.successIcon}>
        <Check size={76} color={colors.surface} strokeWidth={4} />
      </View>
      <Text style={styles.title}>Your Order has been{'\n'}accepted</Text>
      <Text style={styles.message}>
        Your items has been placed and is on{'\n'}it’s way to being processed
      </Text>
      <Button title="Track Order" onPress={() => navigation.replace('MainTabs')} style={styles.track} />
      <TouchableOpacity onPress={() => navigation.replace('MainTabs')}>
        <Text style={styles.back}>Back to home</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  successIcon: {
    width: 142,
    height: 142,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 5,
    borderColor: '#86D2A2',
    marginBottom: spacing['3xl'],
  },
  title: {
    ...typography.h2,
    color: colors.text,
    textAlign: 'center',
  },
  message: {
    color: colors.textMuted,
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 19,
    marginTop: spacing.md,
  },
  track: {
    alignSelf: 'stretch',
    marginTop: spacing['4xl'],
  },
  back: {
    color: colors.text,
    fontWeight: '700',
    marginTop: spacing.xl,
  },
});
