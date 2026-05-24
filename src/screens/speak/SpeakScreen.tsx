// src/screens/speak/SpeakScreen.tsx
import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated, Dimensions, Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useApp } from '../../context/AppContext';
import { useVoice } from '../../hooks/useVoice';
import { Waveform } from '../../components/ui/Waveform';
import { ScoreRing } from '../../components/ui/ScoreRing';
import { Card } from '../../components/ui/Card';
import { GradientButton } from '../../components/ui/GradientButton';
import { AI_CONVERSATION_STARTERS, PRONUNCIATION_WORDS } from '../../data/appData';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../utils/theme';

const { width } = Dimensions.get('window');

export function SpeakScreen() {
  const { state, addXP } = useApp();
  const {
    recordingState, transcript, pronunciationResult,
    isSpeaking, startRecording, stopRecording, speakText, resetRecording,
  } = useVoice();

  const [activeSession, setActiveSession] = useState<any>(null);
  const [sessionMessages, setSessionMessages] = useState<any[]>([]);
  const [tab, setTab] = useState<'ai' | 'pronunciation'>('ai');
  const [activePronWord, setActivePronWord] = useState<any>(null);

  const pulseAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (recordingState === 'recording') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.15, duration: 600, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
        ])
      ).start();
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
          Animated.timing(glowAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
        ])
      ).start();
    } else {
      pulseAnim.stopAnimation();
      glowAnim.stopAnimation();
      Animated.spring(pulseAnim, { toValue: 1, tension: 100, friction: 8, useNativeDriver: true }).start();
    }
  }, [recordingState]);

  const startSession = (starter: any) => {
    setActiveSession(starter);
    setSessionMessages([
      { role: 'ai', text: starter.prompt, time: new Date() },
    ]);
    resetRecording();
  };

  const handleMicPress = async () => {
    if (recordingState === 'idle' || recordingState === 'done') {
      await startRecording();
    } else if (recordingState === 'recording') {
      await stopRecording();
    }
  };

  useEffect(() => {
    if (recordingState === 'done' && transcript) {
      const userMsg = { role: 'user', text: transcript, time: new Date() };
      const aiResponses = [
        "Great effort! I understood you well. Let me respond...",
        "I like how you expressed that! Here's my response.",
        "Good speaking! Your pronunciation is improving.",
        "Excellent! Keep practicing and you'll be fluent soon.",
      ];
      const aiMsg = {
        role: 'ai',
        text: aiResponses[Math.floor(Math.random() * aiResponses.length)],
        time: new Date(),
      };
      setSessionMessages(prev => [...prev, userMsg, aiMsg]);
      addXP(10);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 300);
    }
  }, [recordingState, transcript]);

  const renderMicButton = () => {
    const isRecording = recordingState === 'recording';
    const isProcessing = recordingState === 'processing';

    return (
      <View style={styles.micArea}>
        <Waveform
          isActive={isRecording}
          color={isRecording ? Colors.error : Colors.primary}
          barCount={28}
          height={48}
        />

        <Animated.View style={[
          styles.micOuter,
          { transform: [{ scale: pulseAnim }] },
          isRecording && {
            shadowColor: Colors.error,
            shadowOpacity: glowAnim.interpolate({ inputRange: [0, 1], outputRange: [0.4, 0.9] }) as any,
            shadowRadius: 30,
          },
        ]}>
          <TouchableOpacity
            onPress={handleMicPress}
            disabled={isProcessing}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={isRecording
                ? [Colors.error, '#CC0033']
                : isProcessing
                ? [Colors.textMuted, Colors.textMuted]
                : Colors.gradientPrimary as [string, string]
              }
              style={styles.micInner}
            >
              <Text style={styles.micIcon}>
                {isRecording ? '⏹' : isProcessing ? '⏳' : '🎤'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        <Text style={styles.micLabel}>
          {isRecording
            ? 'Listening... tap to stop'
            : isProcessing
            ? 'Analyzing your speech...'
            : recordingState === 'done'
            ? 'Tap to speak again'
            : 'Tap to speak'}
        </Text>
      </View>
    );
  };

  // Active conversation session
  if (activeSession) {
    return (
      <View style={styles.container}>
        <LinearGradient colors={['#0A1628', '#0A0E1A']} style={StyleSheet.absoluteFillObject} />
        <SafeAreaView style={styles.safe}>
          {/* Session Header */}
          <View style={styles.sessionHeader}>
            <TouchableOpacity
              onPress={() => { setActiveSession(null); resetRecording(); }}
              style={styles.backBtn}
            >
              <Text style={styles.backBtnText}>← Back</Text>
            </TouchableOpacity>
            <View style={styles.sessionInfo}>
              <Text style={styles.sessionTopic}>{activeSession.topic}</Text>
              <Text style={styles.sessionDiff}>{activeSession.difficulty}</Text>
            </View>
            <View style={styles.sessionXP}>
              <Text style={styles.sessionXPText}>+10 XP/reply</Text>
            </View>
          </View>

          {/* Messages */}
          <ScrollView
            ref={scrollRef}
            style={styles.messages}
            contentContainerStyle={styles.messagesContent}
            showsVerticalScrollIndicator={false}
          >
            {sessionMessages.map((msg, i) => (
              <View key={i} style={[
                styles.messageBubble,
                msg.role === 'user' ? styles.userBubble : styles.aiBubble,
              ]}>
                {msg.role === 'ai' && (
                  <View style={styles.aiAvatarSmall}>
                    <Text style={{ fontSize: 16 }}>🤖</Text>
                  </View>
                )}
                <View style={[
                  styles.bubbleContent,
                  msg.role === 'user' ? styles.userBubbleContent : styles.aiBubbleContent,
                ]}>
                  <Text style={styles.bubbleText}>{msg.text}</Text>
                  {msg.role === 'ai' && (
                    <TouchableOpacity
                      onPress={() => speakText(msg.text)}
                      style={styles.listenBtn}
                    >
                      <Text style={styles.listenBtnText}>
                        {isSpeaking ? '⏸ Pause' : '🔊 Listen'}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}

            {/* Pronunciation Result */}
            {pronunciationResult && recordingState === 'done' && (
              <View style={styles.feedbackCard}>
                <LinearGradient
                  colors={['#1C2F1C', '#111827']}
                  style={styles.feedbackGradient}
                >
                  <Text style={styles.feedbackTitle}>📊 Speech Analysis</Text>
                  <View style={styles.scoreRow}>
                    <ScoreRing score={pronunciationResult.score} label="Pronunciation" size={80} />
                    <ScoreRing score={pronunciationResult.fluency} label="Fluency" size={80} color={Colors.orange} />
                    <ScoreRing
                      score={Math.min(100, Math.floor((pronunciationResult.score + pronunciationResult.fluency) / 2))}
                      label="Overall"
                      size={80}
                      color={Colors.primary}
                    />
                  </View>
                  <Text style={styles.feedbackText}>{pronunciationResult.feedback}</Text>
                  {pronunciationResult.suggestions.map((s, i) => (
                    <View key={i} style={styles.suggestion}>
                      <Text style={styles.suggestionDot}>•</Text>
                      <Text style={styles.suggestionText}>{s}</Text>
                    </View>
                  ))}
                </LinearGradient>
              </View>
            )}
          </ScrollView>

          {/* Mic */}
          {renderMicButton()}
        </SafeAreaView>
      </View>
    );
  }

  // Main Speak screen
  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A1628', '#0A0E1A']} style={StyleSheet.absoluteFillObject} />
      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <Text style={styles.pageTitle}>🎤 Speak</Text>
          <Text style={styles.pageSubtitle}>Practice your English speaking skills</Text>

          {/* Tabs */}
          <View style={styles.tabs}>
            {(['ai', 'pronunciation'] as const).map(t => (
              <TouchableOpacity
                key={t}
                onPress={() => setTab(t)}
                style={[styles.tab, tab === t && styles.tabActive]}
              >
                <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
                  {t === 'ai' ? '🤖 AI Chat' : '🎯 Pronunciation'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {tab === 'ai' ? (
            <>
              {/* Quick start starters */}
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Choose a Topic</Text>
              </View>
              <View style={styles.starterGrid}>
                {AI_CONVERSATION_STARTERS.map(starter => (
                  <TouchableOpacity
                    key={starter.id}
                    onPress={() => startSession(starter)}
                    activeOpacity={0.85}
                    style={styles.starterCell}
                  >
                    <LinearGradient
                      colors={['#1C2333', '#111827']}
                      style={styles.starterCard}
                    >
                      <Text style={styles.starterIcon}>{starter.icon}</Text>
                      <Text style={styles.starterTopic}>{starter.topic}</Text>
                      <View style={[
                        styles.diffBadge,
                        {
                          backgroundColor:
                            starter.difficulty === 'Beginner' ? Colors.green + '20' :
                            starter.difficulty === 'Elementary' ? Colors.orange + '20' :
                            Colors.primary + '20',
                        },
                      ]}>
                        <Text style={[
                          styles.diffText,
                          {
                            color:
                              starter.difficulty === 'Beginner' ? Colors.green :
                              starter.difficulty === 'Elementary' ? Colors.orange :
                              Colors.primary,
                          },
                        ]}>
                          {starter.difficulty}
                        </Text>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          ) : (
            <>
              <Text style={styles.pronSubtitle}>
                Tap a word to practice its pronunciation
              </Text>
              <View style={styles.pronList}>
                {PRONUNCIATION_WORDS.map((word, i) => (
                  <TouchableOpacity
                    key={i}
                    onPress={() => setActivePronWord(word)}
                    activeOpacity={0.85}
                  >
                    <LinearGradient
                      colors={['#1C2333', '#111827']}
                      style={styles.pronCard}
                    >
                      <View style={styles.pronLeft}>
                        <Text style={styles.pronWord}>{word.word}</Text>
                        <Text style={styles.pronPhonetic}>{word.phonetic}</Text>
                        <Text style={styles.pronTip}>{word.tip}</Text>
                      </View>
                      <View style={[
                        styles.diffBadge,
                        {
                          backgroundColor:
                            word.difficulty === 'easy' ? Colors.green + '20' :
                            word.difficulty === 'medium' ? Colors.orange + '20' :
                            Colors.error + '20',
                        },
                      ]}>
                        <Text style={[
                          styles.diffText,
                          {
                            color:
                              word.difficulty === 'easy' ? Colors.green :
                              word.difficulty === 'medium' ? Colors.orange :
                              Colors.error,
                          },
                        ]}>
                          {word.difficulty}
                        </Text>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}

          <View style={{ height: 100 }} />
        </ScrollView>
      </SafeAreaView>

      {/* Pronunciation Practice Modal */}
      <Modal
        visible={!!activePronWord}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => { setActivePronWord(null); resetRecording(); }}
      >
        {activePronWord && (
          <View style={styles.modal}>
            <LinearGradient colors={['#0F1D35', '#0A0E1A']} style={StyleSheet.absoluteFillObject} />
            <SafeAreaView style={{ flex: 1 }}>
              <ScrollView contentContainerStyle={styles.modalContent}>
                <TouchableOpacity
                  onPress={() => { setActivePronWord(null); resetRecording(); }}
                  style={styles.closeBtn}
                >
                  <Text style={styles.closeBtnText}>✕</Text>
                </TouchableOpacity>

                <Text style={styles.pronModalWord}>{activePronWord.word}</Text>
                <Text style={styles.pronModalPhonetic}>{activePronWord.phonetic}</Text>

                <Card variant="glass" style={styles.tipBox}>
                  <Text style={styles.tipLabel}>💡 Pronunciation Tip</Text>
                  <Text style={styles.tipText}>{activePronWord.tip}</Text>
                </Card>

                <TouchableOpacity
                  onPress={() => speakText(activePronWord.word)}
                  style={styles.listenWordBtn}
                >
                  <LinearGradient
                    colors={Colors.gradientPrimary as [string, string]}
                    style={styles.listenWordGradient}
                  >
                    <Text style={styles.listenWordText}>
                      {isSpeaking ? '⏸ Pause' : '🔊 Hear it spoken'}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>

                {renderMicButton()}

                {pronunciationResult && recordingState === 'done' && (
                  <LinearGradient
                    colors={['#1A2E1A', '#111827']}
                    style={styles.resultBox}
                  >
                    <Text style={styles.resultTitle}>Your Score</Text>
                    <View style={styles.scoreRow}>
                      <ScoreRing score={pronunciationResult.score} label="Accuracy" size={90} />
                      <ScoreRing score={pronunciationResult.fluency} label="Fluency" size={90} color={Colors.orange} />
                    </View>
                    <Text style={styles.feedbackText}>{pronunciationResult.feedback}</Text>
                    <TouchableOpacity
                      onPress={resetRecording}
                      style={styles.tryAgainBtn}
                    >
                      <Text style={styles.tryAgainText}>🔄 Try Again</Text>
                    </TouchableOpacity>
                  </LinearGradient>
                )}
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
  sectionHeader: { marginTop: Spacing.sm },
  sectionTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeMD,
    color: Colors.textPrimary,
  },
  starterGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  starterCell: { width: '47%' },
  starterCard: {
    borderRadius: Radius.xl,
    padding: Spacing.md,
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    minHeight: 130,
    justifyContent: 'space-between',
  },
  starterIcon: { fontSize: 32 },
  starterTopic: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeSM,
    color: Colors.textPrimary,
    lineHeight: 18,
    flex: 1,
  },
  diffBadge: {
    alignSelf: 'flex-start',
    borderRadius: Radius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  diffText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeXS,
  },
  pronSubtitle: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeBase,
    color: Colors.textSecondary,
  },
  pronList: { gap: Spacing.md },
  pronCard: {
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pronLeft: { flex: 1, gap: 4 },
  pronWord: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeLG,
    color: Colors.textPrimary,
  },
  pronPhonetic: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.primary,
  },
  pronTip: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textMuted,
    lineHeight: 18,
  },

  // Session styles
  sessionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.glassBorder,
    gap: Spacing.md,
  },
  backBtn: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  backBtnText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: Typography.sizeBase,
    color: Colors.primary,
  },
  sessionInfo: { flex: 1 },
  sessionTopic: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeBase,
    color: Colors.textPrimary,
  },
  sessionDiff: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
  },
  sessionXP: {
    backgroundColor: Colors.green + '20',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
  },
  sessionXPText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeXS,
    color: Colors.green,
  },
  messages: { flex: 1 },
  messagesContent: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    gap: Spacing.md,
  },
  messageBubble: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'flex-end',
  },
  userBubble: { flexDirection: 'row-reverse' },
  aiBubble: {},
  aiAvatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary + '25',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.primary + '40',
  },
  bubbleContent: {
    maxWidth: width * 0.7,
    borderRadius: Radius.xl,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  aiBubbleContent: {
    backgroundColor: Colors.bgCard,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    borderBottomLeftRadius: 4,
  },
  userBubbleContent: {
    backgroundColor: Colors.primary,
    borderBottomRightRadius: 4,
  },
  bubbleText: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeBase,
    color: Colors.textPrimary,
    lineHeight: 22,
  },
  listenBtn: {
    alignSelf: 'flex-start',
  },
  listenBtnText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: Typography.sizeXS,
    color: Colors.primary,
  },
  feedbackCard: {
    borderRadius: Radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.green + '30',
  },
  feedbackGradient: { padding: Spacing.base, gap: Spacing.md },
  feedbackTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeMD,
    color: Colors.textPrimary,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: Spacing.sm,
  },
  feedbackText: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeBase,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  suggestion: { flexDirection: 'row', gap: Spacing.sm, alignItems: 'flex-start' },
  suggestionDot: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeBase,
    color: Colors.green,
    marginTop: 2,
  },
  suggestionText: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
    flex: 1,
    lineHeight: 20,
  },

  // Mic area
  micArea: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: Colors.glassBorder,
    gap: Spacing.md,
    backgroundColor: Colors.bgDark,
  },
  micOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    ...Shadow.glow,
  },
  micInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micIcon: { fontSize: 32 },
  micLabel: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
    textAlign: 'center',
  },

  // Modal
  modal: { flex: 1, backgroundColor: Colors.bgDark },
  modalContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing['4xl'],
    gap: Spacing.xl,
    alignItems: 'center',
  },
  closeBtn: {
    alignSelf: 'flex-end',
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
  pronModalWord: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.size3XL,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  pronModalPhonetic: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeLG,
    color: Colors.primary,
    textAlign: 'center',
  },
  tipBox: { width: '100%', gap: Spacing.xs },
  tipLabel: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeSM,
    color: Colors.orange,
  },
  tipText: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeBase,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  listenWordBtn: {
    width: '100%',
    borderRadius: Radius.xl,
    overflow: 'hidden',
    ...Shadow.glow,
  },
  listenWordGradient: {
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderRadius: Radius.xl,
  },
  listenWordText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeMD,
    color: Colors.textPrimary,
  },
  resultBox: {
    width: '100%',
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    gap: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.green + '30',
  },
  resultTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeLG,
    color: Colors.textPrimary,
  },
  tryAgainBtn: {
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.glass,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  tryAgainText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeBase,
    color: Colors.textSecondary,
  },
});
