import { NavigatorScreenParams } from '@react-navigation/native';
import { Reward } from './api';

// Auth Navigator
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

// Main App Navigator (Bottom Tabs)
export type AppTabParamList = {
  Home: undefined;
  Payments: undefined;
  Marketplace: NavigatorScreenParams<MarketplaceStackParamList>;
  Profile: undefined;
};

// Marketplace Stack
export type MarketplaceStackParamList = {
  MarketplaceHome: undefined;
  RewardDetail: { reward: Reward };
};

// Root Navigator
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  App: NavigatorScreenParams<AppTabParamList>;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
