import React, { useRef } from 'react';
import { View, Text, StyleSheet, RefreshControl, Alert, Animated } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Screen } from '@components/layout/Screen';
import { LoadingSpinner } from '@components/ui/LoadingSpinner';
import { PointsBalanceCard } from '../components/PointsBalanceCard';
import { RentalSummaryCard } from '../components/RentalSummaryCard';
import { useTenantSummary } from '@hooks/queries/useTenantSummary';
import { usePayments } from '@hooks/queries/usePayments';
import { useAuth } from '@hooks/useAuth';
import { colors, spacing, typography } from '@config/theme';

export default function HomeScreen() {
  const { user } = useAuth();
  const { data: summary, isLoading, refetch, isRefetching } = useTenantSummary();
  const { data: payments } = usePayments();

  const jumpAnim = useRef(new Animated.Value(0)).current;

  const handleEarnPoints = () => {
    Alert.alert(
      'Earn Points',
      'Navigate to the Payments tab to report your rent payment and earn points!',
      [{ text: 'OK' }]
    );
  };

  // Get the next upcoming payment due date
  const nextDueDate = payments?.find(p => p.status === 'upcoming' || p.status === 'pending_confirmation')?.due_date;

  // Trigger jump animation when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      // Reset to 0
      jumpAnim.setValue(0);

      // Create a jump animation
      Animated.sequence([
        Animated.spring(jumpAnim, {
          toValue: -20,
          useNativeDriver: true,
          tension: 150,
          friction: 100,
        }),
        Animated.spring(jumpAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 100,
          friction: 5,
        }),
      ]).start();
    }, [jumpAnim])
  );

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!summary) {
    return (
      <Screen scrollable>
        <View style={styles.container}>
          <Text style={styles.greeting}>Welcome back, {user?.name}!</Text>
          <Text style={styles.error}>Unable to load your data. Please try again.</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen scrollable>
      <RefreshControl refreshing={isRefetching} onRefresh={() => refetch()} />
      <View style={styles.container}>
        <PointsBalanceCard
          pointsAvailable={summary.points_available}
          animatedStyle={{ transform: [{ translateY: jumpAnim }] }}
        />

        <RentalSummaryCard
          address={summary.address}
          monthlyRent={summary.monthly_rent}
          dueDate={nextDueDate}
          onEarnPoints={handleEarnPoints}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  greeting: {
    ...typography.h1,
    marginBottom: spacing(3),
  },
  error: {
    ...typography.body,
    color: colors.error,
    textAlign: 'center',
    marginTop: spacing(4),
  },
});
