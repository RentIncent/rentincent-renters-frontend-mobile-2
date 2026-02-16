import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { Screen } from '@components/layout/Screen';
import { Card } from '@components/ui/Card';
import { Button } from '@components/ui/Button';
import { useAuth } from '@hooks/useAuth';
import { spacing, typography, colors } from '@config/theme';
import Constants from 'expo-constants';

export default function ProfileScreen() {
  const { user, logout, isLoggingOut } = useAuth();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => logout(),
      },
    ]);
  };

  return (
    <Screen scrollable>
      <View style={styles.container}>
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Profile</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Name:</Text>
            <Text style={styles.value}>{user?.name}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.value}>{user?.email}</Text>
          </View>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Rental Details</Text>
          <Text style={styles.placeholder}>
            Your rental information will appear here once connected to the backend
          </Text>
        </Card>

        <Button
          title="Logout"
          variant="outline"
          onPress={handleLogout}
          loading={isLoggingOut}
          fullWidth
        />

        <Text style={styles.version}>
          Version {Constants.expoConfig?.version || '1.0.0'}
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    marginBottom: spacing(2),
  },
  cardTitle: {
    ...typography.h3,
    marginBottom: spacing(2),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing(1),
  },
  label: {
    ...typography.body,
    fontWeight: '600',
  },
  value: {
    ...typography.body,
    color: colors.textSecondary,
  },
  placeholder: {
    ...typography.body,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  version: {
    ...typography.small,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing(4),
  },
});
