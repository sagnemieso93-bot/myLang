// src/hooks/useVoice.ts
import { useState, useCallback, useRef } from 'react';
import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';
import * as Haptics from 'expo-haptics';

export type RecordingState = 'idle' | 'recording' | 'processing' | 'done' | 'error';

export interface PronunciationResult {
  score: number;
  fluency: number;
  transcript: string;
  feedback: string;
  suggestions: string[];
  correctedSentence?: string;
}

export function useVoice() {
  const [recordingState, setRecordingState] = useState<RecordingState>('idle');
  const [transcript, setTranscript] = useState('');
  const [pronunciationResult, setPronunciationResult] = useState<PronunciationResult | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const recordingRef = useRef<Audio.Recording | null>(null);

  const requestPermissions = async () => {
    const { granted } = await Audio.requestPermissionsAsync();
    return granted;
  };

  const startRecording = useCallback(async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) {
      setRecordingState('error');
      return;
    }

    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      recordingRef.current = recording;
      setRecordingState('recording');
      setTranscript('');
      setPronunciationResult(null);
    } catch (e) {
      console.error('Failed to start recording:', e);
      setRecordingState('error');
    }
  }, []);

  const stopRecording = useCallback(async () => {
    if (!recordingRef.current) return;

    try {
      setRecordingState('processing');
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      await recordingRef.current.stopAndUnloadAsync();

      await Audio.setAudioModeAsync({ allowsRecordingIOS: false });

      // Simulate AI analysis (replace with real API call in production)
      await new Promise(resolve => setTimeout(resolve, 1500));

      const mockResult: PronunciationResult = {
        score: Math.floor(Math.random() * 25) + 70,
        fluency: Math.floor(Math.random() * 20) + 72,
        transcript: "I am learning English to improve my career.",
        feedback: "Great effort! Your pronunciation is improving. Pay attention to the 'th' sound.",
        suggestions: [
          "Try slowing down slightly for clearer pronunciation",
          "The word 'learning' — stress the first syllable: LEARN-ing",
          "Great sentence structure!",
        ],
        correctedSentence: "I am learning English to improve my career.",
      };

      setPronunciationResult(mockResult);
      setTranscript(mockResult.transcript);
      setRecordingState('done');
      recordingRef.current = null;
    } catch (e) {
      console.error('Failed to stop recording:', e);
      setRecordingState('error');
    }
  }, []);

  const speakText = useCallback(async (text: string, language: string = 'en') => {
    if (isSpeaking) {
      Speech.stop();
      setIsSpeaking(false);
      return;
    }

    setIsSpeaking(true);
    Speech.speak(text, {
      language: 'en-US',
      pitch: 1.0,
      rate: 0.85,
      onDone: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  }, [isSpeaking]);

  const resetRecording = useCallback(() => {
    setRecordingState('idle');
    setTranscript('');
    setPronunciationResult(null);
  }, []);

  return {
    recordingState,
    transcript,
    pronunciationResult,
    isSpeaking,
    startRecording,
    stopRecording,
    speakText,
    resetRecording,
  };
}
