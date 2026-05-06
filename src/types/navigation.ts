import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  SignInPhone: undefined;
  PhoneNumber: undefined;
  Verification: { phone: string };
  SelectLocation: undefined;
  Login: undefined;
  SignUp: undefined;
};

export type MainTabParamList = {
  Shop: undefined;
  Explore: undefined;
  Cart: undefined;
  Favourite: undefined;
  Account: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  ProductDetail: { productId: string };
  CategoryProducts: { categoryId: string };
  Search: undefined;
  Filters: undefined;
  Checkout: undefined;
  OrderAccepted: undefined;
  OrderFailed: undefined;
};
