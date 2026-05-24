// src/screens/onboarding/NameScreen.tsx
import React, { useState, useRef } from 'react';
import {
  View, Text, TextInput, StyleSheet, Animated, KeyboardAvoidingView, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GradientButton } from '../../components/ui/GradientButton';
import { Colors, Typography, Spacing, Radius } from '../../utils/theme';

interface NameScreenProps {
  onContinue: (name: string) => void;
}

export function NameScreen({ onContinue }: NameScreenProps) {
  const [name, setName] = useState('');
  const inputRef = useRef<TextInput>(null);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <LinearGradient colors={['#0A1628', '#0A0E1A']} style={StyleSheet.absoluteFillObject} />
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.stepIndicator}>Step 2 of 4</Text>
            <Text style={styles.emoji}>✋</Text>
            <Text style={styles.title}>What's your name?</Text>
            <Text style={styles.subtitle}>
              Your AI coach will use this to personalize your experience
            </Text>
          </View>

          <View style={styles.inputWrapper}>
            <TextInput
              ref={inputRef}
              style={styles.input}
              placeholder="Enter your name..."
              placeholderTextColor={Colors.textMuted}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              returnKeyType="done"
              onSubmitEditing={() => name.trim() && onContinue(name.trim())}
            />
          </View>

          {name.trim().length > 0 && (
            <View style={styles.preview}>
              <Text style={styles.previewText}>
                👋 Great to meet you, <Text style={{ color: Colors.green }}>{name}</Text>!
              </Text>
            </View>
          )}

          <GradientButton
            title="Continue"
            onPress={() => onContinue(name.trim())}
            disabled={name.trim().length < 2}
          />
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgDark },
  safe: { flex: 1 },
  content: {
    flex: 1,
    paddingHorizontal: Spacing['2xl'],
    paddingTop: Spacing['3xl'],
    paddingBottom: Spacing['2xl'],
    gap: Spacing.xl,
  },
  header: { gap: Spacing.md, alignItems: 'flex-start' },
  stepIndicator: {
    fontFamily: 'Poppins_500Medium',
    fontSize: Typography.sizeSM,
    color: Colors.primary,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  emoji: { fontSize: 48 },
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
    lineHeight: 24,
  },
  inputWrapper: {
    borderWidth: 1.5,
    borderColor: Colors.primary + '60',
    borderRadius: Radius.xl,
    backgroundColor: Colors.bgCard,
    shadowColor: Colors.primary,
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  input: {
    height: 60,
    paddingHorizontal: Spacing.xl,
    fontFamily: 'Poppins_500Medium',
    fontSize: Typography.sizeLG,
    color: Colors.textPrimary,
  },
  preview: {
    backgroundColor: Colors.glass,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  previewText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: Typography.sizeBase,
    color: Colors.textSecondary,
  },
});
