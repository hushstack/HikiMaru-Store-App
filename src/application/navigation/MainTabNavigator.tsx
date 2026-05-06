import { StyleSheet, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Heart, Home, Search, ShoppingCart, User } from 'lucide-react-native';
import type { MainTabParamList } from '@/types/navigation';
import { AccountScreen } from '@/features/account/screens/AccountScreen';
import { CartScreen } from '@/features/cart/screens/CartScreen';
import { ExploreScreen } from '@/features/explore/screens/ExploreScreen';
import { FavoritesScreen } from '@/features/favorites/screens/FavoritesScreen';
import { HomeScreen } from '@/features/home/screens/HomeScreen';
import { colors, shadows } from '@/theme';

const Tab = createBottomTabNavigator<MainTabParamList>();

const icons = {
  Shop: Home,
  Explore: Search,
  Cart: ShoppingCart,
  Favourite: Heart,
  Account: User,
};

const labels = {
  Shop: 'Shop',
  Explore: 'Explore',
  Cart: 'Cart',
  Favourite: 'Favourite',
  Account: 'Account',
};

export function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarIcon: ({ focused }) => {
          const Icon = icons[route.name];
          return (
            <View style={styles.item}>
              <Icon
                size={21}
                color={focused ? colors.primary : colors.tabInactive}
                strokeWidth={focused ? 2.4 : 2}
              />
              <Text
                allowFontScaling={false}
                numberOfLines={1}
                style={[styles.label, focused && styles.labelActive]}
              >
                {labels[route.name]}
              </Text>
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Shop" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Favourite" component={FavoritesScreen} />
      <Tab.Screen name="Account" component={AccountScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 76,
    paddingTop: 8,
    paddingBottom: 12,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderTopColor: 'transparent',
    backgroundColor: colors.surface,
    ...shadows.tab,
  },
  item: {
    width: 68,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  label: {
    width: 68,
    color: colors.tabInactive,
    fontSize: 9,
    fontWeight: '600',
    textAlign: 'center',
  },
  labelActive: {
    color: colors.primary,
  },
});
