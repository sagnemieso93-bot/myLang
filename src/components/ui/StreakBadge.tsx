// src/components/ui/StreakBadge.tsx
import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Radius } from '../../utils/theme';

interface StreakBadgeProps {
  count: number;
  size?: 'sm' | 'md' | 'lg';
  animate?: boolean;
}

export function StreakBadge({ count, size = 'md', animate = false }: StreakBadgeProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animate) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [animate]);

  const sizes = {
    sm: { container: 32, emoji: 14, text: 11 },
    md: { container: 48, emoji: 20, text: 13 },
    lg: { container: 64, emoji: 28, text: 16 },
  }[size];

  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={[Colors.orange, Colors.orangeDark]}
        style={[
          styles.container,
          { width: sizes.container, height: sizes.container, borderRadius: sizes.container / 2 },
        ]}
      >
        <Text style={{ fontSize: sizes.emoji }}>🔥</Text>
      </LinearGradient>
      <Text style={[styles.count, { fontSize: sizes.text }]}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    gap: 2,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.orange,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 8,
  },
  count: {
    fontFamily: 'Poppins_700Bold',
    color: Colors.orange,
    letterSpacing: 0.5,
  },
});
