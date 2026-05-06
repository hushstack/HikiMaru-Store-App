import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ChevronDown, MapPin } from 'lucide-react-native';
import { StackActions } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Header } from '@/components/layout/Header';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { Button } from '@/components/ui/Button';
import { colors, spacing, typography } from '@/theme';
import type { AuthStackParamList, RootStackParamList } from '@/types/navigation';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps as RootProps } from '@react-navigation/native-stack';

type Props = CompositeScreenProps<
  NativeStackScreenProps<AuthStackParamList, 'SelectLocation'>,
  RootProps<RootStackParamList>
>;

export function SelectLocationScreen({ navigation }: Props) {
  return (
    <ScreenContainer contentStyle={styles.screen}>
      <Header onBack={navigation.goBack} />
      <View style={styles.content}>
        <View style={styles.map}>
          <MapPin size={92} color="#5F79FF" fill="#5F79FF" />
        </View>
        <Text style={styles.title}>Select Your Location</Text>
        <Text style={styles.subtitle}>
          Switch on your location to stay in tune with what’s happening in your area
        </Text>
        <View style={styles.form}>
          <LocationRow label="Your Zone" value="Banasree" />
          <LocationRow label="Your Area" value="Types of your area" muted />
        </View>
        <Button title="Submit" onPress={() => navigation.getParent()?.dispatch(StackActions.replace('MainTabs'))} />
      </View>
    </ScreenContainer>
  );
}

function LocationRow({ label, value, muted }: { label: string; value: string; muted?: boolean }) {
  return (
    <TouchableOpacity style={styles.locationRow}>
      <View>
        <Text style={styles.locationLabel}>{label}</Text>
        <Text style={[styles.locationValue, muted && styles.muted]}>{value}</Text>
      </View>
      <ChevronDown size={18} color={colors.textMuted} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    alignItems: 'stretch',
  },
  map: {
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  title: {
    ...typography.h2,
    color: colors.text,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.textMuted,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  form: {
    marginTop: 'auto',
    marginBottom: spacing.xl,
  },
  locationRow: {
    height: 70,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationLabel: {
    color: colors.textMuted,
    fontSize: 13,
    marginBottom: spacing.sm,
  },
  locationValue: {
    color: colors.text,
    fontSize: 15,
  },
  muted: {
    color: colors.textSoft,
  },
});
