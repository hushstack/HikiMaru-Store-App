import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppLogo } from '@/components/shared/AppLogo';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { colors, spacing, typography } from '@/theme';
import type { AuthStackParamList, RootStackParamList } from '@/types/navigation';

type Props = CompositeScreenProps<
  NativeStackScreenProps<AuthStackParamList, 'Login'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function LoginScreen({ navigation }: Props) {
  return (
    <ScreenContainer contentStyle={styles.screen}>
      <View style={styles.logo}>
        <AppLogo compact />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>Loging</Text>
        <Text style={styles.subtitle}>Enter your emails and password</Text>
        <View style={styles.form}>
          <Input label="Email" value="imshuvo97@gmail.com" keyboardType="email-address" />
          <Input label="Password" value="••••••••" secureTextEntry />
          <TouchableOpacity style={styles.forgot}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
          <Button title="Log In" onPress={() => navigation.replace('MainTabs')} />
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Go to sign up"
            onPress={() => navigation.navigate('SignUp')}
          >
            <Text style={styles.linkText}>
              Don’t have an account? <Text style={styles.link}>Signup</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  logo: {
    alignItems: 'center',
    paddingTop: spacing['3xl'],
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    justifyContent: 'center',
  },
  title: {
    ...typography.h2,
    color: colors.text,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 14,
    marginTop: spacing.sm,
  },
  form: {
    gap: spacing.xl,
    marginTop: spacing['3xl'],
  },
  forgot: {
    alignItems: 'flex-end',
    marginTop: -spacing.md,
  },
  forgotText: {
    color: colors.text,
    fontSize: 12,
  },
  linkText: {
    color: colors.text,
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '700',
  },
  link: {
    color: colors.primary,
  },
});
