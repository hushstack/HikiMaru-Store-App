import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Check, X } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '@/components/ui/Button';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { colors, radius, spacing, typography } from '@/theme';
import type { RootStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Filters'>;

const categories = ['Eggs', 'Noodles & Pasta', 'Chips & Crisps', 'Fast Food'];
const brands = ['Individual Collection', 'Cocola', 'Ifad', 'Kazi Farmas'];

export function FiltersScreen({ navigation }: Props) {
  return (
    <ScreenContainer contentStyle={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={navigation.goBack} accessibilityLabel="Close filters">
          <X size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Filters</Text>
        <View style={styles.headerSpacer} />
      </View>
      <View style={styles.panel}>
        <FilterGroup title="Categories" items={categories} selected={['Eggs']} />
        <FilterGroup title="Brand" items={brands} selected={['Cocola']} />
        <Button title="Apply Filter" onPress={navigation.goBack} style={styles.button} />
      </View>
    </ScreenContainer>
  );
}

function FilterGroup({ title, items, selected }: { title: string; items: string[]; selected: string[] }) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupTitle}>{title}</Text>
      {items.map((item) => {
        const active = selected.includes(item);
        return (
          <TouchableOpacity key={item} style={styles.option}>
            <View style={[styles.checkbox, active && styles.checkboxActive]}>
              {active ? <Check size={13} color={colors.surface} /> : null}
            </View>
            <Text style={[styles.optionText, active && styles.optionActive]}>{item}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  header: {
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
  },
  headerTitle: {
    ...typography.body,
    color: colors.text,
    fontWeight: '700',
  },
  headerSpacer: {
    width: 24,
  },
  panel: {
    flex: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: '#F2F3F2',
    padding: spacing.xl,
  },
  group: {
    marginBottom: spacing['3xl'],
  },
  groupTitle: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.md,
  },
  option: {
    height: 38,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.textSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  optionText: {
    color: colors.text,
    fontSize: 15,
  },
  optionActive: {
    color: colors.primary,
  },
  button: {
    marginTop: 'auto',
  },
});
