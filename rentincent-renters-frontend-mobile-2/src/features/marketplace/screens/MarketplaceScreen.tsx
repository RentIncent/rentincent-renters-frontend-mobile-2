import React from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '@components/layout/Screen';
import { Card } from '@components/ui/Card';
import { LoadingSpinner } from '@components/ui/LoadingSpinner';
import { RewardCard } from '@components/reward/RewardCard';
import { useMarketplace } from '@hooks/queries/useMarketplace';
import { MarketplaceStackParamList } from '@/types/navigation';
import { Reward } from '@/types/api';
import { spacing, typography, colors } from '@config/theme';

type NavigationProp = NativeStackNavigationProp<MarketplaceStackParamList, 'MarketplaceHome'>;

export default function MarketplaceScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { data: marketplace, isLoading, refetch, isRefetching } = useMarketplace();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!marketplace || Object.keys(marketplace).length === 0) {
    return (
      <Screen scrollable>
        <View style={styles.container}>
          <Card style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No rewards available</Text>
            <Text style={styles.emptyText}>
              Check back later for amazing rewards
            </Text>
          </Card>
        </View>
      </Screen>
    );
  }

  const categories = Object.keys(marketplace);

  return (
    <Screen noPadding>
      <FlatList
        data={categories}
        keyExtractor={(category) => category}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={() => refetch()} />
        }
        contentContainerStyle={styles.listContent}
        renderItem={({ item: category }) => {
          const rewards = marketplace[category];
          return (
            <View style={styles.categorySection}>
              <Text style={styles.categoryTitle}>{category}</Text>
              <View style={styles.rewardsGrid}>
                {rewards.map((reward: Reward) => (
                  <RewardCard
                    key={reward.id}
                    reward={reward}
                    onPress={() => navigation.navigate('RewardDetail', { reward })}
                  />
                ))}
              </View>
            </View>
          );
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing(2),
  },
  listContent: {
    padding: spacing(2),
  },
  categorySection: {
    marginBottom: spacing(3),
  },
  categoryTitle: {
    ...typography.h2,
    marginBottom: spacing(2),
  },
  rewardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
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
});
