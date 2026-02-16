import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Reward } from '@/types/api';
import { colors, spacing, typography, radius, shadow } from '@config/theme';

interface RewardCardProps {
  reward: Reward;
  onPress?: () => void;
}

export const RewardCard: React.FC<RewardCardProps> = ({ reward, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <Text style={styles.brand} numberOfLines={1}>
          {reward.brand}
        </Text>
        <Text style={styles.value} numberOfLines={1}>
          {reward.value}
        </Text>
        <Text style={styles.points}>{reward.costPoints} points</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '48%',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing(2),
    marginBottom: spacing(2),
    ...shadow.sm,
  },
  content: {
    gap: spacing(0.5),
  },
  brand: {
    ...typography.h3,
    fontSize: 14,
  },
  value: {
    ...typography.body,
    color: colors.accent,
    fontWeight: '600',
  },
  points: {
    ...typography.small,
    color: colors.textSecondary,
    marginTop: spacing(0.5),
  },
});
