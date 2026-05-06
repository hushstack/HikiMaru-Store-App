import { StyleSheet, Text, View } from 'react-native';
import { ImageBackground } from 'expo-image';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppLogo } from '@/components/shared/AppLogo';
import { Button } from '@/components/ui/Button';
import { colors, spacing, typography } from '@/theme';
import type { AuthStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

export function OnboardingScreen({ navigation }: Props) {
  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=900&q=80',
      }}
      style={styles.background}
      contentFit="cover"
    >
      <View style={styles.overlay} />
      <View style={styles.content}>
        <AppLogo compact light />
        <Text style={styles.title}>Welcome{'\n'}to our store</Text>
        <Text style={styles.subtitle}>Ger your groceries in as fast as one hour</Text>
        <Button title="Get Started" onPress={() => navigation.navigate('SignInPhone')} style={styles.button} />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.24)',
  },
  content: {
    paddingHorizontal: spacing['3xl'],
    paddingBottom: 70,
    alignItems: 'center',
  },
  title: {
    ...typography.h1,
    color: colors.surface,
    fontSize: 36,
    lineHeight: 42,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.86)',
    fontSize: 14,
    marginTop: spacing.sm,
  },
  button: {
    alignSelf: 'stretch',
    marginTop: spacing['3xl'],
  },
});
