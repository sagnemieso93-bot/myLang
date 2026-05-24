// src/screens/community/CommunityScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { LEADERBOARD } from '../../data/appData';
import { Colors, Typography, Spacing, Radius } from '../../utils/theme';

const SPEAKING_CLUBS = [
  {
    id: 'sc1',
    name: 'Morning Speakers',
    members: 234,
    icon: '🌅',
    time: 'Daily 7AM',
    level: 'All levels',
    color: Colors.orange,
  },
  {
    id: 'sc2',
    name: 'Business English',
    members: 187,
    icon: '💼',
    time: 'Weekdays 6PM',
    level: 'Intermediate+',
    color: Colors.primary,
  },
  {
    id: 'sc3',
    name: 'Ethiopian Learners',
    members: 412,
    icon: '🇪🇹',
    time: 'Daily 8PM',
    level: 'All levels',
    color: Colors.green,
  },
  {
    id: 'sc4',
    name: 'Story Tellers',
    members: 98,
    icon: '📖',
    time: 'Weekends',
    level: 'Beginner-friendly',
    color: '#A855F7',
  },
];

export function CommunityScreen() {
  const { state } = useApp();
  const [tab, setTab] = useState<'leaderboard' | 'clubs'>('leaderboard');

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A1628', '#0A0E1A']} style={StyleSheet.absoluteFillObject} />
      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <Text style={styles.pageTitle}>🌍 Community</Text>
          <Text style={styles.pageSubtitle}>Learn together, grow together</Text>

          {/* Weekly Challenge Banner */}
          <LinearGradient
            colors={[Colors.primary + '30', Colors.green + '15']}
            style={styles.challengeBanner}
          >
            <View style={styles.challengeLeft}>
              <Text style={styles.challengeLabel}>⚡ Weekly Challenge</Text>
              <Text style={styles.challengeTitle}>
                Speak for 30 minutes this week
              </Text>
              <View style={styles.challengeTrack}>
                <View style={[styles.challengeFill, { width: '40%' }]} />
              </View>
              <Text style={styles.challengeSub}>12 / 30 min · 3 days left</Text>
            </View>
            <Text style={styles.challengeEmoji}>🏆</Text>
          </LinearGradient>

          {/* Tabs */}
          <View style={styles.tabs}>
            {(['leaderboard', 'clubs'] as const).map(t => (
              <TouchableOpacity
                key={t}
                onPress={() => setTab(t)}
                style={[styles.tab, tab === t && styles.tabActive]}
              >
                <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
                  {t === 'leaderboard' ? '🏅 Leaderboard' : '🗣️ Speaking Clubs'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {tab === 'leaderboard' ? (
            <>
              <View style={styles.periodRow}>
                {['This Week', 'This Month', 'All Time'].map((p, i) => (
                  <TouchableOpacity
                    key={p}
                    style={[styles.periodBtn, i === 0 && styles.periodBtnActive]}
                  >
                    <Text style={[styles.periodText, i === 0 && styles.periodTextActive]}>{p}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Top 3 Podium */}
              <View style={styles.podium}>
                {[LEADERBOARD[1], LEADERBOARD[0], LEADERBOARD[2]].map((user, i) => {
                  const podiumOrder = [2, 1, 3];
                  const heights = [90, 120, 70];
                  const podiumColors = ['#C0C0C0', '#FFD700', '#CD7F32'];
                  return (
                    <View key={user.rank} style={[styles.podiumCol, { marginTop: i === 1 ? 0 : 20 }]}>
                      <Text style={styles.podiumAvatar}>{user.avatar}</Text>
                      <Text style={styles.podiumName} numberOfLines={1}>{user.name}</Text>
                      <Text style={styles.podiumFlag}>{user.country}</Text>
                      <View style={[
                        styles.podiumBlock,
                        { height: heights[i], backgroundColor: podiumColors[i] + '30' },
                      ]}>
                        <Text style={[styles.podiumRank, { color: podiumColors[i] }]}>
                          #{podiumOrder[i]}
                        </Text>
                        <Text style={styles.podiumXP}>{user.xp} XP</Text>
                      </View>
                    </View>
                  );
                })}
              </View>

              {/* Full Leaderboard */}
              <View style={styles.leaderList}>
                {LEADERBOARD.map(user => (
                  <LinearGradient
                    key={user.rank}
                    colors={
                      user.isUser
                        ? [Colors.primary + '20', Colors.primary + '08']
                        : ['#1C2333', '#111827']
                    }
                    style={[
                      styles.leaderRow,
                      user.isUser && { borderColor: Colors.primary + '40' },
                    ]}
                  >
                    <Text style={[
                      styles.leaderRank,
                      user.rank <= 3 && {
                        color: user.rank === 1 ? '#FFD700' : user.rank === 2 ? '#C0C0C0' : '#CD7F32',
                      },
                    ]}>
                      {user.rank <= 3 ? ['🥇', '🥈', '🥉'][user.rank - 1] : `#${user.rank}`}
                    </Text>
                    <Text style={styles.leaderAvatar}>{user.avatar}</Text>
                    <View style={styles.leaderInfo}>
                      <Text style={[styles.leaderName, user.isUser && { color: Colors.primary }]}>
                        {user.name} {user.isUser ? '(You)' : ''}
                      </Text>
                      <Text style={styles.leaderStreak}>🔥 {user.streak} day streak</Text>
                    </View>
                    <Text style={styles.leaderFlag}>{user.country}</Text>
                    <View style={styles.leaderXPBadge}>
                      <Text style={styles.leaderXP}>{(user.xp / 1000).toFixed(1)}k XP</Text>
                    </View>
                  </LinearGradient>
                ))}
              </View>
            </>
          ) : (
            <>
              <Text style={styles.clubsIntro}>
                Join a speaking club to practice with fellow learners and build confidence together.
              </Text>
              <View style={styles.clubList}>
                {SPEAKING_CLUBS.map(club => (
                  <TouchableOpacity key={club.id} activeOpacity={0.85}>
                    <LinearGradient
                      colors={[club.color + '15', '#111827']}
                      style={[styles.clubCard, { borderColor: club.color + '30' }]}
                    >
                      <Text style={styles.clubIcon}>{club.icon}</Text>
                      <View style={styles.clubInfo}>
                        <Text style={styles.clubName}>{club.name}</Text>
                        <Text style={styles.clubMeta}>
                          {club.members} members · {club.time}
                        </Text>
                        <View style={[
                          styles.levelBadge,
                          { backgroundColor: club.color + '20' },
                        ]}>
                          <Text style={[styles.levelBadgeText, { color: club.color }]}>
                            {club.level}
                          </Text>
                        </View>
                      </View>
                      <View style={[styles.joinBtn, { backgroundColor: club.color + '25', borderColor: club.color + '50' }]}>
                        <Text style={[styles.joinBtnText, { color: club.color }]}>Join</Text>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Friend Challenge */}
              <Card style={styles.friendCard}>
                <Text style={styles.friendTitle}>👥 Challenge a Friend</Text>
                <Text style={styles.friendSub}>
                  Invite friends and compete on weekly XP. Learning is more fun together!
                </Text>
                <TouchableOpacity style={styles.inviteBtn} activeOpacity={0.8}>
                  <Text style={styles.inviteBtnText}>📲 Invite Friends</Text>
                </TouchableOpacity>
              </Card>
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
  scroll: { paddingHorizontal: Spacing.xl, paddingTop: Spacing.xl, gap: Spacing.base },
  pageTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeXL,
    color: Colors.textPrimary,
  },
  pageSubtitle: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeBase,
    color: Colors.textSecondary,
  },
  challengeBanner: {
    borderRadius: Radius.xl,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.primary + '30',
    gap: Spacing.md,
  },
  challengeLeft: { flex: 1, gap: Spacing.xs },
  challengeLabel: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeSM,
    color: Colors.orange,
  },
  challengeTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeBase,
    color: Colors.textPrimary,
    lineHeight: 22,
  },
  challengeTrack: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  challengeFill: {
    height: '100%',
    backgroundColor: Colors.green,
    borderRadius: Radius.full,
  },
  challengeSub: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeXS,
    color: Colors.textSecondary,
  },
  challengeEmoji: { fontSize: 40 },
  tabs: {
    flexDirection: 'row',
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.xl,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.lg,
    alignItems: 'center',
  },
  tabActive: { backgroundColor: Colors.primary },
  tabText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
  },
  tabTextActive: { color: Colors.textPrimary },
  periodRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  periodBtn: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    backgroundColor: Colors.glass,
  },
  periodBtnActive: {
    backgroundColor: Colors.primary + '25',
    borderColor: Colors.primary,
  },
  periodText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: Typography.sizeXS,
    color: Colors.textSecondary,
  },
  periodTextActive: { color: Colors.primary },
  podium: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: Spacing.md,
    paddingVertical: Spacing.md,
  },
  podiumCol: { alignItems: 'center', gap: 4, flex: 1 },
  podiumAvatar: { fontSize: 28 },
  podiumName: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeXS,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  podiumFlag: { fontSize: 14 },
  podiumBlock: {
    width: '100%',
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: Spacing.sm,
  },
  podiumRank: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeLG,
  },
  podiumXP: {
    fontFamily: 'Nunito_700Bold',
    fontSize: Typography.sizeXS,
    color: Colors.textSecondary,
  },
  leaderList: { gap: Spacing.sm },
  leaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  leaderRank: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeBase,
    color: Colors.textSecondary,
    width: 32,
    textAlign: 'center',
  },
  leaderAvatar: { fontSize: 24 },
  leaderInfo: { flex: 1, gap: 2 },
  leaderName: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeBase,
    color: Colors.textPrimary,
  },
  leaderStreak: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeXS,
    color: Colors.textSecondary,
  },
  leaderFlag: { fontSize: 18 },
  leaderXPBadge: {
    backgroundColor: Colors.primary + '20',
    borderRadius: Radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  leaderXP: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeXS,
    color: Colors.primary,
  },
  clubsIntro: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeBase,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  clubList: { gap: Spacing.md },
  clubCard: {
    borderRadius: Radius.xl,
    borderWidth: 1,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  clubIcon: { fontSize: 36 },
  clubInfo: { flex: 1, gap: Spacing.xs },
  clubName: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeMD,
    color: Colors.textPrimary,
  },
  clubMeta: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
  },
  levelBadge: {
    alignSelf: 'flex-start',
    borderRadius: Radius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  levelBadgeText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeXS,
  },
  joinBtn: {
    borderRadius: Radius.lg,
    borderWidth: 1.5,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  joinBtnText: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeSM,
  },
  friendCard: { gap: Spacing.md },
  friendTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeMD,
    color: Colors.textPrimary,
  },
  friendSub: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeBase,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  inviteBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.xl,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  inviteBtnText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeBase,
    color: Colors.textPrimary,
  },
});
