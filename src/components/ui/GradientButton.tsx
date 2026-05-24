// src/components/ui/GradientButton.tsx
import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../utils/theme';

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'green' | 'orange' | 'ghost' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export function GradientButton({
  title,
  onPress,
  variant = 'primary',
  size = 'lg',
  loading = false,
  disabled = false,
  icon,
  style,
  textStyle,
  fullWidth = true,
}: GradientButtonProps) {
  const gradientColors = {
    primary: Colors.gradientPrimary,
    green: Colors.gradientGreen,
    orange: Colors.gradientOrange,
    ghost: ['transparent', 'transparent'],
    glass: ['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.04)'],
  }[variant] as [string, string];

  const handlePress = () => {
    if (!disabled && !loading) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress();
    }
  };

  const sizeStyles = {
    sm: { height: 40, paddingHorizontal: 16 },
    md: { height: 48, paddingHorizontal: 20 },
    lg: { height: 56, paddingHorizontal: 24 },
  }[size];

  const textSizes = {
    sm: Typography.sizeSM,
    md: Typography.sizeBase,
    lg: Typography.sizeMD,
  }[size];

  const shadowStyle = {
    primary: Shadow.glow,
    green: Shadow.glowGreen,
    orange: Shadow.glowOrange,
    ghost: {},
    glass: {},
  }[variant];

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[
        styles.wrapper,
        fullWidth && styles.fullWidth,
        shadowStyle,
        style,
      ]}
    >
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[
          styles.gradient,
          sizeStyles,
          variant === 'ghost' && styles.ghostBorder,
          variant === 'glass' && styles.glassBorder,
          disabled && styles.disabled,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={Colors.textPrimary} size="small" />
        ) : (
          <>
            {icon && <>{icon}</>}
            <Text style={[
              styles.text,
              { fontSize: textSizes },
              icon && styles.textWithIcon,
              textStyle,
            ]}>
              {title}
            </Text>
          </>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: Radius.xl,
    overflow: 'hidden',
  },
  fullWidth: {
    width: '100%',
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.xl,
    gap: 8,
  },
  ghostBorder: {
    borderWidth: 1.5,
    borderColor: Colors.glassBorder,
  },
  glassBorder: {
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.textPrimary,
    letterSpacing: 0.3,
  },
  textWithIcon: {
    marginLeft: 4,
  },
});
