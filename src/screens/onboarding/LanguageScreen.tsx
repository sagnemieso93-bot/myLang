// src/screens/onboarding/LanguageScreen.tsx
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { GradientButton } from '../../components/ui/GradientButton';
import { LANGUAGES } from '../../data/appData';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../utils/theme';

const { width } = Dimensions.get('window');

interface LanguageScreenProps {
  onSelect: (lang: 'oromo' | 'amharic') => void;
}

export function LanguageScreen({ onSelect }: LanguageScreenProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const buttonAnim = useRef(new Animated.Value(0)).current;
  const cardScales = useRef(LANGUAGES.map(() => new Animated.Value(1))).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleSelect = (id: string, index: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelected(id);

    Animated.sequence([
      Animated.spring(cardScales[index], {
        toValue: 0.97,
        tension: 200,
        friction: 5,
        useNativeDriver: true,
      }),
      Animated.spring(cardScales[index], {
        toValue: 1,
        tension: 200,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.spring(buttonAnim, {
      toValue: 1,
      tension: 80,
      friction: 8,
      useNativeDriver: true,
    }).start();
  };

  const handleContinue = () => {
    if (selected) onSelect(selected as 'oromo' | 'amharic');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0A1628', '#0A0E1A']}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={styles.orb} />

      <SafeAreaView style={styles.safe}>
        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.mascot}>
              <LinearGradient
                colors={[Colors.primary + '30', Colors.green + '20']}
                style={styles.mascotGradient}
              >
                <Text style={styles.mascotEmoji}>🤖</Text>
              </LinearGradient>
            </View>
            <Text style={styles.title}>Choose Your{'\n'}Support Language</Text>
            <Text style={styles.subtitle}>
              We'll personalize your English learning{'\n'}experience just for you.
            </Text>
          </View>

          {/* Language Cards */}
          <View style={styles.cards}>
            {LANGUAGES.map((lang, index) => {
              const isSelected = selected === lang.id;
              return (
                <Animated.View
                  key={lang.id}
                  style={{ transform: [{ scale: cardScales[index] }] }}
                >
                  <TouchableOpacity
                    onPress={() => handleSelect(lang.id, index)}
                    activeOpacity={0.9}
                  >
                    <LinearGradient
                      colors={
                        isSelected
                          ? [lang.accentColor + '25', lang.accentColor + '10']
                          : ['#1C2333', '#111827']
                      }
                      style={[
                        styles.card,
                        isSelected && {
                          borderColor: lang.accentColor,
                          shadowColor: lang.accentColor,
                          shadowOpacity: 0.5,
                          shadowRadius: 16,
                          elevation: 10,
                        },
                      ]}
                    >
                      <View style={styles.cardLeft}>
                        <View style={[
                          styles.iconCircle,
                          { backgroundColor: lang.accentColor + '20' },
                        ]}>
                          <Text style={styles.langEmoji}>{lang.emoji}</Text>
                        </View>
                        <View>
                          <Text style={styles.langLabel}>{lang.nativeLabel}</Text>
                          <Text style={styles.langSubtitle}>{lang.subtitle}</Text>
                        </View>
                      </View>

                      <View style={[
                        styles.checkCircle,
                        isSelected && {
                          backgroundColor: lang.accentColor,
                          borderColor: lang.accentColor,
                        },
                      ]}>
                        {isSelected && (
                          <Text style={styles.checkmark}>✓</Text>
                        )}
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </View>

          {/* Culture Note */}
          <View style={styles.note}>
            <Text style={styles.noteText}>
              🌍 More languages coming soon — Tigrinya, Somali, Swahili & more
            </Text>
          </View>

          {/* Continue Button */}
          <Animated.View style={{
            opacity: buttonAnim,
            transform: [{
              translateY: buttonAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              }),
            }],
          }}>
            <GradientButton
              title="Continue"
              onPress={handleContinue}
              disabled={!selected}
            />
          </Animated.View>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgDark },
  safe: { flex: 1 },
  orb: {
    position: 'absolute',
    top: -60,
    left: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: Colors.primary,
    opacity: 0.08,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing['2xl'],
    paddingTop: Spacing.xl,
    paddingBottom: Spacing['2xl'],
    gap: Spacing.xl,
  },
  header: { alignItems: 'center', gap: Spacing.md },
  mascot: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  mascotGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mascotEmoji: { fontSize: 36 },
  title: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.size2XL,
    color: Colors.textPrimary,
    textAlign: 'center',
    lineHeight: 36,
  },
  subtitle: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeBase,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  cards: { gap: Spacing.md },
  card: {
    borderRadius: Radius.xl,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.08)',
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langEmoji: { fontSize: 28 },
  langLabel: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeMD,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  langSubtitle: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeXS,
    color: Colors.textSecondary,
    maxWidth: width * 0.5,
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 14,
    color: Colors.textPrimary,
  },
  note: {
    backgroundColor: Colors.glass,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  noteText: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
