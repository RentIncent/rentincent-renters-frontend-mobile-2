import React from 'react';
import { View, ActivityIndicator, StyleSheet, ViewProps } from 'react-native';
import { colors } from '@config/theme';

interface LoadingSpinnerProps extends ViewProps {
  size?: 'small' | 'large';
  color?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'large',
  color = colors.primary,
  style,
  ...props
}) => {
  return (
    <View style={[styles.container, style]} {...props}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.bg,
  },
});
