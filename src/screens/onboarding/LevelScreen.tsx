// src/screens/onboarding/LevelScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { GradientButton } from '../../components/ui/GradientButton';
import { LEVELS, LEARNING_GOALS } from '../../data/appData';
import { Colors, Typography, Spacing, Radius } from '../../utils/theme';

interface LevelScreenProps {
  onComplete: (level: string, goals: string[]) => void;
}

export function LevelScreen({ onComplete }: LevelScreenProps) {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [step, setStep] = useState<'level' | 'goals'>('level');

  const toggleGoal = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedGoals(prev =>
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  const handleLevelNext = () => {
    if (selectedLevel) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setStep('goals');
    }
  };

  const handleComplete = () => {
    if (selectedLevel && selectedGoals.length > 0) {
      onComplete(selectedLevel, selectedGoals);
    }
  };

  if (step === 'level') {
    return (
      <View style={styles.container}>
        <LinearGradient colors={['#0A1628', '#0A0E1A']} style={StyleSheet.absoluteFillObject} />
        <SafeAreaView style={styles.safe}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
            <View style={styles.header}>
              <Text style={styles.stepIndicator}>Step 3 of 4</Text>
              <Text style={styles.title}>What's your current{'\n'}English level?</Text>
              <Text style={styles.subtitle}>We'll personalize lessons just for you</Text>
            </View>

            <View style={styles.levelCards}>
              {LEVELS.map(level => {
                const isSelected = selectedLevel === level.id;
                return (
                  <TouchableOpacity
                    key={level.id}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      setSelectedLevel(level.id);
                    }}
                    activeOpacity={0.85}
                  >
                    <LinearGradient
                      colors={isSelected
                        ? [Colors.primary + '25', Colors.primary + '10']
                        : ['#1C2333', '#111827']
                      }
                      style={[
                        styles.levelCard,
                        isSelected && styles.levelCardSelected,
                      ]}
                    >
                      <Text style={styles.levelIcon}>{level.icon}</Text>
                      <View style={styles.levelText}>
                        <Text style={[styles.levelLabel, isSelected && { color: Colors.primaryLight }]}>
                          {level.label}
                        </Text>
                        <Text style={styles.levelDesc}>{level.description}</Text>
                      </View>
                      <View style={[styles.radio, isSelected && styles.radioSelected]}>
                        {isSelected && <View style={styles.radioDot} />}
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                );
              })}
            </View>

            <GradientButton
              title="Continue"
              onPress={handleLevelNext}
              disabled={!selectedLevel}
            />
          </ScrollView>
        </SafeAreaView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A1628', '#0A0E1A']} style={StyleSheet.absoluteFillObject} />
      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <Text style={styles.stepIndicator}>Step 4 of 4</Text>
            <Text style={styles.title}>What do you want{'\n'}to learn?</Text>
            <Text style={styles.subtitle}>Choose all that interest you</Text>
          </View>

          <View style={styles.goalGrid}>
            {LEARNING_GOALS.map(goal => {
              const isSelected = selectedGoals.includes(goal.id);
              return (
                <TouchableOpacity
                  key={goal.id}
                  onPress={() => toggleGoal(goal.id)}
                  activeOpacity={0.85}
                  style={[
                    styles.goalChip,
                    isSelected && styles.goalChipSelected,
                  ]}
                >
                  <Text style={styles.goalIcon}>{goal.icon}</Text>
                  <Text style={[styles.goalLabel, isSelected && { color: Colors.primary }]}>
                    {goal.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <GradientButton
            title="Start Learning!"
            onPress={handleComplete}
            disabled={selectedGoals.length === 0}
            variant="green"
          />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgDark },
  safe: { flex: 1 },
  content: {
    paddingHorizontal: Spacing['2xl'],
    paddingTop: Spacing.xl,
    paddingBottom: Spacing['3xl'],
    gap: Spacing.xl,
  },
  header: { gap: Spacing.sm },
  stepIndicator: {
    fontFamily: 'Poppins_500Medium',
    fontSize: Typography.sizeSM,
    color: Colors.primary,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.size2XL,
    color: Colors.textPrimary,
    lineHeight: 36,
  },
  subtitle: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeBase,
    color: Colors.textSecondary,
  },
  levelCards: { gap: Spacing.md },
  levelCard: {
    borderRadius: Radius.xl,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.08)',
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  levelCardSelected: {
    borderColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  levelIcon: { fontSize: 32, width: 44, textAlign: 'center' },
  levelText: { flex: 1, gap: 2 },
  levelLabel: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeMD,
    color: Colors.textPrimary,
  },
  levelDesc: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: { borderColor: Colors.primary },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  goalGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  goalChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.12)',
    backgroundColor: Colors.bgCard,
  },
  goalChipSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '15',
  },
  goalIcon: { fontSize: 18 },
  goalLabel: {
    fontFamily: 'Poppins_500Medium',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
  },
});
