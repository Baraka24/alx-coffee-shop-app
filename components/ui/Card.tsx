import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors, BorderRadius, Shadows, Spacing } from '../../constants/theme';
import { useColorScheme } from '../../hooks/use-color-scheme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: keyof typeof Spacing;
  shadow?: 'small' | 'medium' | 'large' | 'none';
}

export default function Card({
  children,
  style,
  padding = 'md',
  shadow = 'small',
}: CardProps) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const cardStyle: ViewStyle = {
    backgroundColor: theme.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing[padding],
    ...(shadow !== 'none' ? Shadows[shadow] : {}),
  };

  return <View style={[cardStyle, style]}>{children}</View>;
}
