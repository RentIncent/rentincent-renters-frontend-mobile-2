import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { colors, radius, shadow, spacing } from '@config/theme';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  noPadding?: boolean;
  variant?: 'default' | 'elevated';
}

export const Card: React.FC<CardProps> = ({
  children,
  noPadding = false,
  variant = 'default',
  style,
  ...props
}) => {
  return (
    <View
      style={[
        styles.card,
        variant === 'elevated' && styles.elevated,
        noPadding && styles.noPadding,
        style
      ]}
      {...props}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: spacing(2),
    ...shadow.md,
  },
  elevated: {
    borderWidth: 0,
    ...shadow.lg,
  },
  noPadding: {
    padding: 0,
  },
});
