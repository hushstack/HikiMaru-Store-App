import { StyleSheet, Text, View } from 'react-native';
import { Carrot } from 'lucide-react-native';
import { colors } from '@/theme';

type AppLogoProps = {
  compact?: boolean;
  light?: boolean;
};

export function AppLogo({ compact, light }: AppLogoProps) {
  const tint = light ? colors.surface : colors.primary;

  return (
    <View style={styles.wrap}>
      <Carrot size={compact ? 34 : 46} color={tint} fill={tint} />
      {!compact ? (
        <View>
          <Text style={[styles.name, light && styles.lightText]}>nectar</Text>
          <Text style={[styles.tagline, light && styles.lightText]}>online groceriet</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  name: {
    color: colors.primary,
    fontSize: 44,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 48,
  },
  tagline: {
    color: colors.primary,
    fontSize: 10,
    letterSpacing: 5,
    marginLeft: 4,
  },
  lightText: {
    color: colors.surface,
  },
});
