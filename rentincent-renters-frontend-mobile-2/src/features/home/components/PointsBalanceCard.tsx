import React from 'react';
import { Text, StyleSheet, Animated } from 'react-native';
import { Card } from '@components/ui/Card';
import { colors, spacing, typography } from '@config/theme';
import { formatPoints } from '@utils/format';

interface PointsBalanceCardProps {
  pointsAvailable: number;
  animatedStyle?: any;
}

export const PointsBalanceCard: React.FC<PointsBalanceCardProps> = ({
  pointsAvailable,
  animatedStyle,
}) => {
  return (
    <Card style={styles.card}>
      <Text style={styles.title}>Total points</Text>
      <Animated.Text style={[styles.balance, animatedStyle]}>
        {formatPoints(pointsAvailable)}
      </Animated.Text>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing(3),
    alignItems: 'center',
    paddingVertical: spacing(4),
  },
  title: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing(2),
  },
  balance: {
    fontSize: 64,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -2,
  },
});
