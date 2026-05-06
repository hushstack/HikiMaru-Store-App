import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { Button } from '@/components/ui/Button';
import { colors, radius, spacing, typography } from '@/theme';
import type { AuthStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignInPhone'>;

export function SignInPhoneScreen({ navigation }: Props) {
  return (
    <ScreenContainer contentStyle={styles.screen}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80' }}
        style={styles.hero}
        contentFit="cover"
      />
      <View style={styles.content}>
        <Text style={styles.title}>Get your groceries{'\n'}with nectar</Text>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Continue with phone number"
          onPress={() => navigation.navigate('PhoneNumber')}
          style={styles.phoneRow}
        >
          <Text style={styles.flag}>🇧🇩</Text>
          <Text style={styles.phone}>+880</Text>
        </TouchableOpacity>
        <Text style={styles.divider}>Or connect with social media</Text>
        <Button title="Continue with Google" style={styles.google} onPress={() => navigation.navigate('Login')} />
        <TouchableOpacity style={styles.facebook} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.socialIcon}>f</Text>
          <Text style={styles.socialText}>Continue with Facebook</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  hero: {
    height: 280,
    width: '100%',
  },
  content: {
    flex: 1,
    padding: spacing.xl,
  },
  title: {
    ...typography.h2,
    marginTop: spacing.lg,
    color: colors.text,
  },
  phoneRow: {
    height: 52,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.xl,
  },
  flag: {
    fontSize: 20,
  },
  phone: {
    color: colors.text,
    fontSize: 16,
  },
  divider: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: 12,
    marginVertical: spacing.xl,
  },
  google: {
    backgroundColor: '#5383EC',
    marginBottom: spacing.md,
  },
  facebook: {
    minHeight: 58,
    borderRadius: radius.lg,
    backgroundColor: '#4A66AC',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.xl,
  },
  socialText: {
    color: colors.surface,
    fontWeight: '700',
  },
  socialIcon: {
    color: colors.surface,
    fontSize: 24,
    fontWeight: '800',
    width: 22,
    textAlign: 'center',
  },
});
