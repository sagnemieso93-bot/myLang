// src/screens/learn/OfflineScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { useOfflineStorage } from '../../hooks/useOfflineStorage';
import { Card } from '../../components/ui/Card';
import { OFFLINE_PACKS } from '../../data/appData';
import { Colors, Typography, Spacing, Radius } from '../../utils/theme';

export function OfflineScreen() {
  const { state, downloadPack } = useApp();
  const { downloadPack: startDownload, downloadProgress, isDownloading } = useOfflineStorage();

  const handleDownload = async (packId: string) => {
    await startDownload(packId, () => {
      downloadPack(packId);
    });
  };

  const isDownloaded = (packId: string) =>
    state.downloadedPacks.includes(packId);

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A1628', '#0A0E1A']} style={StyleSheet.absoluteFillObject} />
      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <Text style={styles.pageTitle}>📶 Offline Learning</Text>
          <Text style={styles.pageSubtitle}>
            Download lessons and voice audio to learn without internet
          </Text>

          {/* Offline Status */}
          <LinearGradient
            colors={[Colors.green + '20', Colors.green + '08']}
            style={styles.statusBanner}
          >
            <Text style={styles.statusIcon}>✅</Text>
            <View style={styles.statusText}>
              <Text style={styles.statusTitle}>Offline Voice Speaking Included</Text>
              <Text style={styles.statusSub}>
                All packs include audio pronunciation guides that work without internet
              </Text>
            </View>
          </LinearGradient>

          {/* Storage Info */}
          <Card style={styles.storageCard}>
            <View style={styles.storageRow}>
              <Text style={styles.storageLabel}>Downloaded</Text>
              <Text style={styles.storageValue}>
                {state.downloadedPacks.length} packs
              </Text>
            </View>
            <View style={styles.storageTrack}>
              <View style={[
                styles.storageFill,
                { width: `${(state.downloadedPacks.length / OFFLINE_PACKS.length) * 100}%` },
              ]} />
            </View>
            <Text style={styles.storageNote}>
              ~12 MB used · Works fully offline including voice practice
            </Text>
          </Card>

          {/* Packs */}
          <Text style={styles.sectionTitle}>Available Lesson Packs</Text>
          <View style={styles.packList}>
            {OFFLINE_PACKS.map(pack => {
              const downloaded = isDownloaded(pack.id);
              const downloading = isDownloading[pack.id];
              const progress = downloadProgress[pack.id] || 0;

              return (
                <LinearGradient
                  key={pack.id}
                  colors={downloaded
                    ? [pack.color + '15', pack.color + '05']
                    : ['#1C2333', '#111827']
                  }
                  style={[
                    styles.packCard,
                    downloaded && { borderColor: pack.color + '40' },
                  ]}
                >
                  <View style={[styles.packIcon, { backgroundColor: pack.color + '20' }]}>
                    <Text style={styles.packIconText}>{pack.icon}</Text>
                  </View>

                  <View style={styles.packInfo}>
                    <Text style={styles.packTitle}>{pack.title}</Text>
                    <Text style={styles.packDesc}>{pack.description}</Text>
                    <View style={styles.packMeta}>
                      <Text style={styles.packMetaText}>{pack.lessons} lessons</Text>
                      <Text style={styles.packMetaDot}>·</Text>
                      <Text style={styles.packMetaText}>{pack.size}</Text>
                      {pack.includesVoice && (
                        <>
                          <Text style={styles.packMetaDot}>·</Text>
                          <Text style={[styles.packMetaText, { color: Colors.green }]}>
                            🎙️ Voice included
                          </Text>
                        </>
                      )}
                    </View>

                    {downloading && (
                      <View style={styles.downloadProgress}>
                        <View style={styles.progressTrack}>
                          <Animated.View
                            style={[
                              styles.progressFill,
                              {
                                backgroundColor: pack.color,
                                width: `${progress}%`,
                              },
                            ]}
                          />
                        </View>
                        <Text style={[styles.progressText, { color: pack.color }]}>
                          {progress}%
                        </Text>
                      </View>
                    )}
                  </View>

                  <TouchableOpacity
                    onPress={() => !downloaded && !downloading && handleDownload(pack.id)}
                    style={[
                      styles.downloadBtn,
                      downloaded && { backgroundColor: Colors.green + '20', borderColor: Colors.green + '40' },
                      downloading && { opacity: 0.6 },
                    ]}
                    disabled={downloaded || downloading}
                    activeOpacity={0.7}
                  >
                    <Text style={[
                      styles.downloadBtnText,
                      { color: downloaded ? Colors.green : pack.color },
                    ]}>
                      {downloaded ? '✓ Done' : downloading ? '...' : '⬇️'}
                    </Text>
                  </TouchableOpacity>
                </LinearGradient>
              );
            })}
          </View>

          {/* Offline Speaking Note */}
          <Card variant="glass" style={styles.voiceNote}>
            <Text style={styles.voiceNoteTitle}>🎤 Offline Voice Practice</Text>
            <Text style={styles.voiceNoteText}>
              Downloaded packs include AI-generated pronunciation audio so you can practice speaking and listening even without internet. Your spoken responses are analyzed on-device for basic pronunciation scoring.
            </Text>
          </Card>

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
    lineHeight: 22,
  },
  statusBanner: {
    borderRadius: Radius.xl,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.green + '30',
  },
  statusIcon: { fontSize: 28 },
  statusText: { flex: 1, gap: 4 },
  statusTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeBase,
    color: Colors.green,
  },
  statusSub: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  storageCard: { gap: Spacing.sm },
  storageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  storageLabel: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: Typography.sizeBase,
    color: Colors.textPrimary,
  },
  storageValue: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeBase,
    color: Colors.primary,
  },
  storageTrack: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  storageFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
  },
  storageNote: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeXS,
    color: Colors.textMuted,
  },
  sectionTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeMD,
    color: Colors.textPrimary,
    marginTop: Spacing.xs,
  },
  packList: { gap: Spacing.md },
  packCard: {
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  packIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  packIconText: { fontSize: 28 },
  packInfo: { flex: 1, gap: 4 },
  packTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeBase,
    color: Colors.textPrimary,
  },
  packDesc: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  packMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
  },
  packMetaText: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeXS,
    color: Colors.textMuted,
  },
  packMetaDot: { color: Colors.textMuted, fontSize: Typography.sizeXS },
  downloadProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginTop: 4,
  },
  progressTrack: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: Radius.full,
  },
  progressText: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeXS,
    width: 30,
    textAlign: 'right',
  },
  downloadBtn: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: Colors.bgCard,
    borderWidth: 1.5,
    borderColor: Colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  downloadBtnText: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeSM,
  },
  voiceNote: { gap: Spacing.sm },
  voiceNoteTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: Typography.sizeBase,
    color: Colors.textPrimary,
  },
  voiceNoteText: {
    fontFamily: 'Nunito_400Regular',
    fontSize: Typography.sizeSM,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});
