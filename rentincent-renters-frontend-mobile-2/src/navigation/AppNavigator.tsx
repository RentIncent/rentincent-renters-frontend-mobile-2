import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppTabParamList, MarketplaceStackParamList } from '@/types/navigation';
import { colors, spacing } from '@config/theme';

// Placeholder screens - we'll create these next
import HomeScreen from '@features/home/screens/HomeScreen';
import PaymentsScreen from '@features/payments/screens/PaymentsScreen';
import MarketplaceScreen from '@features/marketplace/screens/MarketplaceScreen';
import RewardDetailScreen from '@features/marketplace/screens/RewardDetailScreen';
import ProfileScreen from '@features/profile/screens/ProfileScreen';

const Tab = createBottomTabNavigator<AppTabParamList>();
const MarketplaceStack = createNativeStackNavigator<MarketplaceStackParamList>();

function LogoTitle() {
  return (
    <View style={styles.logoContainer}>
      <Image
        source={require('../../assets/icon.png')}
        style={styles.logoImage}
        resizeMode="contain"
      />
      <Text style={styles.logoText}>RentIncent</Text>
    </View>
  );
}

function MarketplaceNavigator() {
  return (
    <MarketplaceStack.Navigator>
      <MarketplaceStack.Screen
        name="MarketplaceHome"
        component={MarketplaceScreen}
        options={{ title: 'Rewards' }}
      />
      <MarketplaceStack.Screen
        name="RewardDetail"
        component={RewardDetailScreen}
        options={{ title: 'Reward Details' }}
      />
    </MarketplaceStack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Payments') {
            iconName = focused ? 'document-text' : 'document-text-outline';
          } else if (route.name === 'Marketplace') {
            iconName = focused ? 'gift' : 'gift-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        headerShown: true,
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerTitle: () => <LogoTitle /> }}
      />
      <Tab.Screen name="Payments" component={PaymentsScreen} options={{ title: 'Rent' }} />
      <Tab.Screen
        name="Marketplace"
        component={MarketplaceNavigator}
        options={{ title: 'Rewards', headerShown: false }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  logoImage: {
    width: 40,
    height: 40,
    marginRight: spacing(0.75),
  },
  logoText: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.5,
  },
});
