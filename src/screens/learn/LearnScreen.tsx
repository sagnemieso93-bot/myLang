// src/screens/learn/LearnScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { GradientButton } from '../../components/ui/GradientButton';
import { LESSON_CATEGORIES, LESSONS } from '../../data/appData';
import { Colors, Typography, Spacing, Radius } from '../../utils/theme';

interface LearnScreenProps {
  onStartLesson: (lessonId: string) => void;
}

export function LearnScreen({ onStartLesson }: LearnScreenProps) {
  const { state, completeLesson } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeLesson, setActiveLesson] = useState<any>(null);

  const openCategory = (catId: string) => setSelectedCategory(catId);
  const closeCategory = () => setSelectedCategory(null);

  const openLesson = (lesson: any) => {
    if (!lesson.locked) setActiveLesson(lesson);
  };

  const handleCompleteLesson = () => {
    if (activeLesson) {
      completeLesson(activeLesson.id, activeLesson.xp);
      setActiveLesson(null);
    }
  };

  const completedIds = state.user.completedLessons;

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A1628', '#0A0E1A']} style={StyleSheet.absoluteFillObject} />
      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <Text style={styles.pageTitle}>📚 Learn English</Text>
          <Text style={styles.pageSubtitle}>Choose a topic to start learning</Text>

          {/* Search hint */}
          <TouchableOpacity style={styles.searchBar} activeOpacity={0.8}>
            <Text style={styles.searchIcon}>🔍</Text>
            <Text style={styles.searchPlaceholder}>Search lessons, topics, words...</Text>
          </TouchableOpacity>

          {/* Category Grid */}
          <View style={styles.grid}>
            {LESSON_CATEGORIES.map(cat => {
              const progress = cat.completedLessons / cat.totalLessons;
              return (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => openCategory(cat.id)}
                  activeOpacity={0.85}
                  style={styles.gridCell}
                >
                  <LinearGradient
                    colors={[cat.color + '20', cat.color + '08']}
                    style={styles.catCard}
                  >
                    <Text style={styles.catCardIcon}>{cat.icon}</Text>
                    <Text style={styles.catCardTitle}>{cat.title}</Text>
                    <Text style={styles.catCardMeta}>
                      {cat.totalLessons} lessons · {cat.xp} XP
                    </Text>
                    <View style={styles.catBar}>
                      <View style={[
                        styles.catBarFill,
                        { backgroundColor: cat.color, width: `${progress * 100}%` },
                      ]} />
                    </View>
                    <Text style={[styles.catProgress, { color: cat.color }]}>
                      {cat.completedLessons}/{cat.totalLessons} done
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>
      </SafeAreaView>

      {/* Category Modal */}
      <Modal
        visible={!!selectedCategory}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={closeCategory}
      >
        {selectedCategory && (() => {
          const cat = LESSON_CATEGORIES.find(c => c.id === selectedCategory)!;
          const lessons = LESSONS[selectedCategory] || [];
          return (
            <View style={styles.modal}>
              <LinearGradient colors={['#0F1D35', '#0A0E1A']} style={StyleSheet.absoluteFillObject} />
              <SafeAreaView style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={styles.modalContent}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalIcon}>{cat.icon}</Text>
                    <Text style={styles.modalTitle}>{cat.title}</Text>
                    <Text style={styles.modalMeta}>{cat.totalLessons} lessons · {cat.xp} XP total</Text>
                    <TouchableOpacity onPress={closeCategory} style={styles.closeBtn}>
                      <Text style={styles.closeBtnText}>✕</Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.lessonList}>
                    {lessons.map((lesson, index) => {
                      const isDone = completedIds.includes(lesson.id) || lesson.completed;
                      const isLocked = lesson.locked;
                      return (
                        <TouchableOpacity
                          key={lesson.id}
                          onPress={() => openLesson(lesson)}
                          activeOpacity={isLocked ? 1 : 0.85}
                        >
                          <LinearGradient
                            colors={isDone
                              ? [Colors.green + '15', Colors.green + '05']
                              : isLocked
                              ? ['#1A1F2E', '#111827']
                              : ['#1C2333', '#111827']
                            }
                            style={[
                              styles.lessonRow,
                              isDone && { borderColor: Colors.green + '40' },
                              isLocked && { opacity: 0.5 },
                            ]}
                          >
                            <View style={[
                              styles.lessonNumber,
                              { backgroundColor: isDone ? Colors.green + '25' : cat.color + '20' },
                            ]}>
                              <Text style={[
                                styles.lessonNumText,
                                { color: isDone ? Colors.green : cat.color },
                              ]}>
                                {isDone ? '✓' : isLocked ? '🔒' : `${index + 1}`}
                              </Text>
                            </View>

                            <View style={styles.lessonInfo}>
                              <Text style={styles.lessonTitle}>{lesson.title}</Text>
                              <View style={styles.lessonMeta}>
                                <Text style={styles.lessonType}>{lesson.type.replace('_', ' ')}</Text>
                                <Text style={styles.lessonDot}>·</Text>
                                <Text style={styles.lessonXP}>+{lesson.xp} XP</Text>
                                <Text style={styles.lessonDot}>·</Text>
                                <Text style={styles.lessonDuration}>{lesson.duration} min</Text>
                              </View>
                            </View>

                            {!isLocked && !isDone && (
                              <View style={styles.startBadge}>
                                <Text style={styles.startBadgeText}>Start →</Text>
                              </View>
                            )}
                          </LinearGradient>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </ScrollView>
              </SafeAreaView>
            </View>
          );
        })()}
      </Modal>

      {/* Lesson Detail Modal */}
      <Modal
        visible={!!activeLesson}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setActiveLesson(null)}
      >
        {activeLesson && (
          <View style={styles.modal}>
            <LinearGradient colors={['#0F1D35', '#0A0E1A']} style={StyleSheet.absoluteFillObject} />
            <SafeAreaView style={{ flex: 1 }}>
              <ScrollView contentContainerStyle={styles.modalContent}>
                <TouchableOpacity onPress={() => setActiveLesson(null)} style={styles.closeBtn}>
                  <Text style={styles.closeBtnText}>✕</Text>
                </TouchableOpacity>

                <Text style={styles.lessonDetailTitle}>{activeLesson.title}</Text>
                <Text style={styles.lessonDetailSub}>
                  {activeLesson.type?.replace('_', ' ')} · {activeLesson.xp} XP
                </Text>

                {activeLesson.phrases && (
                  <View style={styles.phraseList}>
                    <Text style={styles.phraseHeader}>📖 Vocabulary & Phrases</Text>
                    {activeLesson.phrases.map((phrase: any, i: number) => (
                      <Card key={i} style={styles.phraseCard}>
                        <Text style={styles.phraseEnglish}>{phrase.english}</Text>
                        {state.user.language === 'oromo' && phrase.oromo && (
                          <Text style={styles.phraseTranslation}>🌿 {phrase.oromo}</Text>
                        )}
                        {state.user.language === 'amharic' && phrase.amharic && (
                          <Text style={styles.phraseTranslation}>⭐ {phrase.amharic}</Text>
                        )}
                      </Card>
                    ))}
                  </View>
                )}

                <GradientButton
                  title="Complete Lesson (+{xp} XP)".replace('{xp}', activeLesson.xp)
                  onPress={handleCompleteLesson}
                  variant="green"
                />
              </ScrollView>
            </SafeAreaView>
          </View>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgDark },
  safe: { flex: 1 },
  scroll: { paddingHorizontal: Spacing.xl, paddingTop: Spacing.xl, gap: Spacing.md },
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
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    paddingHorizontal: Spacing.base,
    height: 48,
    gap: Spacing.sm,
  },
  searchIcon: { fontSize: 16 },
  searchPlaceholder: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeBase,
    color: Colors.textMuted,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  gridCell: { width: '47%' },
  catCard: {
    borderRadius: Radius.xl,
    padding: Spacing.md,
    gap: Spacing.xs,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    minHeight: 150,
  },
  catCardIcon: { fontSize: 32 },
  catCardTitle: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeSM,
    color: Colors.textPrimary,
    lineHeight: 18,
  },
  catCardMeta: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeXS,
    color: Colors.textMuted,
  },
  catBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: Radius.full,
    overflow: 'hidden',
    marginTop: Spacing.xs,
  },
  catBarFill: { height: '100%', borderRadius: Radius.full },
  catProgress: {
    fontFamily: 'Nunito_700Bold',
    fontSize: Typography.sizeXS,
  },
  modal: { flex: 1, backgroundColor: Colors.bgDark },
  modalContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing['4xl'],
    gap: Spacing.xl,
  },
  modalHeader: { alignItems: 'center', gap: Spacing.sm, position: 'relative' },
  modalIcon: { fontSize: 48 },
  modalTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeXL,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  modalMeta: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
  },
  closeBtn: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 36,
    height: 36,
    backgroundColor: Colors.glass,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  closeBtnText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 14,
    color: Colors.textSecondary,
  },
  lessonList: { gap: Spacing.sm },
  lessonRow: {
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  lessonNumber: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lessonNumText: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeBase,
  },
  lessonInfo: { flex: 1, gap: 4 },
  lessonTitle: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeBase,
    color: Colors.textPrimary,
  },
  lessonMeta: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  lessonType: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeXS,
    color: Colors.textMuted,
    textTransform: 'capitalize',
  },
  lessonDot: { color: Colors.textMuted, fontSize: Typography.sizeXS },
  lessonXP: {
    fontFamily: 'Nunito_700Bold',
    fontSize: Typography.sizeXS,
    color: Colors.green,
  },
  lessonDuration: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeXS,
    color: Colors.textMuted,
  },
  startBadge: {
    backgroundColor: Colors.primary + '20',
    borderRadius: Radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  startBadgeText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeXS,
    color: Colors.primary,
  },
  lessonDetailTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeXL,
    color: Colors.textPrimary,
    marginTop: Spacing.xl,
  },
  lessonDetailSub: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeBase,
    color: Colors.textSecondary,
    textTransform: 'capitalize',
  },
  phraseList: { gap: Spacing.md },
  phraseHeader: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeMD,
    color: Colors.textPrimary,
  },
  phraseCard: { gap: Spacing.xs },
  phraseEnglish: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeMD,
    color: Colors.textPrimary,
  },
  phraseTranslation: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeBase,
    color: Colors.textSecondary,
  },
});
