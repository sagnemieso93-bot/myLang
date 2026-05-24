// src/screens/onboarding/WelcomeScreen.tsx
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GradientButton } from '../../components/ui/GradientButton';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../utils/theme';

const { width, height } = Dimensions.get('window');

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

export function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const logoAnim = useRef(new Animated.Value(0)).current;
  const orbAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(logoAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
      ]),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(orbAnim, { toValue: 1, duration: 3000, useNativeDriver: true }),
        Animated.timing(orbAnim, { toValue: 0, duration: 3000, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0D1F3C', '#0A0E1A', '#0A1628']}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Decorative Orbs */}
      <Animated.View style={[
        styles.orb1,
        {
          opacity: orbAnim.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0.6] }),
          transform: [{ scale: orbAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.2] }) }],
        },
      ]} />
      <Animated.View style={[
        styles.orb2,
        {
          opacity: orbAnim.interpolate({ inputRange: [0, 1], outputRange: [0.2, 0.45] }),
        },
      ]} />

      <SafeAreaView style={styles.safe}>
        {/* Logo */}
        <Animated.View style={[styles.logoArea, { opacity: logoAnim }]}>
          <LinearGradient
            colors={[Colors.primary, Colors.primaryDark]}
            style={styles.logoCircle}
          >
            <Text style={styles.logoEmoji}>🎤</Text>
          </LinearGradient>
          <View style={styles.logoTextRow}>
            <Text style={styles.logoTextBold}>Speak</Text>
            <Text style={[styles.logoTextBold, { color: Colors.green }]}>Rise</Text>
          </View>
        </Animated.View>

        {/* AI Illustration */}
        <Animated.View style={[styles.illustrationArea, { opacity: fadeAnim }]}>
          <View style={styles.aiCircleOuter}>
            <View style={styles.aiCircleInner}>
              <LinearGradient
                colors={[Colors.primary + '40', Colors.green + '20']}
                style={styles.aiGradientBg}
              >
                <Text style={styles.aiEmoji}>🌍</Text>
                <Text style={styles.aiLabel}>AI English Coach</Text>
                <Text style={styles.aiSub}>Built for Africa</Text>
              </LinearGradient>
            </View>
          </View>

          {/* Floating chips */}
          <View style={[styles.chip, styles.chip1]}>
            <Text style={styles.chipText}>🎯 Pronunciation</Text>
          </View>
          <View style={[styles.chip, styles.chip2]}>
            <Text style={styles.chipText}>🤖 AI Tutor</Text>
          </View>
          <View style={[styles.chip, styles.chip3]}>
            <Text style={styles.chipText}>📶 Works Offline</Text>
          </View>
        </Animated.View>

        {/* Text & Buttons */}
        <Animated.View style={[
          styles.bottomArea,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}>
          <Text style={styles.headline}>Speak English{'\n'}With Confidence</Text>
          <Text style={styles.subheadline}>
            Your personal AI English coach{'\n'}built for African learners.
          </Text>

          <View style={styles.buttons}>
            <GradientButton
              title="Get Started — It's Free"
              onPress={onGetStarted}
              variant="primary"
            />

            <View style={styles.socialButtons}>
              <TouchableOpacity style={styles.socialBtn} activeOpacity={0.8}>
                <Text style={styles.socialIcon}>🇬</Text>
                <Text style={styles.socialText}>Continue with Google</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialBtn} activeOpacity={0.8}>
                <Text style={styles.socialIcon}>📱</Text>
                <Text style={styles.socialText}>Continue with Phone</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.freeNote}>
              ✨ Completely free for your first 3 months
            </Text>
          </View>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgDark },
  safe: { flex: 1, paddingHorizontal: Spacing['2xl'] },
  orb1: {
    position: 'absolute',
    top: -80,
    right: -80,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: Colors.primary,
    opacity: 0.3,
  },
  orb2: {
    position: 'absolute',
    bottom: 100,
    left: -100,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: Colors.green,
    opacity: 0.15,
  },
  logoArea: {
    alignItems: 'center',
    paddingTop: Spacing['2xl'],
    gap: Spacing.sm,
  },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.glow,
  },
  logoEmoji: { fontSize: 32 },
  logoTextRow: { flexDirection: 'row', gap: 2 },
  logoTextBold: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeXL,
    color: Colors.textPrimary,
    letterSpacing: 1,
  },
  illustrationArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiCircleOuter: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(26,107,255,0.05)',
  },
  aiCircleInner: {
    width: 160,
    height: 160,
    borderRadius: 80,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(26,107,255,0.3)',
  },
  aiGradientBg: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  aiEmoji: { fontSize: 48 },
  aiLabel: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeSM,
    color: Colors.textPrimary,
  },
  aiSub: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeXS,
    color: Colors.textSecondary,
  },
  chip: {
    position: 'absolute',
    backgroundColor: Colors.bgCard,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    borderRadius: Radius.full,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  chip1: { top: 20, right: 0 },
  chip2: { bottom: 40, right: -10 },
  chip3: { bottom: 20, left: 0 },
  chipText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: Typography.sizeXS,
    color: Colors.textSecondary,
  },
  bottomArea: { paddingBottom: Spacing['2xl'] },
  headline: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.size2XL,
    color: Colors.textPrimary,
    lineHeight: 38,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subheadline: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeBase,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing['2xl'],
  },
  buttons: { gap: Spacing.md },
  socialButtons: { gap: Spacing.sm },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderRadius: Radius.xl,
    borderWidth: 1.5,
    borderColor: Colors.glassBorder,
    backgroundColor: Colors.glass,
    gap: Spacing.sm,
  },
  socialIcon: { fontSize: 20 },
  socialText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: Typography.sizeBase,
    color: Colors.textPrimary,
  },
  freeNote: {
    fontFamily: 'Nunito_700Bold',
    fontSize: Typography.sizeSM,
    color: Colors.green,
    textAlign: 'center',
  },
});
