import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  Bell,
  ChevronRight,
  CircleHelp,
  CreditCard,
  Info,
  LogOut,
  MapPin,
  Pencil,
  ReceiptText,
  Tag,
  UserRound,
} from 'lucide-react-native';
import { Avatar } from '@/components/ui/Avatar';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { mockUser } from '@/features/auth/mock';
import { colors, radius, spacing } from '@/theme';

const rows = [
  { label: 'Orders', icon: ReceiptText },
  { label: 'My Details', icon: UserRound },
  { label: 'Delivery Address', icon: MapPin },
  { label: 'Payment Methods', icon: CreditCard },
  { label: 'Promo Cord', icon: Tag },
  { label: 'Notifications', icon: Bell },
  { label: 'Help', icon: CircleHelp },
  { label: 'About', icon: Info },
];

export function AccountScreen() {
  return (
    <ScreenContainer contentStyle={styles.screen}>
      <View style={styles.profile}>
        <Avatar uri={mockUser.avatar} size={66} />
        <View style={styles.profileText}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{mockUser.name}</Text>
            <Pencil size={15} color={colors.primary} />
          </View>
          <Text style={styles.email}>{mockUser.email}</Text>
        </View>
      </View>
      <View style={styles.menu}>
        {rows.map((item) => {
          const Icon = item.icon;
          return (
            <TouchableOpacity key={item.label} style={styles.row}>
              <Icon size={21} color={colors.text} />
              <Text style={styles.rowLabel}>{item.label}</Text>
              <ChevronRight size={20} color={colors.text} />
            </TouchableOpacity>
          );
        })}
      </View>
      <TouchableOpacity style={styles.logout}>
        <LogOut size={21} color={colors.primary} />
        <Text allowFontScaling={false} style={styles.logoutText}>
          Log Out
        </Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.xl,
  },
  profileText: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  name: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
  },
  email: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  menu: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  row: {
    height: 66,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  rowLabel: {
    flex: 1,
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  logout: {
    height: 56,
    margin: spacing.xl,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xl,
    marginTop: 'auto',
    marginBottom: 96,
  },
  logoutText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '700',
  },
});
