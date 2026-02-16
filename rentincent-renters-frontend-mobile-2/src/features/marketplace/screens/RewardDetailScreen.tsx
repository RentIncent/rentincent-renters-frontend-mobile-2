import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, Alert, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MarketplaceStackParamList } from '@/types/navigation';
import { Screen } from '@components/layout/Screen';
import { Card } from '@components/ui/Card';
import { Button } from '@components/ui/Button';
import { useRedeemReward } from '@hooks/mutations/useRedeemReward';
import { useTenantSummary } from '@hooks/queries/useTenantSummary';
import { Redemption } from '@/types/api';
import { spacing, typography, colors, radius } from '@config/theme';

type Props = NativeStackScreenProps<MarketplaceStackParamList, 'RewardDetail'>;

export default function RewardDetailScreen({ route, navigation }: Props) {
  const { reward } = route.params;
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [redemption, setRedemption] = useState<Redemption | null>(null);

  const { data: summary } = useTenantSummary();
  const redeemMutation = useRedeemReward();

  const canAfford = (summary?.points_available ?? 0) >= reward.costPoints;

  const handleRedeem = () => {
    if (!canAfford) {
      Alert.alert('Insufficient Points', `You need ${reward.costPoints} points to redeem this reward.`);
      return;
    }

    Alert.alert(
      'Confirm Redemption',
      `Redeem ${reward.brand} ${reward.value} for ${reward.costPoints} points?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Redeem',
          onPress: () => {
            redeemMutation.mutate(reward.id, {
              onSuccess: (data) => {
                setRedemption(data);
                setShowCodeModal(true);
              },
              onError: (error: any) => {
                Alert.alert('Redemption Failed', error.message || 'Unable to redeem reward');
              },
            });
          },
        },
      ]
    );
  };

  return (
    <Screen scrollable>
      <View style={styles.container}>
        <Card>
          <Text style={styles.brand}>{reward.brand}</Text>
          <Text style={styles.value}>{reward.value}</Text>
          <Text style={styles.points}>{reward.costPoints} points</Text>
          {reward.description && <Text style={styles.description}>{reward.description}</Text>}

          {summary && (
            <View style={styles.balanceInfo}>
              <Text style={styles.balanceLabel}>Your available points:</Text>
              <Text style={[styles.balanceValue, !canAfford && styles.insufficientPoints]}>
                {summary.points_available}
              </Text>
            </View>
          )}

          <Button
            title="Redeem Reward"
            onPress={handleRedeem}
            loading={redeemMutation.isPending}
            disabled={!canAfford}
            fullWidth
            style={styles.button}
          />
        </Card>
      </View>

      {/* Redemption Code Modal */}
      <Modal
        visible={showCodeModal}
        transparent
        animationType="fade"
        onRequestClose={() => {
          setShowCodeModal(false);
          navigation.goBack();
        }}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => {
            setShowCodeModal(false);
            navigation.goBack();
          }}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>🎉 Reward Redeemed!</Text>
            <Text style={styles.modalSubtitle}>Your redemption code:</Text>
            <Text style={styles.code}>{redemption?.code}</Text>
            <Text style={styles.modalInfo}>
              Use this code to claim your {redemption?.brand} {redemption?.value} reward
            </Text>
            <Button
              title="Done"
              onPress={() => {
                setShowCodeModal(false);
                navigation.goBack();
              }}
              fullWidth
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  brand: {
    ...typography.h2,
    marginBottom: spacing(1),
  },
  value: {
    ...typography.h3,
    color: colors.accent,
    marginBottom: spacing(1),
  },
  points: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing(2),
  },
  description: {
    ...typography.body,
    marginBottom: spacing(3),
  },
  balanceInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing(2),
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    marginBottom: spacing(2),
  },
  balanceLabel: {
    ...typography.body,
    color: colors.textSecondary,
  },
  balanceValue: {
    ...typography.h3,
    color: colors.success,
    fontWeight: '700',
  },
  insufficientPoints: {
    color: colors.error,
  },
  button: {
    marginTop: spacing(2),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.bg,
    borderRadius: radius.xl,
    padding: spacing(3),
    width: '85%',
    alignItems: 'center',
  },
  modalTitle: {
    ...typography.h1,
    marginBottom: spacing(2),
    textAlign: 'center',
  },
  modalSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing(1),
  },
  code: {
    ...typography.h1,
    fontSize: 32,
    color: colors.accent,
    fontWeight: '700',
    marginVertical: spacing(2),
    letterSpacing: 2,
  },
  modalInfo: {
    ...typography.small,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing(3),
  },
});
