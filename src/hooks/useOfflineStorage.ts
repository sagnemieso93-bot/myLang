// src/hooks/useOfflineStorage.ts
import { useState, useEffect } from 'react';
import * as FileSystem from 'expo-file-system';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OFFLINE_DIR = FileSystem.documentDirectory + 'offline/';

export function useOfflineStorage() {
  const [downloadProgress, setDownloadProgress] = useState<Record<string, number>>({});
  const [isDownloading, setIsDownloading] = useState<Record<string, boolean>>({});

  const ensureDir = async () => {
    const info = await FileSystem.getInfoAsync(OFFLINE_DIR);
    if (!info.exists) {
      await FileSystem.makeDirectoryAsync(OFFLINE_DIR, { intermediates: true });
    }
  };

  const downloadPack = async (packId: string, onComplete?: () => void) => {
    await ensureDir();
    setIsDownloading(prev => ({ ...prev, [packId]: true }));
    setDownloadProgress(prev => ({ ...prev, [packId]: 0 }));

    // Simulate download with progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setDownloadProgress(prev => ({ ...prev, [packId]: i }));
    }

    // Save metadata locally
    const packData = {
      id: packId,
      downloadedAt: new Date().toISOString(),
      includesVoice: true,
    };
    await AsyncStorage.setItem(`@pack_${packId}`, JSON.stringify(packData));

    setIsDownloading(prev => ({ ...prev, [packId]: false }));
    setDownloadProgress(prev => ({ ...prev, [packId]: 100 }));
    onComplete?.();
  };

  const isPackDownloaded = async (packId: string): Promise<boolean> => {
    const data = await AsyncStorage.getItem(`@pack_${packId}`);
    return data !== null;
  };

  const deletePack = async (packId: string) => {
    await AsyncStorage.removeItem(`@pack_${packId}`);
    const path = OFFLINE_DIR + packId;
    const info = await FileSystem.getInfoAsync(path);
    if (info.exists) {
      await FileSystem.deleteAsync(path);
    }
  };

  return {
    downloadPack,
    deletePack,
    isPackDownloaded,
    downloadProgress,
    isDownloading,
  };
}
