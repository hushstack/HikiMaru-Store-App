import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/types/navigation';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';
import { ProductDetailScreen } from '@/features/home/screens/ProductDetailScreen';
import { CategoryProductsScreen } from '@/features/explore/screens/CategoryProductsScreen';
import { SearchScreen } from '@/features/explore/screens/SearchScreen';
import { FiltersScreen } from '@/features/explore/screens/FiltersScreen';
import { CheckoutScreen } from '@/features/checkout/screens/CheckoutScreen';
import { OrderAcceptedScreen } from '@/features/checkout/screens/OrderAcceptedScreen';
import { OrderFailedScreen } from '@/features/checkout/screens/OrderFailedScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Auth" component={AuthNavigator} />
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="CategoryProducts" component={CategoryProductsScreen} />
      <Stack.Screen name="Search" component={SearchScreen} />
      <Stack.Screen name="Filters" component={FiltersScreen} />
      <Stack.Screen
        name="Checkout"
        component={CheckoutScreen}
        options={{ presentation: 'transparentModal', animation: 'slide_from_bottom' }}
      />
      <Stack.Screen name="OrderAccepted" component={OrderAcceptedScreen} />
      <Stack.Screen
        name="OrderFailed"
        component={OrderFailedScreen}
        options={{ presentation: 'transparentModal', animation: 'fade' }}
      />
    </Stack.Navigator>
  );
}
