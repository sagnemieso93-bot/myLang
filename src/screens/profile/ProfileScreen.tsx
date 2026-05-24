// src/screens/profile/ProfileScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { ScoreRing } from '../../components/ui/ScoreRing';
import { ACHIEVEMENTS } from '../../data/appData';
import { Colors, Typography, Spacing, Radius } from '../../utils/theme';

export function ProfileScreen() {
  const { state, toggleTheme } = useApp();
  const { user } = state;
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [offlineModeOn, setOfflineModeOn] = useState(false);

  const level = Math.floor(user.xp / 500) + 1;
  const xpInLevel = user.xp % 500;
  const totalDaysLearned = user.streak > 0 ? user.streak : 0;

  const statsData = [
    { label: 'Current Level', value: `${level}`, icon: '⭐', color: Colors.orange },
    { label: 'Total XP', value: `${user.xp}`, icon: '✨', color: Colors.primary },
    { label: 'Day Streak', value: `${user.streak}`, icon: '🔥', color: Colors.orange },
    { label: 'Lessons Done', value: `${user.completedLessons.length}`, icon: '📚', color: Colors.green },
  ];

  const languageLabel = user.language === 'oromo' ? 'Afaan Oromo' : user.language === 'amharic' ? 'አማርኛ (Amharic)' : 'Not set';

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A1628', '#0A0E1A']} style={StyleSheet.absoluteFillObject} />
      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

          {/* Profile Header */}
          <LinearGradient
            colors={['#1A3A6E', '#0D1F3C']}
            style={styles.profileHeader}
          >
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarEmoji}>{user.avatar}</Text>
            </View>
            <Text style={styles.userName}>{user.name || 'Learner'}</Text>
            <View style={styles.levelBadge}>
              <Text style={styles.levelBadgeText}>Level {level} Learner</Text>
            </View>
            <Text style={styles.langLabel}>🌐 Support: {languageLabel}</Text>

            {/* XP Ring */}
            <View style={styles.xpRingRow}>
              <ScoreRing
                score={Math.round((xpInLevel / 500) * 100)}
                label="Level Progress"
                size={100}
                color={Colors.primary}
              />
            </View>
          </LinearGradient>

          {/* Stats */}
          <View style={styles.statsGrid}>
            {statsData.map((stat, i) => (
              <LinearGradient
                key={i}
                colors={[stat.color + '15', stat.color + '05']}
                style={[styles.statCard, { borderColor: stat.color + '30' }]}
              >
                <Text style={styles.statIcon}>{stat.icon}</Text>
                <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </LinearGradient>
            ))}
          </View>

          {/* Fluency Chart */}
          <Card style={styles.fluencyCard}>
            <Text style={styles.sectionTitle}>📈 Fluency Progress</Text>
            <View style={styles.fluencyBars}>
              {[
                { label: 'Pronunciation', value: 72, color: Colors.primary },
                { label: 'Fluency', value: 65, color: Colors.green },
                { label: 'Grammar', value: 58, color: Colors.orange },
                { label: 'Vocabulary', value: 81, color: '#A855F7' },
              ].map(item => (
                <View key={item.label} style={styles.fluencyRow}>
                  <Text style={styles.fluencyLabel}>{item.label}</Text>
                  <View style={styles.fluencyTrack}>
                    <View style={[
                      styles.fluencyFill,
                      { backgroundColor: item.color, width: `${item.value}%` },
                    ]} />
                  </View>
                  <Text style={[styles.fluencyValue, { color: item.color }]}>{item.value}%</Text>
                </View>
              ))}
            </View>
          </Card>

          {/* Achievements */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🏆 Achievements</Text>
          </View>
          <View style={styles.achieveGrid}>
            {ACHIEVEMENTS.map(ach => (
              <View
                key={ach.id}
                style={[
                  styles.achieveCard,
                  !ach.unlocked && styles.achieveCardLocked,
                ]}
              >
                <Text style={[styles.achIcon, !ach.unlocked && styles.achIconLocked]}>
                  {ach.unlocked ? ach.icon : '🔒'}
                </Text>
                <Text style={[styles.achTitle, !ach.unlocked && { color: Colors.textMuted }]}>
                  {ach.title}
                </Text>
                <Text style={styles.achXP}>+{ach.xp} XP</Text>
              </View>
            ))}
          </View>

          {/* Settings */}
          <Text style={[styles.sectionTitle, { marginTop: Spacing.md }]}>⚙️ Settings</Text>
          <Card style={styles.settingsCard}>
            {[
              {
                label: 'Daily Reminders',
                sub: 'Get notified to practice daily',
                icon: '🔔',
                value: notificationsOn,
                onChange: setNotificationsOn,
              },
              {
                label: 'Offline Mode Priority',
                sub: 'Use downloaded content first',
                icon: '📶',
                value: offlineModeOn,
                onChange: setOfflineModeOn,
              },
            ].map((setting, i) => (
              <View key={i} style={[
                styles.settingRow,
                i > 0 && { borderTopWidth: 1, borderTopColor: Colors.glassBorder, paddingTop: Spacing.md },
              ]}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{setting.icon}</Text>
                  <View>
                    <Text style={styles.settingLabel}>{setting.label}</Text>
                    <Text style={styles.settingSub}>{setting.sub}</Text>
                  </View>
                </View>
                <Switch
                  value={setting.value}
                  onValueChange={setting.onChange}
                  trackColor={{ false: Colors.bgSurface, true: Colors.primary + '80' }}
                  thumbColor={setting.value ? Colors.primary : Colors.textMuted}
                />
              </View>
            ))}
          </Card>

          {/* Menu Items */}
          <Card style={styles.menuCard}>
            {[
              { icon: '🌐', label: 'Change Support Language', action: () => {} },
              { icon: '📊', label: 'View Learning Analytics', action: () => {} },
              { icon: '📲', label: 'Share App with Friends', action: () => {} },
              { icon: '⭐', label: 'Rate SpeakRise', action: () => {} },
              { icon: '💬', label: 'Send Feedback', action: () => {} },
              { icon: '📄', label: 'Privacy Policy', action: () => {} },
            ].map((item, i) => (
              <TouchableOpacity
                key={i}
                onPress={item.action}
                style={[
                  styles.menuRow,
                  i > 0 && { borderTopWidth: 1, borderTopColor: Colors.glassBorder },
                ]}
                activeOpacity={0.7}
              >
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Text style={styles.menuArrow}>›</Text>
              </TouchableOpacity>
            ))}
          </Card>

          {/* App Info */}
          <View style={styles.appInfo}>
            <Text style={styles.appInfoText}>SpeakRise · Version 1.0.0</Text>
            <Text style={styles.appInfoSub}>Built with ❤️ for African Learners</Text>
            <Text style={styles.appInfoSub}>Free for your first 3 months 🎉</Text>
          </View>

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
  profileHeader: {
    borderRadius: Radius['2xl'],
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.primary + '30',
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary + '25',
    borderWidth: 2,
    borderColor: Colors.primary + '60',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 40 },
  userName: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeXL,
    color: Colors.textPrimary,
  },
  levelBadge: {
    backgroundColor: Colors.primary + '25',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
  },
  levelBadgeText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeSM,
    color: Colors.primary,
  },
  langLabel: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
  },
  xpRingRow: {
    marginTop: Spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  statCard: {
    width: '47%',
    borderRadius: Radius.xl,
    borderWidth: 1,
    padding: Spacing.md,
    gap: 4,
  },
  statIcon: { fontSize: 24 },
  statValue: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeXL,
  },
  statLabel: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
  },
  fluencyCard: { gap: Spacing.md },
  sectionHeader: { marginTop: Spacing.xs },
  sectionTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeMD,
    color: Colors.textPrimary,
  },
  fluencyBars: { gap: Spacing.md },
  fluencyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  fluencyLabel: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
    width: 100,
  },
  fluencyTrack: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  fluencyFill: {
    height: '100%',
    borderRadius: Radius.full,
  },
  fluencyValue: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeXS,
    width: 36,
    textAlign: 'right',
  },
  achieveGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  achieveCard: {
    width: '30%',
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    padding: Spacing.md,
    alignItems: 'center',
    gap: 4,
  },
  achieveCardLocked: {
    opacity: 0.4,
  },
  achIcon: { fontSize: 28 },
  achIconLocked: { opacity: 0.5 },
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
  settingsCard: { gap: Spacing.md },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, flex: 1 },
  settingIcon: { fontSize: 22 },
  settingLabel: {
    fontFamily: 'Poppins_500Medium',
    fontSize: Typography.sizeBase,
    color: Colors.textPrimary,
  },
  settingSub: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeXS,
    color: Colors.textSecondary,
  },
  menuCard: { gap: 0, padding: 0 },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  menuIcon: { fontSize: 20, width: 28, textAlign: 'center' },
  menuLabel: {
    fontFamily: 'Poppins_500Medium',
    fontSize: Typography.sizeBase,
    color: Colors.textPrimary,
    flex: 1,
  },
  menuArrow: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeLG,
    color: Colors.textMuted,
  },
  appInfo: {
    alignItems: 'center',
    gap: 4,
    paddingVertical: Spacing.md,
  },
  appInfoText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: Typography.sizeSM,
    color: Colors.textMuted,
  },
  appInfoSub: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeXS,
    color: Colors.textMuted,
  },
});
