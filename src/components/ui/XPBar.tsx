// src/components/ui/XPBar.tsx
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Colors, Typography, Spacing, Radius } from '../../utils/theme';

interface XPBarProps {
  current: number;
  max: number;
  level: number;
  showLabel?: boolean;
  height?: number;
  color?: string;
}

export function XPBar({
  current,
  max,
  level,
  showLabel = true,
  height = 8,
  color = Colors.primary,
}: XPBarProps) {
  const animWidth = useRef(new Animated.Value(0)).current;
  const percentage = Math.min((current / max) * 100, 100);

  useEffect(() => {
    Animated.spring(animWidth, {
      toValue: percentage,
      tension: 60,
      friction: 8,
      useNativeDriver: false,
    }).start();
  }, [percentage]);

  return (
    <View style={styles.container}>
      {showLabel && (
        <View style={styles.labelRow}>
          <Text style={styles.levelText}>Level {level}</Text>
          <Text style={styles.xpText}>{current} / {max} XP</Text>
        </View>
      )}
      <View style={[styles.track, { height }]}>
        <Animated.View
          style={[
            styles.fill,
            {
              height,
              backgroundColor: color,
              width: animWidth.interpolate({
                inputRange: [0, 100],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
        <View style={[styles.shimmer, { height }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  levelText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeSM,
    color: Colors.textPrimary,
  },
  xpText: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
  },
  track: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: Radius.full,
    overflow: 'hidden',
    position: 'relative',
  },
  fill: {
    borderRadius: Radius.full,
    position: 'absolute',
    left: 0,
    top: 0,
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: Radius.full,
  },
});
