import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { X } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '@/components/ui/Button';
import { colors, radius, spacing, typography } from '@/theme';
import type { RootStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderFailed'>;

export function OrderFailedScreen({ navigation }: Props) {
  return (
    <View style={styles.overlay}>
      <View style={styles.modal}>
        <TouchableOpacity onPress={navigation.goBack} style={styles.close} accessibilityLabel="Close error">
          <X size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.bag}>
          <Text style={styles.bagEmoji}>🛍️</Text>
        </View>
        <Text style={styles.title}>Oops! Order Failed</Text>
        <Text style={styles.message}>Something went tembly wrong.</Text>
        <Button title="Please Try Again" onPress={navigation.goBack} style={styles.button} />
        <TouchableOpacity onPress={() => navigation.replace('MainTabs')}>
          <Text style={styles.back}>Back to home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  modal: {
    width: '100%',
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    padding: spacing.xl,
    alignItems: 'center',
  },
  close: {
    alignSelf: 'flex-start',
  },
  bag: {
    width: 148,
    height: 148,
    borderRadius: radius.pill,
    backgroundColor: colors.paleGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bagEmoji: {
    fontSize: 78,
  },
  title: {
    ...typography.h2,
    color: colors.text,
    marginTop: spacing.xl,
  },
  message: {
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
  button: {
    alignSelf: 'stretch',
    marginTop: spacing['3xl'],
  },
  back: {
    color: colors.text,
    fontWeight: '700',
    marginTop: spacing.xl,
  },
});
