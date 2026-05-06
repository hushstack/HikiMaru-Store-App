import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '@/types/navigation';
import { LoginScreen } from '@/features/auth/screens/LoginScreen';
import { OnboardingScreen } from '@/features/auth/screens/OnboardingScreen';
import { PhoneNumberScreen } from '@/features/auth/screens/PhoneNumberScreen';
import { SelectLocationScreen } from '@/features/auth/screens/SelectLocationScreen';
import { SignInPhoneScreen } from '@/features/auth/screens/SignInPhoneScreen';
import { SignUpScreen } from '@/features/auth/screens/SignUpScreen';
import { SplashScreen } from '@/features/auth/screens/SplashScreen';
import { VerificationScreen } from '@/features/auth/screens/VerificationScreen';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="SignInPhone" component={SignInPhoneScreen} />
      <Stack.Screen name="PhoneNumber" component={PhoneNumberScreen} />
      <Stack.Screen name="Verification" component={VerificationScreen} />
      <Stack.Screen name="SelectLocation" component={SelectLocationScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
    </Stack.Navigator>
  );
}
