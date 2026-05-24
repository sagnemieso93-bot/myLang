// src/components/ui/Waveform.tsx
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Colors } from '../../utils/theme';

interface WaveformProps {
  isActive: boolean;
  color?: string;
  barCount?: number;
  height?: number;
}

export function Waveform({
  isActive,
  color = Colors.primary,
  barCount = 24,
  height = 48,
}: WaveformProps) {
  const animations = useRef(
    Array.from({ length: barCount }, () => new Animated.Value(0.15))
  ).current;

  useEffect(() => {
    if (isActive) {
      const anims = animations.map((anim, i) => {
        return Animated.loop(
          Animated.sequence([
            Animated.delay(i * 40),
            Animated.spring(anim, {
              toValue: Math.random() * 0.7 + 0.2,
              tension: 80,
              friction: 4,
              useNativeDriver: false,
            }),
            Animated.spring(anim, {
              toValue: Math.random() * 0.4 + 0.1,
              tension: 80,
              friction: 4,
              useNativeDriver: false,
            }),
          ])
        );
      });
      Animated.stagger(30, anims).start();
      return () => anims.forEach(a => a.stop());
    } else {
      animations.forEach(anim => {
        Animated.spring(anim, {
          toValue: 0.15,
          tension: 60,
          friction: 8,
          useNativeDriver: false,
        }).start();
      });
    }
  }, [isActive]);

  return (
    <View style={[styles.container, { height }]}>
      {animations.map((anim, i) => (
        <Animated.View
          key={i}
          style={[
            styles.bar,
            {
              backgroundColor: color,
              opacity: isActive ? 0.9 : 0.3,
              height: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [4, height],
              }),
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  bar: {
    width: 3,
    borderRadius: 2,
    minHeight: 4,
  },
});
