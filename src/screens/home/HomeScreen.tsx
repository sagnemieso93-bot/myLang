// src/screens/home/HomeScreen.tsx
import React, { useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { XPBar } from '../../components/ui/XPBar';
import { StreakBadge } from '../../components/ui/StreakBadge';
import { Card } from '../../components/ui/Card';
import { Waveform } from '../../components/ui/Waveform';
import { LESSON_CATEGORIES, ACHIEVEMENTS, DAILY_TIPS } from '../../data/appData';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../utils/theme';

const { width } = Dimensions.get('window');

interface HomeScreenProps {
  onStartSpeaking: () => void;
  onGoToLearn: () => void;
}

export function HomeScreen({ onStartSpeaking, onGoToLearn }: HomeScreenProps) {
  const { state } = useApp();
  const { user } = state;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const level = Math.floor(user.xp / 500) + 1;
  const xpInLevel = user.xp % 500;
  const xpToNext = 500;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const tip = DAILY_TIPS[user.language || 'oromo']?.[0] || '';

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.08, duration: 1200, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const unlockedAchievements = ACHIEVEMENTS.filter(a => a.unlocked);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0D1F3C', '#0A0E1A']}
        style={StyleSheet.absoluteFillObject}
      />

      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Header */}
          <Animated.View style={[styles.header, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
            <View style={styles.headerLeft}>
              <Text style={styles.greeting}>{getGreeting()}, {user.name || 'Learner'} 👋</Text>
              <Text style={styles.subGreeting}>
                {user.streak > 0
                  ? `You're on a ${user.streak}-day streak! Keep it up!`
                  : 'Ready to start learning today?'}
              </Text>
            </View>
            <View style={styles.headerRight}>
              <StreakBadge count={user.streak} size="md" animate />
            </View>
          </Animated.View>

          {/* XP Bar */}
          <Animated.View style={{ opacity: fadeAnim }}>
            <Card style={styles.xpCard}>
              <XPBar current={xpInLevel} max={xpToNext} level={level} />
              <View style={styles.xpStats}>
                <View style={styles.xpStat}>
                  <Text style={styles.xpStatValue}>{user.xp}</Text>
                  <Text style={styles.xpStatLabel}>Total XP</Text>
                </View>
                <View style={styles.xpStatDivider} />
                <View style={styles.xpStat}>
                  <Text style={styles.xpStatValue}>{user.completedLessons.length}</Text>
                  <Text style={styles.xpStatLabel}>Lessons Done</Text>
                </View>
                <View style={styles.xpStatDivider} />
                <View style={styles.xpStat}>
                  <Text style={styles.xpStatValue}>{state.todayMinutes}m</Text>
                  <Text style={styles.xpStatLabel}>Today</Text>
                </View>
              </View>
            </Card>
          </Animated.View>

          {/* AI Speaking Card */}
          <TouchableOpacity onPress={onStartSpeaking} activeOpacity={0.9}>
            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <LinearGradient
                colors={['#1A3A6E', '#0D1F3C']}
                style={styles.speakCard}
              >
                <View style={styles.speakBorder}>
                  <LinearGradient
                    colors={[Colors.primary, Colors.green]}
                    style={styles.speakGradientBorder}
                  />
                </View>

                <View style={styles.speakLeft}>
                  <View style={styles.aiAvatar}>
                    <Text style={styles.aiAvatarEmoji}>🤖</Text>
                  </View>
                  <View style={styles.speakText}>
                    <Text style={styles.speakTitle}>Talk With Your{'\n'}AI Coach</Text>
                    <Text style={styles.speakSub}>Tap to start speaking</Text>
                  </View>
                </View>

                <View style={styles.speakRight}>
                  <Waveform isActive={false} color={Colors.primaryLight} barCount={12} height={40} />
                  <View style={styles.micButton}>
                    <LinearGradient
                      colors={Colors.gradientPrimary as [string, string]}
                      style={styles.micGradient}
                    >
                      <Text style={styles.micEmoji}>🎤</Text>
                    </LinearGradient>
                  </View>
                </View>
              </LinearGradient>
            </Animated.View>
          </TouchableOpacity>

          {/* Daily Goal */}
          <Card style={styles.goalCard}>
            <View style={styles.goalHeader}>
              <Text style={styles.goalTitle}>🎯 Daily Goal</Text>
              <Text style={styles.goalPercent}>
                {Math.min(Math.round((state.todayMinutes / state.dailyGoalMinutes) * 100), 100)}%
              </Text>
            </View>
            <View style={styles.goalTrack}>
              <View style={[
                styles.goalFill,
                { width: `${Math.min((state.todayMinutes / state.dailyGoalMinutes) * 100, 100)}%` },
              ]} />
            </View>
            <Text style={styles.goalSub}>
              {state.todayMinutes} / {state.dailyGoalMinutes} min today
            </Text>
          </Card>

          {/* Daily Tip */}
          {tip && (
            <Card variant="glass" style={styles.tipCard}>
              <Text style={styles.tipLabel}>💡 Daily Tip</Text>
              <Text style={styles.tipText}>{tip}</Text>
            </Card>
          )}

          {/* Continue Learning */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Continue Learning</Text>
            <TouchableOpacity onPress={onGoToLearn}>
              <Text style={styles.seeAll}>See all →</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
            {LESSON_CATEGORIES.slice(0, 4).map(cat => (
              <TouchableOpacity key={cat.id} onPress={onGoToLearn} activeOpacity={0.85}>
                <LinearGradient
                  colors={[cat.color + '25', cat.color + '10']}
                  style={styles.categoryCard}
                >
                  <Text style={styles.catIcon}>{cat.icon}</Text>
                  <Text style={styles.catTitle}>{cat.title}</Text>
                  <View style={styles.catProgress}>
                    <View style={styles.catTrack}>
                      <View style={[
                        styles.catFill,
                        {
                          backgroundColor: cat.color,
                          width: `${(cat.completedLessons / cat.totalLessons) * 100}%`,
                        },
                      ]} />
                    </View>
                    <Text style={[styles.catProgressText, { color: cat.color }]}>
                      {cat.completedLessons}/{cat.totalLessons}
                    </Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Achievements */}
          {unlockedAchievements.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, { marginTop: Spacing.md }]}>
                🏆 Your Achievements
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.achievementsScroll}
              >
                {unlockedAchievements.map(ach => (
                  <View key={ach.id} style={styles.achievementBadge}>
                    <Text style={styles.achIcon}>{ach.icon}</Text>
                    <Text style={styles.achTitle}>{ach.title}</Text>
                    <Text style={styles.achXP}>+{ach.xp} XP</Text>
                  </View>
                ))}
              </ScrollView>
            </>
          )}

          <View style={{ height: 100 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgDark },
  safe: { flex: 1 },
  scroll: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    gap: Spacing.base,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
  },
  headerLeft: { flex: 1, gap: 4 },
  headerRight: { paddingTop: 4 },
  greeting: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeLG,
    color: Colors.textPrimary,
    lineHeight: 28,
  },
  subGreeting: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  xpCard: { gap: Spacing.md },
  xpStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.06)',
  },
  xpStat: { alignItems: 'center', gap: 2 },
  xpStatValue: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeMD,
    color: Colors.textPrimary,
  },
  xpStatLabel: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeXS,
    color: Colors.textSecondary,
  },
  xpStatDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  speakCard: {
    borderRadius: Radius.xl,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.primary + '40',
    overflow: 'hidden',
    position: 'relative',
    ...Shadow.glow,
  },
  speakBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
  },
  speakGradientBorder: {
    flex: 1,
    opacity: 0.6,
  },
  speakLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, flex: 1 },
  aiAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary + '25',
    borderWidth: 1,
    borderColor: Colors.primary + '50',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiAvatarEmoji: { fontSize: 28 },
  speakText: { gap: 4 },
  speakTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeMD,
    color: Colors.textPrimary,
    lineHeight: 22,
  },
  speakSub: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
  },
  speakRight: { alignItems: 'center', gap: Spacing.sm },
  micButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
    ...Shadow.glow,
  },
  micGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micEmoji: { fontSize: 20 },
  goalCard: { gap: Spacing.sm },
  goalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  goalTitle: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeBase,
    color: Colors.textPrimary,
  },
  goalPercent: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeBase,
    color: Colors.green,
  },
  goalTrack: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  goalFill: {
    height: '100%',
    backgroundColor: Colors.green,
    borderRadius: Radius.full,
  },
  goalSub: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
  },
  tipCard: { gap: Spacing.xs },
  tipLabel: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeSM,
    color: Colors.orange,
  },
  tipText: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  sectionTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeMD,
    color: Colors.textPrimary,
  },
  seeAll: {
    fontFamily: 'Poppins_500Medium',
    fontSize: Typography.sizeSM,
    color: Colors.primary,
  },
  categoryScroll: { gap: Spacing.md, paddingRight: Spacing.xl },
  categoryCard: {
    width: 140,
    borderRadius: Radius.xl,
    padding: Spacing.md,
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  catIcon: { fontSize: 28 },
  catTitle: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeSM,
    color: Colors.textPrimary,
    lineHeight: 18,
  },
  catProgress: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  catTrack: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  catFill: { height: '100%', borderRadius: Radius.full },
  catProgressText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: Typography.sizeXS,
  },
  achievementsScroll: { gap: Spacing.md, paddingRight: Spacing.xl },
  achievementBadge: {
    width: 100,
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.xl,
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  achIcon: { fontSize: 32 },
  achTitle: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeXS,
    color: Colors.textPrimary,
    textAlign: 'center',
    lineHeight: 14,
  },
  achXP: {
    fontFamily: 'Nunito_700Bold',
    fontSize: Typography.sizeXS,
    color: Colors.green,
  },
});
