import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Payment, PaymentStatus } from '@/types/api';
import { PaymentStatusBadge } from './PaymentStatusBadge';
import { formatDate } from '@utils/format';
import { colors, spacing, typography } from '@config/theme';

interface PaymentRowProps {
  payment: Payment;
  onPress?: () => void;
}

export const PaymentRow: React.FC<PaymentRowProps> = ({ payment, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.7}
    >
      <View style={styles.left}>
        <Text style={styles.date}>Due: {formatDate(payment.due_date)}</Text>
        {payment.paid_date && (
          <Text style={styles.paidDate}>Paid: {formatDate(payment.paid_date)}</Text>
        )}
      </View>
      <View style={styles.right}>
        <PaymentStatusBadge status={payment.status as PaymentStatus} />
        {payment.points_awarded > 0 && (
          <Text style={styles.points}>+{payment.points_awarded} pts</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing(2),
    paddingHorizontal: spacing(2),
    backgroundColor: colors.card,
    borderRadius: 12,
    marginBottom: spacing(1.5),
  },
  left: {
    flex: 1,
  },
  right: {
    alignItems: 'flex-end',
    gap: spacing(0.5),
  },
  date: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing(0.5),
  },
  paidDate: {
    ...typography.small,
    color: colors.textSecondary,
  },
  points: {
    ...typography.small,
    color: colors.success,
    fontWeight: '600',
    marginTop: spacing(0.5),
  },
});
