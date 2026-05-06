import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Check } from 'lucide-react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppLogo } from '@/components/shared/AppLogo';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { colors, spacing, typography } from '@/theme';
import type { AuthStackParamList, RootStackParamList } from '@/types/navigation';

type Props = CompositeScreenProps<
  NativeStackScreenProps<AuthStackParamList, 'SignUp'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function SignUpScreen({ navigation }: Props) {
  return (
    <ScreenContainer contentStyle={styles.screen}>
      <View style={styles.logo}>
        <AppLogo compact />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>Sign Up</Text>
        <Text style={styles.subtitle}>Enter your credentials to continue</Text>
        <View style={styles.form}>
          <Input label="Username" value="Afsar Hossen Shuvo" />
          <Input
            label="Email"
            value="imshuvo97@gmail.com"
            keyboardType="email-address"
            rightElement={<Check size={18} color={colors.primary} />}
          />
          <Input label="Password" value="••••••••" secureTextEntry />
          <Text style={styles.terms}>
            By continuing you agree to our <Text style={styles.link}>Terms of Service</Text>
            {'\n'}and <Text style={styles.link}>Privacy Policy.</Text>
          </Text>
          <Button title="Sing Up" onPress={() => navigation.replace('MainTabs')} />
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.linkText}>
              Already have an account? <Text style={styles.link}>Singup</Text>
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
  terms: {
    color: colors.textMuted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: -spacing.sm,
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
