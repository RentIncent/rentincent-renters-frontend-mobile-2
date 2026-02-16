import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@components/ui/Card';
import { Button } from '@components/ui/Button';
import { colors, spacing, typography } from '@config/theme';
import { formatCurrency, formatDate } from '@utils/format';

interface RentalSummaryCardProps {
  address: string;
  monthlyRent: number;
  dueDate?: string;
  onEarnPoints?: () => void;
}

export const RentalSummaryCard: React.FC<RentalSummaryCardProps> = ({
  address,
  monthlyRent,
  dueDate,
  onEarnPoints,
}) => {
  return (
    <Card style={styles.card}>
      <Text style={styles.title}>Pay your rent, Earn your points!</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Address:</Text>
        <Text style={styles.value}>{address}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Monthly Rent:</Text>
        <Text style={styles.value}>{formatCurrency(monthlyRent)}</Text>
      </View>

      <Button
        title="Earn points now!"
        onPress={onEarnPoints}
        style={styles.button}
        fullWidth
      />

      {dueDate && (
        <View style={styles.dueDateContainer}>
          <Text style={styles.dueDateLabel}>Due date: </Text>
          <Text style={styles.dueDateValue}>{formatDate(dueDate)}</Text>
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing(2),
  },
  title: {
    ...typography.h3,
    marginBottom: spacing(2),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing(1.5),
  },
  label: {
    ...typography.body,
    color: colors.textSecondary,
  },
  value: {
    ...typography.body,
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
    marginLeft: spacing(2),
  },
  button: {
    marginTop: spacing(2),
  },
  dueDateContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing(2),
  },
  dueDateLabel: {
    ...typography.body,
    color: colors.textSecondary,
  },
  dueDateValue: {
    ...typography.body,
    fontWeight: '700',
    color: colors.text,
  },
});
