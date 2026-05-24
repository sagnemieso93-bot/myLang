// src/navigation/OnboardingNavigator.tsx
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { WelcomeScreen } from '../screens/onboarding/WelcomeScreen';
import { LanguageScreen } from '../screens/onboarding/LanguageScreen';
import { NameScreen } from '../screens/onboarding/NameScreen';
import { LevelScreen } from '../screens/onboarding/LevelScreen';
import { useApp } from '../context/AppContext';

type OnboardingStep = 'welcome' | 'language' | 'name' | 'level';

export function OnboardingNavigator() {
  const [step, setStep] = useState<OnboardingStep>('welcome');
  const { setLanguage, setUserName, setLevel, setGoals, completeOnboarding } = useApp();

  const handleGetStarted = () => setStep('language');

  const handleLanguageSelect = (lang: 'oromo' | 'amharic') => {
    setLanguage(lang);
    setStep('name');
  };

  const handleNameContinue = (name: string) => {
    setUserName(name);
    setStep('level');
  };

  const handleLevelComplete = (level: string, goals: string[]) => {
    setLevel(level);
    setGoals(goals);
    completeOnboarding();
  };

  const renderStep = () => {
    switch (step) {
      case 'welcome':
        return <WelcomeScreen onGetStarted={handleGetStarted} />;
      case 'language':
        return <LanguageScreen onSelect={handleLanguageSelect} />;
      case 'name':
        return <NameScreen onContinue={handleNameContinue} />;
      case 'level':
        return <LevelScreen onComplete={handleLevelComplete} />;
    }
  };

  return <View style={styles.container}>{renderStep()}</View>;
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
