import React from 'react';
import { View, Text, StyleSheet, Alert, RefreshControl } from 'react-native';
import { Screen } from '@components/layout/Screen';
import { Card } from '@components/ui/Card';
import { Button } from '@components/ui/Button';
import { LoadingSpinner } from '@components/ui/LoadingSpinner';
import { PaymentRow } from '@components/payment/PaymentRow';
import { usePayments } from '@hooks/queries/usePayments';
import { useConfirmPayment } from '@hooks/mutations/useConfirmPayment';
import { Payment } from '@/types/api';
import { formatDate } from '@utils/format';
import { spacing, typography, colors } from '@config/theme';

export default function PaymentsScreen() {
  const { data: payments, isLoading, refetch, isRefetching } = usePayments();
  const confirmPaymentMutation = useConfirmPayment();

  const handleConfirmPayment = (payment: Payment) => {
    Alert.alert(
      'Confirm Payment',
      `Are you sure you want to confirm payment for ${formatDate(payment.due_date)}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: () => {
            confirmPaymentMutation.mutate(payment.id, {
              onSuccess: () => {
                Alert.alert('Success', 'Payment confirmed successfully!');
              },
              onError: (error: any) => {
                Alert.alert('Error', error.message || 'Failed to confirm payment');
              },
            });
          },
        },
      ]
    );
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!payments || payments.length === 0) {
    return (
      <Screen scrollable>
        <View style={styles.container}>
          <Card style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No payments yet</Text>
            <Text style={styles.emptyText}>
              Your rent payment history will appear here
            </Text>
          </Card>
        </View>
      </Screen>
    );
  }

  const pendingPayments = payments.filter((p) => p.status === 'pending_confirmation');
  const otherPayments = payments.filter((p) => p.status !== 'pending_confirmation');

  return (
    <Screen scrollable>
      <RefreshControl refreshing={isRefetching} onRefresh={() => refetch()} />
      <View style={styles.container}>
        {pendingPayments.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Pending Confirmation</Text>
            {pendingPayments.map((payment) => (
              <View key={payment.id}>
                <PaymentRow payment={payment} />
                <Button
                  title="Confirm Payment"
                  onPress={() => handleConfirmPayment(payment)}
                  loading={confirmPaymentMutation.isPending}
                  fullWidth
                  style={styles.confirmButton}
                />
              </View>
            ))}
          </>
        )}

        {otherPayments.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Payment History</Text>
            {otherPayments.map((payment) => (
              <PaymentRow key={payment.id} payment={payment} />
            ))}
          </>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sectionTitle: {
    ...typography.h3,
    marginTop: spacing(2),
    marginBottom: spacing(2),
  },
  emptyState: {
    padding: spacing(4),
    alignItems: 'center',
  },
  emptyTitle: {
    ...typography.h3,
    marginBottom: spacing(1),
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  confirmButton: {
    marginBottom: spacing(2),
  },
});
