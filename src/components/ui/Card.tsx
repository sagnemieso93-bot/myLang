// src/components/ui/Card.tsx
import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Radius, Spacing, Shadow } from '../../utils/theme';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'glass' | 'gradient' | 'elevated';
  style?: ViewStyle;
  padding?: number;
  gradientColors?: [string, string];
}

export function Card({
  children,
  variant = 'default',
  style,
  padding = Spacing.base,
  gradientColors,
}: CardProps) {
  if (variant === 'gradient' && gradientColors) {
    return (
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.base, styles.gradient, { padding }, style]}
      >
        {children}
      </LinearGradient>
    );
  }

  return (
    <View style={[
      styles.base,
      styles[variant],
      { padding },
      style,
    ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.xl,
    overflow: 'hidden',
  },
  default: {
    backgroundColor: Colors.bgCard,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  glass: {
    backgroundColor: Colors.glass,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  gradient: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  elevated: {
    backgroundColor: Colors.bgCardLight,
    ...Shadow.md,
  },
});
